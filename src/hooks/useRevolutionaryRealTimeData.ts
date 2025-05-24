
import { useState, useEffect } from "react";
import { revolutionaryDataService } from "@/services/revolutionaryDataService";
import { ChartData } from "@/types/charts";
import { toast } from "sonner";

interface UseRevolutionaryRealTimeDataOptions {
  category: string;
  subcategory?: string;
  autoRefresh?: boolean;
  refreshInterval?: number;
  enableNotifications?: boolean;
}

export const useRevolutionaryRealTimeData = (options: UseRevolutionaryRealTimeDataOptions) => {
  const {
    category,
    subcategory,
    autoRefresh = true,
    refreshInterval = 300000, // 5 minutes
    enableNotifications = true
  } = options;

  const [data, setData] = useState<ChartData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [isRevolutionaryData, setIsRevolutionaryData] = useState(true);

  const fetchData = async (showNotification = false) => {
    try {
      setIsLoading(true);
      setError(null);

      console.log(`Fetching revolutionary data for ${category}/${subcategory}`);

      const revolutionaryData = await revolutionaryDataService.fetchRevolutionaryData(
        category, 
        subcategory || 'overview'
      );
      
      setData(revolutionaryData);
      setLastUpdated(new Date());
      setIsRevolutionaryData(true);
      
      if (showNotification && enableNotifications && revolutionaryData.length > 0) {
        toast.success("Revolutionary data updated", {
          description: `Latest ${category} insights for community empowerment loaded`
        });
      }
      
      console.log(`Revolutionary data loaded for ${category}/${subcategory}:`, revolutionaryData);
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch revolutionary data';
      console.error(`Error fetching revolutionary data for ${category}/${subcategory}:`, err);
      setError(errorMessage);
      setIsRevolutionaryData(false);
      
      if (enableNotifications) {
        toast.error("Revolutionary data fetch failed", {
          description: "Using cached insights. Community power continues."
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const refreshData = () => {
    console.log(`Manual refresh requested for revolutionary ${category}/${subcategory}`);
    revolutionaryDataService.clearCache();
    fetchData(true);
  };

  const clearCache = () => {
    console.log(`Clearing revolutionary cache for ${category}`);
    revolutionaryDataService.clearCache();
    fetchData(true);
  };

  useEffect(() => {
    console.log(`Revolutionary useEffect triggered for ${category}/${subcategory}`);
    fetchData();
  }, [category, subcategory]);

  useEffect(() => {
    if (!autoRefresh) return;

    console.log(`Setting up auto-refresh for revolutionary ${category}/${subcategory} every ${refreshInterval}ms`);
    const interval = setInterval(() => {
      fetchData();
    }, refreshInterval);

    return () => {
      console.log(`Cleaning up auto-refresh for revolutionary ${category}/${subcategory}`);
      clearInterval(interval);
    };
  }, [autoRefresh, refreshInterval, category, subcategory]);

  return {
    data,
    isLoading,
    error,
    lastUpdated,
    isRealData: isRevolutionaryData,
    refreshData,
    clearCache
  };
};
