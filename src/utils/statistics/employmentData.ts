
import { generateStatId } from './utils';

export const getMockEmploymentData = () => {
  return {
    'unemployment-rates': {
      title: 'Unemployment Rates',
      description: 'Comprehensive unemployment statistics across all major demographic groups',
      charts: [
        {
          id: generateStatId('employment'),
          title: 'Unemployment Rates by Race/Ethnicity (2023)',
          description: 'Current unemployment rates across all major demographic groups',
          type: 'bar',
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Unemployment Rate (%)',
                data: [5.5, 2.9, 4.0, 2.8]
              }
            ]
          }
        },
        {
          id: generateStatId('employment'),
          title: 'Unemployment Rate Trends (2015-2023)',
          description: 'Historical unemployment trends by demographic group',
          type: 'line',
          data: {
            labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023'],
            datasets: [
              {
                name: 'Black',
                data: [9.6, 8.4, 7.5, 6.2, 5.4, 9.9, 8.6, 6.4, 5.5]
              },
              {
                name: 'White',
                data: [4.6, 4.3, 3.8, 3.2, 2.8, 7.0, 5.2, 3.1, 2.9]
              },
              {
                name: 'Hispanic',
                data: [6.6, 5.8, 4.8, 4.2, 3.7, 8.4, 6.6, 4.4, 4.0]
              },
              {
                name: 'Asian',
                data: [4.0, 3.6, 3.1, 2.8, 2.5, 5.8, 4.6, 3.2, 2.8]
              }
            ]
          }
        }
      ],
      sources: [
        'Bureau of Labor Statistics, Employment Status by Race and Ethnicity (2023)',
        'Economic Policy Institute, State of Working America (2023)'
      ]
    },
    'wage-disparities': {
      title: 'Wage Disparities',
      description: 'Analysis of wage gaps and income differences across demographic groups',
      charts: [
        {
          id: generateStatId('employment'),
          title: 'Median Weekly Earnings by Race/Ethnicity (2023)',
          description: 'Full-time workers median weekly earnings by demographic group',
          type: 'bar',
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Median Weekly Earnings ($)',
                data: [762, 1,005, 760, 1,336]
              }
            ]
          }
        },
        {
          id: generateStatId('employment'),
          title: 'Wage Gap Trends (2015-2023)',
          description: 'Earnings compared to white workers over time',
          type: 'line',
          data: {
            labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023'],
            datasets: [
              {
                name: 'Black vs White (%)',
                data: [74, 75, 75, 76, 76, 77, 76, 76, 76]
              },
              {
                name: 'Hispanic vs White (%)',
                data: [71, 72, 72, 73, 74, 75, 75, 75, 76]
              },
              {
                name: 'Asian vs White (%)',
                data: [125, 127, 129, 130, 132, 133, 133, 133, 133]
              }
            ]
          }
        }
      ],
      sources: [
        'Bureau of Labor Statistics, Usual Weekly Earnings (2023)',
        'Economic Policy Institute, Wage Tracker (2023)'
      ]
    },
    'occupation-distribution': {
      title: 'Occupation Distribution',
      description: 'Employment distribution across different occupational categories by demographic group',
      charts: [
        {
          id: generateStatId('employment'),
          title: 'Employment by Occupation Category (2023)',
          description: 'Percentage distribution of workers by major occupation groups',
          type: 'bar',
          data: {
            labels: ['Management', 'Professional', 'Service', 'Sales', 'Construction', 'Production'],
            datasets: [
              {
                name: 'Black (%)',
                data: [8.2, 23.1, 25.8, 10.4, 6.8, 8.9]
              },
              {
                name: 'White (%)',
                data: [11.8, 25.2, 16.2, 10.8, 9.1, 7.4]
              },
              {
                name: 'Hispanic (%)',
                data: [7.1, 16.8, 22.5, 11.2, 16.8, 12.1]
              },
              {
                name: 'Asian (%)',
                data: [15.2, 39.8, 15.1, 8.9, 2.8, 6.2]
              }
            ]
          }
        }
      ],
      sources: [
        'Bureau of Labor Statistics, Labor Force Characteristics by Race and Ethnicity (2023)'
      ]
    }
  };
};
