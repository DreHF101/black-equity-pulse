
import StatisticsLayout from "@/components/statistics/StatisticsLayout";
import StatisticsContainer from "@/components/statistics/StatisticsContainer";
import { useStatisticsNavigation } from "@/hooks/useStatisticsNavigation";

const Statistics = () => {
  const {
    activeCategory,
    activeSubcategory,
    handleCategoryChange,
    handleSubcategoryChange
  } = useStatisticsNavigation();

  return (
    <StatisticsLayout
      activeCategory={activeCategory}
      onCategoryChange={handleCategoryChange}
    >
      <StatisticsContainer
        activeCategory={activeCategory}
        activeSubcategory={activeSubcategory}
        onSubcategoryChange={handleSubcategoryChange}
      />
    </StatisticsLayout>
  );
};

export default Statistics;
