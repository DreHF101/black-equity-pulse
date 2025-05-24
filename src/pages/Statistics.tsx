
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import StatisticsLayout from "@/components/statistics/StatisticsLayout";
import RevolutionaryStatisticsContainer from "@/components/statistics/RevolutionaryStatisticsContainer";
import RevolutionaryStatisticsTabs from "@/components/statistics/RevolutionaryStatisticsTabs";
import { REVOLUTIONARY_STATISTICS_CATEGORIES, getRevolutionarySubcategories } from "@/constants/revolutionaryStatistics";

const Statistics = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState('wealth-building');
  const [activeSubcategory, setActiveSubcategory] = useState('');

  // Initialize category and subcategory from URL or defaults
  useEffect(() => {
    const categoryParam = searchParams.get("category");
    const subcategoryParam = searchParams.get("subcategory");
    
    if (categoryParam && REVOLUTIONARY_STATISTICS_CATEGORIES[categoryParam]) {
      setActiveCategory(categoryParam);
      
      const subcategories = getRevolutionarySubcategories(categoryParam);
      const subcategoryKeys = Object.keys(subcategories);
      
      if (subcategoryParam && subcategories[subcategoryParam]) {
        setActiveSubcategory(subcategoryParam);
      } else if (subcategoryKeys.length > 0) {
        setActiveSubcategory(subcategoryKeys[0]);
      }
    } else {
      // Default to wealth-building category
      setActiveCategory('wealth-building');
      const subcategories = getRevolutionarySubcategories('wealth-building');
      const subcategoryKeys = Object.keys(subcategories);
      if (subcategoryKeys.length > 0) {
        setActiveSubcategory(subcategoryKeys[0]);
      }
    }
  }, [searchParams]);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    
    // Set first subcategory as default
    const subcategories = getRevolutionarySubcategories(category);
    const subcategoryKeys = Object.keys(subcategories);
    const firstSubcategory = subcategoryKeys.length > 0 ? subcategoryKeys[0] : '';
    setActiveSubcategory(firstSubcategory);
    
    // Update URL
    setSearchParams({ 
      category, 
      ...(firstSubcategory && { subcategory: firstSubcategory })
    });
    
    console.log(`Revolutionary category changed to: ${category}, subcategory: ${firstSubcategory}`);
  };

  const handleSubcategoryChange = (subcategory: string) => {
    setActiveSubcategory(subcategory);
    setSearchParams({ 
      category: activeCategory, 
      subcategory 
    });
    
    console.log(`Revolutionary subcategory changed to: ${subcategory}`);
  };

  return (
    <StatisticsLayout>
      <RevolutionaryStatisticsTabs 
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
      />
      <RevolutionaryStatisticsContainer
        activeCategory={activeCategory}
        activeSubcategory={activeSubcategory}
        onSubcategoryChange={handleSubcategoryChange}
      />
    </StatisticsLayout>
  );
};

export default Statistics;
