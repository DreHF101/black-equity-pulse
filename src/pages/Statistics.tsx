
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import StatisticsLayout from "@/components/statistics/StatisticsLayout";
import EnhancedStatisticsContainer from "@/components/statistics/EnhancedStatisticsContainer";
import { useStatisticsNavigation } from "@/hooks/useStatisticsNavigation";
import StatisticsTabs from "@/components/statistics/StatisticsTabs";

const Statistics = () => {
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  
  const {
    activeCategory,
    activeSubcategory,
    handleCategoryChange,
    handleSubcategoryChange,
    setInitialCategory
  } = useStatisticsNavigation();

  // Set initial category from URL parameters if present
  useEffect(() => {
    if (categoryParam) {
      // Convert potential "justice" param to "crime" for backwards compatibility
      const normalizedCategory = categoryParam === "justice" ? "crime" : categoryParam;
      setInitialCategory(normalizedCategory);
    }
  }, [categoryParam, setInitialCategory]);

  // Debug logging
  useEffect(() => {
    console.log("Statistics page - Active category:", activeCategory);
    console.log("Statistics page - Active subcategory:", activeSubcategory);
  }, [activeCategory, activeSubcategory]);

  return (
    <StatisticsLayout>
      <StatisticsTabs 
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />
      <EnhancedStatisticsContainer
        activeCategory={activeCategory}
        activeSubcategory={activeSubcategory}
        onSubcategoryChange={handleSubcategoryChange}
      />
    </StatisticsLayout>
  );
};

export default Statistics;
