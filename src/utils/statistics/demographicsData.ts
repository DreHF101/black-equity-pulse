
import { generateStatId } from './utils';

export const getMockDemographicsData = () => {
  return {
    'population': {
      title: 'Population Distribution',
      description: 'Analysis of population demographics across the United States',
      charts: [
        {
          id: generateStatId('demographics'),
          title: 'U.S. Population by Race (2023)',
          description: 'Percentage breakdown of U.S. population by racial group',
          type: 'pie',
          data: {
            labels: ['White (non-Hispanic)', 'Black', 'Hispanic/Latino', 'Asian', 'Native American', 'Two or more races', 'Other'],
            datasets: [
              {
                name: 'Percentage',
                data: [58.9, 13.6, 18.9, 6.1, 1.3, 2.8, 0.4]
              }
            ]
          }
        },
        {
          id: generateStatId('demographics'),
          title: 'Black Population by Region (2023)',
          description: 'Distribution of Black population across U.S. regions',
          type: 'bar',
          data: {
            labels: ['South', 'Midwest', 'Northeast', 'West'],
            datasets: [
              {
                name: 'Percentage of U.S. Black Population',
                data: [56.2, 18.3, 16.8, 8.7]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Census Bureau, Population Estimates (2023)',
        'Pew Research Center, U.S. Demographics Analysis (2023)'
      ]
    },
    'age-distribution': {
      title: 'Age Distribution',
      description: 'Analysis of age demographics across different racial groups',
      charts: [
        {
          id: generateStatId('demographics'),
          title: 'Age Distribution by Race (2023)',
          description: 'Percentage breakdown of population in each age group',
          type: 'bar',
          data: {
            labels: ['Under 18', '18-34', '35-49', '50-64', '65+'],
            datasets: [
              {
                name: 'White (%)',
                data: [19.3, 20.1, 17.9, 21.4, 21.3]
              },
              {
                name: 'Black (%)',
                data: [23.8, 24.2, 19.5, 19.7, 12.8]
              }
            ]
          }
        },
        {
          id: generateStatId('demographics'),
          title: 'Median Age by Race (2023)',
          description: 'Median age in years for each racial group',
          type: 'bar',
          data: {
            labels: ['White (non-Hispanic)', 'Black', 'Hispanic/Latino', 'Asian', 'Native American'],
            datasets: [
              {
                name: 'Median Age (years)',
                data: [43.7, 34.9, 30.2, 37.8, 33.1]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Census Bureau, Age and Sex Composition in the United States (2023)',
        'Kaiser Family Foundation, Population Demographics Report (2023)'
      ]
    },
    'geographic-distribution': {
      title: 'Geographic Distribution',
      description: 'Analysis of geographic distribution of Black population',
      charts: [
        {
          id: generateStatId('demographics'),
          title: 'States with Largest Black Populations (2023)',
          description: 'States with highest percentage of Black residents',
          type: 'bar',
          data: {
            labels: ['Mississippi', 'Louisiana', 'Georgia', 'Maryland', 'Alabama', 'South Carolina', 'Delaware', 'North Carolina', 'Virginia', 'Tennessee'],
            datasets: [
              {
                name: 'Percentage Black',
                data: [37.8, 33.1, 32.6, 31.1, 26.8, 26.5, 23.2, 22.3, 20.6, 17.1]
              }
            ]
          }
        },
        {
          id: generateStatId('demographics'),
          title: 'Black Population in Major Cities (2023)',
          description: 'Percentage of Black residents in major U.S. cities',
          type: 'bar',
          data: {
            labels: ['Detroit', 'Memphis', 'Baltimore', 'Atlanta', 'Washington DC', 'New Orleans', 'Cleveland', 'Philadelphia', 'Chicago', 'Houston'],
            datasets: [
              {
                name: 'Percentage Black',
                data: [77.2, 64.3, 62.5, 50.7, 45.4, 58.5, 48.8, 42.1, 29.3, 22.8]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Census Bureau, American Community Survey (2023)',
        'Brookings Institution, Metro Demographic Analysis (2023)'
      ]
    },
    'migration-patterns': {
      title: 'Migration Patterns',
      description: 'Analysis of migration patterns in Black communities',
      charts: [
        {
          id: generateStatId('demographics'),
          title: 'Black Population Migration (2015-2023)',
          description: 'Net migration of Black residents by region',
          type: 'line',
          data: {
            labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023'],
            datasets: [
              {
                name: 'South',
                data: [62.5, 71.2, 76.8, 82.3, 83.7, 65.1, 93.5, 97.2, 103.5]
              },
              {
                name: 'West',
                data: [12.3, 14.1, 18.5, 22.3, 25.7, 16.2, 28.5, 31.2, 34.8]
              },
              {
                name: 'Northeast',
                data: [-32.5, -37.1, -42.8, -45.3, -47.2, -38.7, -52.5, -55.3, -61.2]
              },
              {
                name: 'Midwest',
                data: [-42.3, -48.2, -52.5, -59.3, -62.2, -42.6, -69.5, -73.1, -77.1]
              }
            ]
          }
        },
        {
          id: generateStatId('demographics'),
          title: 'Reasons for Black Migration (2023)',
          description: 'Primary reasons for interstate migration among Black Americans',
          type: 'pie',
          data: {
            labels: ['Job Opportunities', 'Housing Costs', 'Family Reasons', 'Education', 'Climate/Environment', 'Other'],
            datasets: [
              {
                name: 'Percentage',
                data: [42.6, 22.3, 15.8, 7.9, 5.4, 6.0]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Census Bureau, Geographic Mobility Report (2023)',
        'Economic Policy Institute, Black Migration Trends (2023)',
        'Urban Institute, Population Mobility Analysis (2023)'
      ]
    }
  };
};
