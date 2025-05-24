
import { generateStatId } from './utils';

export const getMockIncomeData = () => {
  return {
    'income-inequality': {
      title: 'Income Inequality Analysis',
      description: 'Comprehensive analysis of income disparities across all major demographic groups',
      charts: [
        {
          id: generateStatId('income'),
          title: 'Median Household Income by Race/Ethnicity (2023)',
          description: 'Annual median household income comparison across demographic groups',
          type: 'bar',
          data: {
            labels: ['Black Households', 'White Households', 'Hispanic Households', 'Asian Households'],
            datasets: [
              {
                name: 'Median Annual Income ($)',
                data: [48000, 78000, 57000, 95000]
              }
            ]
          }
        },
        {
          id: generateStatId('income'),
          title: 'Income Distribution Across Demographics (2023)',
          description: 'Percentage of households in different income brackets by race/ethnicity',
          type: 'bar',
          data: {
            labels: ['Under $25k', '$25k-$50k', '$50k-$75k', '$75k-$100k', 'Over $100k'],
            datasets: [
              {
                name: 'Black Households (%)',
                data: [28.2, 24.8, 17.1, 12.4, 17.5]
              },
              {
                name: 'White Households (%)',
                data: [16.8, 20.1, 18.2, 15.3, 29.6]
              },
              {
                name: 'Hispanic Households (%)',
                data: [22.4, 23.7, 19.1, 14.2, 20.6]
              },
              {
                name: 'Asian Households (%)',
                data: [12.1, 15.8, 16.4, 16.2, 39.5]
              }
            ]
          }
        },
        {
          id: generateStatId('income'),
          title: 'Income Gap Ratio Compared to White Households (2023)',
          description: 'How much each group earns for every dollar earned by white households',
          type: 'bar',
          data: {
            labels: ['Black vs White', 'Hispanic vs White', 'Asian vs White', 'White (Baseline)'],
            datasets: [
              {
                name: 'Income Ratio (per $1 white income)',
                data: [0.62, 0.73, 1.22, 1.00]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Census Bureau, Income and Poverty in the United States (2023)',
        'Bureau of Labor Statistics, Consumer Expenditure Survey (2023)'
      ]
    },
    'poverty-rates': {
      title: 'Poverty Rates Analysis',
      description: 'Poverty statistics and trends across demographic groups',
      charts: [
        {
          id: generateStatId('income'),
          title: 'Poverty Rates by Race/Ethnicity (2023)',
          description: 'Percentage of individuals living below the federal poverty line ($14,580 for individuals)',
          type: 'bar',
          data: {
            labels: ['Black Americans', 'White Americans', 'Hispanic Americans', 'Asian Americans'],
            datasets: [
              {
                name: 'People in Poverty (%)',
                data: [17.1, 8.1, 15.7, 7.2]
              }
            ]
          }
        },
        {
          id: generateStatId('income'),
          title: 'Child Poverty Rates by Demographics (2023)',
          description: 'Percentage of children under 18 living in households below poverty line',
          type: 'bar',
          data: {
            labels: ['Black Children', 'White Children', 'Hispanic Children', 'Asian Children'],
            datasets: [
              {
                name: 'Children in Poverty (%)',
                data: [25.8, 8.3, 20.9, 6.1]
              }
            ]
          }
        },
        {
          id: generateStatId('income'),
          title: 'Poverty Rate Trends Over Time (2010-2023)',
          description: 'Historical poverty rates showing progress and setbacks by demographic group',
          type: 'line',
          data: {
            labels: ['2010', '2012', '2014', '2016', '2018', '2020', '2022', '2023'],
            datasets: [
              {
                name: 'Black Americans (%)',
                data: [27.4, 27.2, 26.2, 22.0, 20.8, 19.5, 17.8, 17.1]
              },
              {
                name: 'White Americans (%)',
                data: [9.9, 9.7, 10.1, 8.8, 8.1, 8.2, 8.0, 8.1]
              },
              {
                name: 'Hispanic Americans (%)',
                data: [26.6, 25.6, 23.6, 19.4, 17.6, 18.8, 16.9, 15.7]
              },
              {
                name: 'Asian Americans (%)',
                data: [12.1, 11.7, 12.0, 10.1, 7.3, 8.1, 7.4, 7.2]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Census Bureau, Poverty Thresholds and Poverty Guidelines (2023)',
        'Bureau of Labor Statistics, A Profile of the Working Poor (2023)'
      ]
    },
    'income-distribution': {
      title: 'Income Distribution and Economic Mobility',
      description: 'Analysis of income distribution patterns and economic mobility across demographic groups',
      charts: [
        {
          id: generateStatId('income'),
          title: 'Income Quintile Distribution by Race/Ethnicity (2023)',
          description: 'How demographic groups are distributed across income levels (each quintile = 20% of population)',
          type: 'bar',
          data: {
            labels: ['Bottom 20%', '2nd Quintile', '3rd Quintile', '4th Quintile', 'Top 20%'],
            datasets: [
              {
                name: 'Black Americans (%)',
                data: [32, 25, 20, 15, 8]
              },
              {
                name: 'White Americans (%)',
                data: [16, 19, 20, 22, 23]
              },
              {
                name: 'Hispanic Americans (%)',
                data: [26, 23, 21, 18, 12]
              },
              {
                name: 'Asian Americans (%)',
                data: [14, 16, 18, 21, 31]
              }
            ]
          }
        },
        {
          id: generateStatId('income'),
          title: 'Economic Mobility: Income Changes (2019-2023)',
          description: 'Percentage change in median household income during recent years',
          type: 'bar',
          data: {
            labels: ['Black Households', 'White Households', 'Hispanic Households', 'Asian Households'],
            datasets: [
              {
                name: 'Income Growth Rate (%)',
                data: [12.5, 8.2, 15.1, 7.8]
              }
            ]
          }
        }
      ],
      sources: [
        'Congressional Budget Office, Distribution of Household Income (2023)',
        'Federal Reserve, Survey of Consumer Finances (2023)'
      ]
    }
  };
};
