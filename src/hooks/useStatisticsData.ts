
import { useState, useEffect } from "react";
import { getMockDataForCategory } from "@/utils/statisticsData";

export const useStatisticsData = (activeCategory: string) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [stats, setStats] = useState<any>({});

  // Fetch statistics data when category changes
  useEffect(() => {
    const fetchStatistics = async () => {
      setIsLoading(true);
      try {
        // In a real implementation, this would fetch from Supabase
        // For now, we'll use mock data
        const mockData = getMockDataForCategory(activeCategory);
        setTimeout(() => {
          setStats(mockData);
          setIsLoading(false);
        }, 700); // Simulate API call
      } catch (error) {
        console.error("Error fetching statistics:", error);
        setIsLoading(false);
      }
    };

    fetchStatistics();
  }, [activeCategory]);

  // Get available subcategories for current category
  const subcategories = stats ? 
    Object.keys(stats).reduce((acc, key) => {
      acc[key] = stats[key]?.title || key.charAt(0).toUpperCase() + key.slice(1);
      return acc;
    }, {} as Record<string, string>) : 
    {};

  return {
    stats,
    isLoading,
    subcategories
  };
};
