
import { generateStatId } from './utils';

export const getMockIncomeData = () => {
  return {
    'income-inequality': {
      title: 'Income Inequality',
      description: 'Analysis of income disparities across different demographics',
      charts: [
        {
          id: generateStatId('income'),
          title: 'Median Household Income by Race (2023)',
          description: 'Median annual household income in dollars',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Income ($)',
                data: [77900, 48100, 57300, 102200]
              }
            ]
          }
        },
        {
          id: generateStatId('income'),
          title: 'Income Gap Trends (2015-2023)',
          description: 'Black household income as percentage of white household income',
          type: 'line',
          data: {
            labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023'],
            datasets: [
              {
                name: 'Percentage',
                data: [60.5, 60.7, 61.2, 61.5, 62.0, 61.8, 62.3, 62.5, 61.7]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Census Bureau, Current Population Survey (2023)',
        'Economic Policy Institute, Income Inequality Report (2023)',
        'Federal Reserve, Survey of Consumer Finances (2023)'
      ]
    },
    'income-distribution': {
      title: 'Income Distribution',
      description: 'Analysis of income distribution across different economic segments',
      charts: [
        {
          id: generateStatId('income'),
          title: 'Income Distribution by Race (2023)',
          description: 'Percentage of households in each income bracket',
          type: 'bar',
          data: {
            labels: ['Under $25K', '$25K-$50K', '$50K-$75K', '$75K-$100K', '$100K-$150K', 'Over $150K'],
            datasets: [
              {
                name: 'White',
                data: [15.3, 18.7, 17.9, 15.2, 18.4, 14.5]
              },
              {
                name: 'Black',
                data: [27.1, 24.3, 18.5, 12.7, 10.8, 6.6]
              }
            ]
          }
        },
        {
          id: generateStatId('income'),
          title: 'Income Mobility by Race (2023)',
          description: 'Likelihood of moving up from bottom income quintile',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Upward Mobility Rate (%)',
                data: [28.7, 16.2, 19.5, 31.4]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Census Bureau, Income and Poverty in the United States (2023)',
        'Opportunity Insights, Intergenerational Mobility Data (2023)',
        'Pew Research Center, Economic Mobility Analysis (2023)'
      ]
    },
    'poverty-rates': {
      title: 'Poverty Rates',
      description: 'Analysis of poverty levels across different demographics',
      charts: [
        {
          id: generateStatId('income'),
          title: 'Poverty Rates by Race (2023)',
          description: 'Percentage of population living below the federal poverty line',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian', 'Native American'],
            datasets: [
              {
                name: 'Poverty Rate (%)',
                data: [8.7, 19.5, 17.2, 8.1, 23.8]
              }
            ]
          }
        },
        {
          id: generateStatId('income'),
          title: 'Child Poverty by Race (2023)',
          description: 'Percentage of children living in poverty',
          type: 'pie',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian', 'Other'],
            datasets: [
              {
                name: 'Poverty Rate (%)',
                data: [10.2, 26.8, 23.7, 9.3, 20.5]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Census Bureau, Poverty Statistics (2023)',
        'Children\'s Defense Fund, Child Poverty in America (2023)',
        'Urban Institute, Poverty Measurement Report (2023)'
      ]
    },
    'wage-growth': {
      title: 'Wage Growth',
      description: 'Analysis of wage growth trends across different demographics',
      charts: [
        {
          id: generateStatId('income'),
          title: 'Real Wage Growth by Race (2015-2023)',
          description: 'Percentage change in inflation-adjusted wages',
          type: 'line',
          data: {
            labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023'],
            datasets: [
              {
                name: 'White',
                data: [0.7, 1.1, 1.5, 1.2, 1.7, -0.3, 2.3, -1.8, 0.2]
              },
              {
                name: 'Black',
                data: [0.5, 0.8, 1.7, 1.5, 2.1, -0.5, 2.6, -2.1, 0.1]
              }
            ]
          }
        },
        {
          id: generateStatId('income'),
          title: 'Wage Growth by Income Level (2023)',
          description: 'Year-over-year wage growth by income percentile',
          type: 'bar',
          data: {
            labels: ['10th percentile', '25th percentile', '50th percentile', '75th percentile', '90th percentile'],
            datasets: [
              {
                name: 'White Workers (%)',
                data: [3.2, 2.7, 1.9, 1.5, 1.2]
              },
              {
                name: 'Black Workers (%)',
                data: [3.8, 3.1, 2.2, 1.7, 0.9]
              }
            ]
          }
        }
      ],
      sources: [
        'Economic Policy Institute, State of Working America Wages (2023)',
        'Bureau of Labor Statistics, Occupational Employment Statistics (2023)',
        'Federal Reserve Bank of Atlanta, Wage Growth Tracker (2023)'
      ]
    }
  };
};
