
import { generateStatId } from './utils';

export const getMockDemographicsData = () => {
  return {
    'population': {
      title: 'Population Distribution',
      description: 'Current population statistics and demographic composition',
      charts: [
        {
          id: generateStatId('demographics'),
          title: 'U.S. Population by Race/Ethnicity (2023)',
          description: 'Total population distribution across major demographic groups',
          type: 'pie',
          data: {
            labels: ['White', 'Hispanic', 'Black', 'Asian', 'Other'],
            datasets: [
              {
                name: 'Population (Millions)',
                data: [236.5, 65.3, 47.9, 22.6, 12.7]
              }
            ]
          }
        },
        {
          id: generateStatId('demographics'),
          title: 'Population Growth Trends (2010-2023)',
          description: 'Population growth rates by demographic group',
          type: 'line',
          data: {
            labels: ['2010', '2012', '2014', '2016', '2018', '2020', '2022', '2023'],
            datasets: [
              {
                name: 'Black Population (Millions)',
                data: [38.9, 40.2, 41.7, 43.0, 44.5, 46.0, 47.2, 47.9]
              },
              {
                name: 'White Population (Millions)',
                data: [243.8, 242.5, 240.8, 238.9, 237.2, 235.8, 236.1, 236.5]
              },
              {
                name: 'Hispanic Population (Millions)',
                data: [50.5, 53.0, 55.4, 57.5, 59.9, 62.1, 64.2, 65.3]
              },
              {
                name: 'Asian Population (Millions)',
                data: [14.7, 16.2, 17.4, 18.5, 19.8, 20.9, 21.9, 22.6]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Census Bureau, Population Estimates (2023)',
        'Bureau of Labor Statistics, Population Projections (2023)'
      ]
    },
    'age-distribution': {
      title: 'Age Distribution Analysis',
      description: 'Age composition across different demographic groups',
      charts: [
        {
          id: generateStatId('demographics'),
          title: 'Age Distribution by Demographics (2023)',
          description: 'Percentage of population in different age groups',
          type: 'bar',
          data: {
            labels: ['Under 18', '18-34', '35-54', '55-64', '65+'],
            datasets: [
              {
                name: 'Black (%)',
                data: [23.8, 25.1, 24.2, 12.9, 14.0]
              },
              {
                name: 'White (%)',
                data: [18.4, 22.3, 24.8, 15.1, 19.4]
              },
              {
                name: 'Hispanic (%)',
                data: [25.8, 27.2, 24.6, 11.8, 10.6]
              },
              {
                name: 'Asian (%)',
                data: [17.9, 24.8, 29.1, 15.2, 13.0]
              }
            ]
          }
        },
        {
          id: generateStatId('demographics'),
          title: 'Median Age by Demographics (2023)',
          description: 'Median age across demographic groups',
          type: 'bar',
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Median Age (Years)',
                data: [34.8, 43.2, 30.3, 37.9]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Census Bureau, American Community Survey (2023)',
        'Bureau of Labor Statistics, Demographics (2023)'
      ]
    },
    'geographic-distribution': {
      title: 'Geographic Distribution',
      description: 'Regional distribution patterns across the United States',
      charts: [
        {
          id: generateStatId('demographics'),
          title: 'Regional Distribution by Demographics (2023)',
          description: 'Percentage of each group living in different U.S. regions',
          type: 'bar',
          data: {
            labels: ['Northeast', 'Midwest', 'South', 'West'],
            datasets: [
              {
                name: 'Black (%)',
                data: [16.8, 17.4, 58.2, 7.6]
              },
              {
                name: 'White (%)',
                data: [17.3, 22.9, 38.1, 21.7]
              },
              {
                name: 'Hispanic (%)',
                data: [14.2, 9.8, 37.6, 38.4]
              },
              {
                name: 'Asian (%)',
                data: [20.1, 11.8, 22.9, 45.2]
              }
            ]
          }
        },
        {
          id: generateStatId('demographics'),
          title: 'Urban vs Rural Distribution (2023)',
          description: 'Percentage living in urban vs rural areas by demographic group',
          type: 'bar',
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Urban (%)',
                data: [85.8, 75.2, 82.1, 96.8]
              },
              {
                name: 'Rural (%)',
                data: [14.2, 24.8, 17.9, 3.2]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Census Bureau, Geographic Distribution (2023)',
        'Economic Research Service, Rural-Urban Demographics (2023)'
      ]
    },
    'migration-patterns': {
      title: 'Migration and Mobility Patterns',
      description: 'Internal migration and mobility trends across demographic groups',
      charts: [
        {
          id: generateStatId('demographics'),
          title: 'Interstate Migration Patterns (2023)',
          description: 'Net interstate migration by demographic group',
          type: 'bar',
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Net Migration Rate (%)',
                data: [0.8, -0.2, 1.2, 2.1]
              }
            ]
          }
        },
        {
          id: generateStatId('demographics'),
          title: 'Educational Migration (2023)',
          description: 'College-educated population migration by demographic group',
          type: 'bar',
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'College Graduate Migration Rate (%)',
                data: [2.3, 1.8, 2.1, 3.4]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Census Bureau, Geographic Mobility (2023)',
        'American Community Survey, Migration Data (2023)'
      ]
    }
  };
};
