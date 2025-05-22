

import { getMockCrimeData as getCrimeData } from "./crimeData";
import { getMockEducationData } from './educationData';
import { getMockEmploymentData } from './employmentData';
import { getMockHousingData } from './housingData';
import { getMockIncomeData } from './incomeData';
import { getMockHealthData } from './healthData';
import { getMockWealthData } from './wealthData';
import { getMockDemographicsData } from './demographicsData';

// Add a specific function for getting mock crime data with charts
export function getMockCrimeData() {
  // Get crime data
  const crimeData = getCrimeData();
  
  // Flatten the nested structure to make charts directly accessible
  const charts = [
    ...(crimeData['policing-disparities']?.charts || []),
    ...(crimeData['use-of-force']?.charts || []),
    ...(crimeData.incarceration?.charts || []),
    ...(crimeData.sentencing?.charts || [])
  ];
  
  return { 
    ...crimeData, 
    charts 
  };
}

// Export the main function to get data for a specific category
export const getMockDataForCategory = (category: string): any => {
  switch (category.toLowerCase()) {
    case 'education':
      return getMockEducationData();
    case 'employment':
      return getMockEmploymentData();
    case 'housing':
      return getMockHousingData();
    case 'crime':
      return getMockCrimeData();
    case 'income':
      return getMockIncomeData();
    case 'health':
      return getMockHealthData();
    case 'wealth':
      return getMockWealthData();
    case 'demographics':
      return getMockDemographicsData();
    default:
      console.warn(`No data available for category: ${category}`);
      return {};
  }
};

// Re-export all individual data getters for direct access
export {
  getMockEducationData,
  getMockEmploymentData,
  getMockHousingData,
  getMockIncomeData,
  getMockHealthData,
  getMockWealthData,
  getMockDemographicsData
};
