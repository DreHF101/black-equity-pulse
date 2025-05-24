
import { useState, useEffect } from "react";
import { apiDataService } from "@/services/apiDataService";
import { ChartData } from "@/types/charts";
import { toast } from "sonner";

interface UseRealTimeDataOptions {
  category: string;
  subcategory?: string;
  autoRefresh?: boolean;
  refreshInterval?: number; // in milliseconds
  enableNotifications?: boolean;
}

export const useRealTimeData = (options: UseRealTimeDataOptions) => {
  const {
    category,
    subcategory,
    autoRefresh = false,
    refreshInterval = 300000, // 5 minutes default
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

      const charts = await apiDataService.fetchRealData(category, subcategory);
      
      setData(charts);
      setLastUpdated(new Date());
      setIsRealData(true);
      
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
    apiDataService.clearCache(category);
    fetchData(true);
  };

  // Initial data fetch
  useEffect(() => {
    fetchData();
  }, [category, subcategory]);

  // Auto-refresh setup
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
