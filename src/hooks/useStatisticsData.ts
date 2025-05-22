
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
        // Get mock data for the selected category
        const mockData = getMockDataForCategory(activeCategory);
        
        // Debug: Log the fetched data to verify structure
        console.log(`Fetched data for category: ${activeCategory}`, mockData);
        
        if (Object.keys(mockData).length === 0) {
          setError(`No data available for category: ${activeCategory}`);
        }
        
        // Add a small delay to simulate API fetch
        setTimeout(() => {
          setStats(mockData);
          setIsLoading(false);
        }, 700);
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
