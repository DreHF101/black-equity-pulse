
import { useState } from "react";
import StatisticsSidebar from "@/components/statistics/StatisticsSidebar";
import StatisticsContent from "@/components/statistics/StatisticsContent";
import LoadingSpinner from "@/components/statistics/LoadingSpinner";
import { useStatisticsData } from "@/hooks/useStatisticsData";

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
  const { isLoading, stats, subcategories } = useStatisticsData(activeCategory);

  // Current subcategory data
  const currentSubcategoryData = stats?.[activeSubcategory] || null;

  return (
    <>
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Left sidebar with category and subcategory selectors */}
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
