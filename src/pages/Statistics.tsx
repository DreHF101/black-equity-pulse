
import { useEffect } from "react";
import StatisticsLayout from "@/components/statistics/StatisticsLayout";
import StatisticsContainer from "@/components/statistics/StatisticsContainer";
import { useStatisticsNavigation } from "@/hooks/useStatisticsNavigation";
import StatisticsTabs from "@/components/statistics/StatisticsTabs";

const Statistics = () => {
  const {
    activeCategory,
    activeSubcategory,
    handleCategoryChange,
    handleSubcategoryChange
  } = useStatisticsNavigation();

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
      <StatisticsContainer
        activeCategory={activeCategory}
        activeSubcategory={activeSubcategory}
        onSubcategoryChange={handleSubcategoryChange}
      />
    </StatisticsLayout>
  );
};

export default Statistics;
