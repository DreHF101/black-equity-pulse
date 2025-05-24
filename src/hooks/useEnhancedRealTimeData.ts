
import { useState, useEffect } from "react";
import { realTimeAPIService } from "@/services/realTimeAPIService";
import { apiDataService } from "@/services/apiDataService";
import { ChartData } from "@/types/charts";
import { toast } from "sonner";

interface UseEnhancedRealTimeDataOptions {
  category: string;
  subcategory?: string;
  autoRefresh?: boolean;
  refreshInterval?: number;
  enableNotifications?: boolean;
}

export const useEnhancedRealTimeData = (options: UseEnhancedRealTimeDataOptions) => {
  const {
    category,
    subcategory,
    autoRefresh = false,
    refreshInterval = 300000,
    enableNotifications = true
  } = options;

  const [data, setData] = useState<ChartData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [isRealData, setIsRealData] = useState(false);

  const fetchData = async (showNotification = false) => {
    try {
      setIsLoading(true);
      setError(null);

      let charts: ChartData[] = [];

      console.log(`Fetching data for ${category}/${subcategory}`);

      // Try enhanced real-time API first
      if (subcategory) {
        try {
          const realTimeChart = await realTimeAPIService.fetchRealTimeData(category, subcategory);
          if (realTimeChart) {
            charts = [realTimeChart];
            setIsRealData(true);
            console.log(`Successfully got real-time data for ${category}/${subcategory}`);
          }
        } catch (realTimeError) {
          console.warn(`Real-time API failed for ${category}/${subcategory}:`, realTimeError);
          setIsRealData(false);
        }
      }

      // Fallback to original API service if no real-time data
      if (charts.length === 0) {
        try {
          console.log(`Falling back to mock data for ${category}/${subcategory}`);
          charts = await apiDataService.fetchRealData(category, subcategory);
          setIsRealData(false);
        } catch (fallbackError) {
          console.warn(`Fallback API also failed for ${category}/${subcategory}:`, fallbackError);
          
          // Create emergency mock data
          charts = [{
            id: `emergency_${category}_${subcategory}`,
            title: `${category.charAt(0).toUpperCase() + category.slice(1)} Statistics`,
            description: `Sample ${subcategory || category} data`,
            type: 'bar',
            data: {
              labels: ['Sample 1', 'Sample 2', 'Sample 3', 'Sample 4'],
              datasets: [{
                name: 'Sample Data',
                data: [100, 200, 150, 300]
              }]
            }
          }];
          setIsRealData(false);
        }
      }
      
      setData(charts);
      setLastUpdated(new Date());
      
      if (showNotification && enableNotifications && charts.length > 0) {
        toast.success("Data updated", {
          description: `Latest ${category} statistics loaded successfully`
        });
      }
      
      console.log(`Final data set for ${category}/${subcategory}:`, charts);
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch data';
      console.error(`Critical error fetching data for ${category}/${subcategory}:`, err);
      setError(errorMessage);
      setIsRealData(false);
      
      // Ensure we always have some data to display
      const emergencyData: ChartData[] = [{
        id: `error_${category}_${subcategory}`,
        title: `${category.charAt(0).toUpperCase() + category.slice(1)} Statistics`,
        description: `Error loading ${subcategory || category} data - showing sample`,
        type: 'bar',
        data: {
          labels: ['Error State', 'Sample 1', 'Sample 2', 'Sample 3'],
          datasets: [{
            name: 'Sample Data',
            data: [50, 100, 75, 125]
          }]
        }
      }];
      setData(emergencyData);
      
      if (enableNotifications) {
        toast.error("Data fetch failed", {
          description: "Using sample data. Check your connection."
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const refreshData = () => {
    console.log(`Manual refresh requested for ${category}/${subcategory}`);
    fetchData(true);
  };

  const clearCache = () => {
    console.log(`Clearing cache for ${category}`);
    realTimeAPIService.clearCache(category);
    apiDataService.clearCache(category);
    fetchData(true);
  };

  useEffect(() => {
    console.log(`useEffect triggered for ${category}/${subcategory}`);
    fetchData();
  }, [category, subcategory]);

  useEffect(() => {
    if (!autoRefresh) return;

    console.log(`Setting up auto-refresh for ${category}/${subcategory} every ${refreshInterval}ms`);
    const interval = setInterval(() => {
      fetchData();
    }, refreshInterval);

    return () => {
      console.log(`Cleaning up auto-refresh for ${category}/${subcategory}`);
      clearInterval(interval);
    };
  }, [autoRefresh, refreshInterval, category, subcategory]);

  return {
    data,
    isLoading,
    error,
    lastUpdated,
    isRealData,
    refreshData,
    clearCache
  };
};
