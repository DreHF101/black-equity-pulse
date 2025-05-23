
import { useState, useEffect } from "react";
import { getMockDataForCategory } from "@/utils/statistics";
import { getSubcategoriesForCategory } from "@/constants/statistics";

// Map subcategory keys to actual data keys
const getDataKeyForSubcategory = (category: string, subcategory: string): string => {
  // Handle legacy "justice" category references
  const normalizedCategory = category === "justice" ? "crime" : category;
  
  // Mapping for education category
  if (normalizedCategory === 'education') {
    switch (subcategory) {
      case 'overview': return 'graduation-rates'; // Default to graduation rates for overview
      case 'graduation': return 'graduation-rates';
      case 'attainment': return 'educational-attainment';
      case 'achievement': return 'achievement-gap'; // Map achievement subcategory to achievement-gap data key
      case 'funding': return 'school-funding';
      case 'college': return 'college-debt';
      default: return subcategory;
    }
  }
  
  // Mapping for employment category
  if (normalizedCategory === 'employment') {
    switch (subcategory) {
      case 'overview': return 'unemployment-rates'; // Default to unemployment rates for overview
      case 'unemployment': return 'unemployment-rates';
      case 'wage_gaps': return 'wage-disparities';
      case 'occupation': return 'occupation-distribution';
      default: return subcategory.replace(/_/g, '-');
    }
  }
  
  // Mapping for housing category
  if (normalizedCategory === 'housing') {
    switch (subcategory) {
      case 'overview': return 'homeownership'; // Default to homeownership for overview
      case 'ownership': return 'homeownership';
      case 'values': return 'housing-costs';
      case 'segregation': return 'residential-segregation';
      case 'discrimination': return 'mortgage-lending'; // Match closest data we have
      case 'affordability': return 'housing-costs';
      default: return subcategory.replace(/_/g, '-');
    }
  }
  
  // Mapping for crime category
  if (normalizedCategory === 'crime') {
    switch (subcategory) {
      case 'overview': return 'policing-disparities'; // Default to policing disparities for overview
      case 'arrests': return 'policing-disparities'; // Match to closest data we have
      case 'incarceration': return 'incarceration';
      case 'police_violence': return 'use-of-force'; // Map to use-of-force data
      case 'sentencing': return 'sentencing';
      case 'juvenile': return 'sentencing'; // We don't have juvenile data, default to sentencing
      default: return subcategory.replace(/_/g, '-');
    }
  }
  
  // Mapping for income category
  if (normalizedCategory === 'income') {
    switch (subcategory) {
      case 'overview': return 'income-inequality'; // Default to income inequality for overview
      case 'household': return 'income-distribution'; // Map household to income-distribution
      case 'poverty': return 'poverty-rates';
      case 'wage_gap': return 'wage-growth'; // Match closest data we have
      case 'income_mobility': return 'income-distribution'; // Default to income distribution which has mobility data
      default: return subcategory.replace(/_/g, '-');
    }
  }
  
  // Mapping for demographics category
  if (normalizedCategory === 'demographics') {
    switch (subcategory) {
      case 'overview': return 'population'; // Default to population for overview
      case 'population': return 'population';
      case 'age': return 'age-distribution';
      case 'geographic': return 'geographic-distribution';
      case 'household': return 'migration-patterns'; // We don't have household composition data, map to closest available
      default: return subcategory.replace(/_/g, '-');
    }
  }

  // Mapping for wealth category
  if (normalizedCategory === 'wealth') {
    switch (subcategory) {
      case 'overview': return 'net-worth'; // Default to net-worth for overview
      case 'net_worth': return 'net-worth';
      case 'assets': return 'financial-assets';
      case 'debt': return 'debt-burden';
      case 'banking': return 'financial-assets'; // Map to closest available
      case 'investment': return 'business-ownership'; // Map to closest available
      default: return subcategory.replace(/_/g, '-');
    }
  }
  
  // Mapping for health category
  if (normalizedCategory === 'health') {
    switch (subcategory) {
      case 'overview': return 'overview'; // Default to overview for health
      case 'health-insurance': return 'health-insurance';
      case 'life-expectancy': return 'life-expectancy';
      case 'maternal-health': return 'maternal-health';
      case 'chronic-diseases': return 'chronic-diseases';
      case 'healthcare-access': return 'healthcare-access';
      default: return subcategory.replace(/_/g, '-');
    }
  }
  
  // For other categories, handle similar mappings if needed
  return subcategory.replace(/-/g, '_').replace(/_/g, '-');
};

export const useStatisticsData = (activeCategory: string) => {
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [stats, setStats] = useState<any>({});
  const [error, setError] = useState<string | null>(null);

  // Fetch statistics data when category changes
  useEffect(() => {
    const fetchStatistics = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        // Normalize category (convert "justice" to "crime" for backwards compatibility)
        const normalizedCategory = activeCategory === "justice" ? "crime" : activeCategory;
        
        // Get mock data for the selected category
        const mockData = getMockDataForCategory(normalizedCategory);
        
        // Debug: Log the fetched data to verify structure
        console.log(`Fetched data for category: ${normalizedCategory}`, mockData);
        
        if (Object.keys(mockData).length === 0) {
          setError(`No data available for category: ${normalizedCategory}`);
        }
        
        // Add a small delay to simulate API fetch
        setTimeout(() => {
          setStats(mockData);
          setIsLoading(false);
        }, 700);
      } catch (error) {
        console.error("Error fetching statistics:", error);
        setError("Failed to load statistics data");
        setIsLoading(false);
      }
    };

    fetchStatistics();
  }, [activeCategory]);

  // Get available subcategories for current category
  // Normalize category (convert "justice" to "crime") for subcategories
  const normalizedCategory = activeCategory === "justice" ? "crime" : activeCategory;
  const subcategories = getSubcategoriesForCategory(normalizedCategory);

  return {
    stats,
    isLoading,
    error,
    subcategories,
    getDataKeyForSubcategory
  };
};
