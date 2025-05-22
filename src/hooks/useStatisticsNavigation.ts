
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getSubcategoriesForCategory } from "@/constants/statistics";

export const useStatisticsNavigation = () => {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState(category || "education");
  const [activeSubcategory, setActiveSubcategory] = useState<string>("overview");

  // Update active category when URL parameter changes
  useEffect(() => {
    if (category && category !== activeCategory) {
      setActiveCategory(category);
      
      // When category changes, reset to the first available subcategory
      const availableSubcategories = getSubcategoriesForCategory(category);
      const firstSubcategory = Object.keys(availableSubcategories)[0] || "overview";
      setActiveSubcategory(firstSubcategory);
      
      console.log(`Category changed to ${category}, setting subcategory to ${firstSubcategory}`);
    }
  }, [category, activeCategory]);

  // Initialize with the overview subcategory
  useEffect(() => {
    if (activeCategory && activeSubcategory === "") {
      const availableSubcategories = getSubcategoriesForCategory(activeCategory);
      const firstSubcategory = Object.keys(availableSubcategories)[0] || "overview";
      setActiveSubcategory(firstSubcategory);
      console.log(`Initializing subcategory to ${firstSubcategory}`);
    }
  }, [activeCategory, activeSubcategory]);

  const handleCategoryChange = (newCategory: string) => {
    navigate(`/stats/${newCategory}`);
  };

  const handleSubcategoryChange = (subcategory: string) => {
    console.log(`Changing subcategory from ${activeSubcategory} to ${subcategory}`);
    setActiveSubcategory(subcategory);
  };

  return {
    activeCategory,
    activeSubcategory,
    handleCategoryChange,
    handleSubcategoryChange
  };
};
