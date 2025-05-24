
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import StatisticsLayout from "@/components/statistics/StatisticsLayout";
import EnhancedStatisticsContainer from "@/components/statistics/EnhancedStatisticsContainer";
import StatisticsTabs from "@/components/statistics/StatisticsTabs";
import AIDashboard from "@/components/statistics/AIDashboard";
import { STATISTICS_CATEGORIES, getSubcategoriesForCategory } from "@/constants/statistics";

const Statistics = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState('education');
  const [activeSubcategory, setActiveSubcategory] = useState('');

  // Initialize category and subcategory from URL or defaults
  useEffect(() => {
    const categoryParam = searchParams.get("category");
    const subcategoryParam = searchParams.get("subcategory");
    
    if (categoryParam && STATISTICS_CATEGORIES[categoryParam]) {
      setActiveCategory(categoryParam);
      
      const subcategories = getSubcategoriesForCategory(categoryParam);
      const subcategoryKeys = Object.keys(subcategories);
      
      if (subcategoryParam && subcategories[subcategoryParam]) {
        setActiveSubcategory(subcategoryParam);
      } else if (subcategoryKeys.length > 0) {
        setActiveSubcategory(subcategoryKeys[0]);
      }
    } else {
      // Default to education category
      setActiveCategory('education');
      const subcategories = getSubcategoriesForCategory('education');
      const subcategoryKeys = Object.keys(subcategories);
      if (subcategoryKeys.length > 0) {
        setActiveSubcategory(subcategoryKeys[0]);
      }
    }
  }, [searchParams]);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    
    // Set first subcategory as default
    const subcategories = getSubcategoriesForCategory(category);
    const subcategoryKeys = Object.keys(subcategories);
    const firstSubcategory = subcategoryKeys.length > 0 ? subcategoryKeys[0] : '';
    setActiveSubcategory(firstSubcategory);
    
    // Update URL
    setSearchParams({ 
      category, 
      ...(firstSubcategory && { subcategory: firstSubcategory })
    });
    
    console.log(`Category changed to: ${category}, subcategory: ${firstSubcategory}`);
  };

  const handleSubcategoryChange = (subcategory: string) => {
    setActiveSubcategory(subcategory);
    setSearchParams({ 
      category: activeCategory, 
      subcategory 
    });
    
    console.log(`Subcategory changed to: ${subcategory}`);
  };

  return (
    <StatisticsLayout>
      <div className="mb-8">
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Black Community Statistics
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto">
            Comprehensive statistical analysis of key areas affecting the Black community
          </p>
        </div>

        <StatisticsTabs 
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
        />
      </div>
      
      <EnhancedStatisticsContainer
        activeCategory={activeCategory}
        activeSubcategory={activeSubcategory}
        onSubcategoryChange={handleSubcategoryChange}
      />
    </StatisticsLayout>
  );
};

export default Statistics;
