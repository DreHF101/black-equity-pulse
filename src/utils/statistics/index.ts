import { getCrimeData } from "./crimeData";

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
