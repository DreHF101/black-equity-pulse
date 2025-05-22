
import { useState, useEffect } from "react";
import { getMockDataForCategory } from "@/utils/statistics";
import { getSubcategoriesForCategory } from "@/constants/statistics";

export const useStatisticsData = (activeCategory: string) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [stats, setStats] = useState<any>({});
  const [error, setError] = useState<string | null>(null);

  // Fetch statistics data when category changes
  useEffect(() => {
    const fetchStatistics = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        // In a real implementation, this would fetch from an API
        // For now, we'll use mock data
        const mockData = getMockDataForCategory(activeCategory);
        
        // Debug: Log the fetched data to see if it's properly structured
        console.log(`Fetched data for category: ${activeCategory}`, mockData);
        
        setTimeout(() => {
          setStats(mockData);
          setIsLoading(false);
        }, 700); // Simulate API call
      } catch (error) {
        console.error("Error fetching statistics:", error);
        setError("Failed to load statistics data");
        setIsLoading(false);
      }
    };

    fetchStatistics();
  }, [activeCategory]);

  // Get available subcategories for current category
  const subcategories = getSubcategoriesForCategory(activeCategory);

  return {
    stats,
    isLoading,
    error,
    subcategories
  };
};
