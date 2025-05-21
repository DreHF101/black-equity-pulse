
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StatisticsHeader from "@/components/StatisticsHeader";
import StatisticsSidebar from "@/components/statistics/StatisticsSidebar";
import StatisticsContent from "@/components/statistics/StatisticsContent";
import LoadingSpinner from "@/components/statistics/LoadingSpinner";
import { useStatisticsData } from "@/hooks/useStatisticsData";

const Statistics = () => {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState(category || "education");
  const [activeSubcategory, setActiveSubcategory] = useState<string>("overview");
  
  // Custom hook to fetch and manage statistics data
  const { isLoading, stats, subcategories } = useStatisticsData(activeCategory);

  // Update active category when URL parameter changes
  useEffect(() => {
    if (category && category !== activeCategory) {
      setActiveCategory(category);
      setActiveSubcategory("overview");
    }
  }, [category]);

  const handleCategoryChange = (newCategory: string) => {
    navigate(`/stats/${newCategory}`);
  };

  const handleSubcategoryChange = (subcategory: string) => {
    setActiveSubcategory(subcategory);
  };

  // Current subcategory data
  const currentSubcategoryData = stats?.[activeSubcategory] || null;

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      
      <main className="flex-grow px-4 md:px-8 py-8 bg-gray-50">
        <div className="container mx-auto max-w-7xl">
          <StatisticsHeader 
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
          />
          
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
                  onSubcategoryChange={handleSubcategoryChange}
                />
              </div>
              
              {/* Main content */}
              <div className="md:col-span-3">
                <StatisticsContent currentSubcategoryData={currentSubcategoryData} />
              </div>
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Statistics;
