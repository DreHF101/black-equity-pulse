
// Main entry point for statistics data
import { getMockEducationData } from './educationData';
import { getMockEmploymentData } from './employmentData';
import { getMockHousingData } from './housingData';
import { getMockCrimeData } from './crimeData';
import { getMockIncomeData } from './incomeData';
import { getMockHealthData } from './healthData';
import { getMockWealthData } from './wealthData';
import { getMockDemographicsData } from './demographicsData';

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
  getMockCrimeData,
  getMockIncomeData,
  getMockHealthData,
  getMockWealthData,
  getMockDemographicsData
};
