
import { useState, useEffect } from "react";
import StatisticsSidebar from "@/components/statistics/StatisticsSidebar";
import StatisticsContent from "@/components/statistics/StatisticsContent";
import LoadingSpinner from "@/components/statistics/LoadingSpinner";
import { useStatisticsData } from "@/hooks/useStatisticsData";
import { Card } from "@/components/ui/card";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

interface StatisticsContainerProps {
  activeCategory: string;
  activeSubcategory: string;
  onSubcategoryChange: (subcategory: string) => void;
}

const StatisticsContainer = ({
  activeCategory,
  activeSubcategory,
  onSubcategoryChange
}: StatisticsContainerProps) => {
  // Custom hook to fetch and manage statistics data
  const { isLoading, stats, subcategories, error } = useStatisticsData(activeCategory);

  // Set a default subcategory if the current one doesn't exist for this category
  useEffect(() => {
    if (!isLoading && stats && Object.keys(subcategories).length > 0) {
      // If the activeSubcategory doesn't exist in the subcategories for this category,
      // default to the first available subcategory
      if (!subcategories[activeSubcategory]) {
        const firstSubcategory = Object.keys(subcategories)[0];
        console.log(`Subcategory ${activeSubcategory} not found, defaulting to ${firstSubcategory}`);
        onSubcategoryChange(firstSubcategory);
      }
    }
  }, [activeCategory, activeSubcategory, subcategories, isLoading, onSubcategoryChange]);

  // Debug logging
  console.log("StatisticsContainer - Category:", activeCategory);
  console.log("StatisticsContainer - Subcategory:", activeSubcategory);
  console.log("StatisticsContainer - Available subcategories:", subcategories);
  console.log("StatisticsContainer - Current stats:", stats);

  // Fix for subcategory mapping - convert keys to match data structure
  const normalizedSubcategory = activeSubcategory.replace(/-/g, '_');
  
  // Get current subcategory data - try both formats of keys (with dashes and with underscores)
  const currentSubcategoryData = stats?.[activeSubcategory] || stats?.[normalizedSubcategory] || null;
  
  console.log("StatisticsContainer - Using subcategory key:", activeSubcategory);
  console.log("StatisticsContainer - Normalized subcategory key:", normalizedSubcategory);
  console.log("StatisticsContainer - Current subcategory data:", currentSubcategoryData);

  // If there's an error
  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTitle>Error loading data</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  return (
    <>
      {isLoading ? (
        <Card className="p-16 flex justify-center items-center">
          <LoadingSpinner />
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Left sidebar with subcategory selector */}
          <div>
            <StatisticsSidebar 
              activeCategory={activeCategory}
              activeSubcategory={activeSubcategory}
              subcategories={subcategories}
              onSubcategoryChange={onSubcategoryChange}
            />
          </div>
          
          {/* Main content */}
          <div className="md:col-span-3">
            <StatisticsContent currentSubcategoryData={currentSubcategoryData} />
          </div>
        </div>
      )}
    </>
  );
};

export default StatisticsContainer;
