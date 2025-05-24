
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

      // Try enhanced real-time API first
      if (subcategory) {
        const realTimeChart = await realTimeAPIService.fetchRealTimeData(category, subcategory);
        if (realTimeChart) {
          charts = [realTimeChart];
          setIsRealData(true);
        }
      }

      // Fallback to original API service
      if (charts.length === 0) {
        charts = await apiDataService.fetchRealData(category, subcategory);
        setIsRealData(false);
      }
      
      setData(charts);
      setLastUpdated(new Date());
      
      if (showNotification && enableNotifications) {
        toast.success("Data updated", {
          description: `Latest ${category} statistics loaded successfully`
        });
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch data';
      setError(errorMessage);
      setIsRealData(false);
      
      if (enableNotifications) {
        toast.error("Data fetch failed", {
          description: "Using cached data. Check your connection."
        });
      }
    } finally {
      setIsLoading(false);
    }
  };

  const refreshData = () => {
    fetchData(true);
  };

  const clearCache = () => {
    realTimeAPIService.clearCache(category);
    apiDataService.clearCache(category);
    fetchData(true);
  };

  useEffect(() => {
    fetchData();
  }, [category, subcategory]);

  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      fetchData();
    }, refreshInterval);

    return () => clearInterval(interval);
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
