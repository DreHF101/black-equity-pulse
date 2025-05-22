
import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export const useStatisticsNavigation = () => {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState(category || "education");
  const [activeSubcategory, setActiveSubcategory] = useState<string>("overview");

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

  return {
    activeCategory,
    activeSubcategory,
    handleCategoryChange,
    handleSubcategoryChange
  };
};
