
import { useState, useEffect, useCallback } from "react";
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

  // Set the initial category (useful for query parameters)
  const setInitialCategory = useCallback((newCategory: string) => {
    console.log(`Setting initial category to ${newCategory}`);
    setActiveCategory(newCategory);
    
    // Reset subcategory when category changes
    const availableSubcategories = getSubcategoriesForCategory(newCategory);
    const firstSubcategory = Object.keys(availableSubcategories)[0] || "overview";
    setActiveSubcategory(firstSubcategory);
  }, []);

  const handleCategoryChange = (newCategory: string) => {
    navigate(`/statistics`);
    setActiveCategory(newCategory);
  };

  const handleSubcategoryChange = (subcategory: string) => {
    console.log(`Changing subcategory from ${activeSubcategory} to ${subcategory}`);
    setActiveSubcategory(subcategory);
  };

  return {
    activeCategory,
    activeSubcategory,
    handleCategoryChange,
    handleSubcategoryChange,
    setInitialCategory
  };
};
