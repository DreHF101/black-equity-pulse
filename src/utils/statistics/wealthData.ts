
import { generateStatId } from './utils';

export const getMockWealthData = () => {
  return {
    'net-worth': {
      title: 'Net Worth',
      description: 'Analysis of household wealth across different demographics',
      charts: [
        {
          id: generateStatId('wealth'),
          title: 'Median Net Worth by Race (2023)',
          description: 'Median household net worth in dollars',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Net Worth ($)',
                data: [188200, 24100, 36200, 255600]
              }
            ]
          }
        },
        {
          id: generateStatId('wealth'),
          title: 'Wealth Gap Trends (2015-2023)',
          description: 'Black household wealth as percentage of white household wealth',
          type: 'line',
          data: {
            labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023'],
            datasets: [
              {
                name: 'Percentage',
                data: [11.2, 11.5, 11.9, 12.1, 12.3, 12.2, 12.5, 12.8, 12.8]
              }
            ]
          }
        }
      ],
      sources: [
        'Federal Reserve, Survey of Consumer Finances (2023)',
        'Brookings Institution, Examining the Black-white wealth gap (2023)',
        'Urban Institute, Wealth Inequality Analysis (2023)'
      ]
    },
    'financial-assets': {
      title: 'Financial Assets',
      description: 'Analysis of financial asset ownership across different demographics',
      charts: [
        {
          id: generateStatId('wealth'),
          title: 'Stock Ownership by Race (2023)',
          description: 'Percentage of households with stock market investments',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Stock Ownership (%)',
                data: [61.2, 33.5, 28.4, 58.3]
              }
            ]
          }
        },
        {
          id: generateStatId('wealth'),
          title: 'Retirement Account Ownership (2023)',
          description: 'Percentage of households with retirement accounts',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Ownership Rate (%)',
                data: [57.3, 34.2, 30.7, 54.1]
              },
              {
                name: 'Median Value ($1000s)',
                data: [120.4, 38.6, 31.2, 109.8]
              }
            ]
          }
        }
      ],
      sources: [
        'Federal Reserve, Survey of Consumer Finances (2023)',
        'FINRA, Financial Capability Study (2023)',
        'Employee Benefit Research Institute, Retirement Confidence Survey (2023)'
      ]
    },
    'debt-burden': {
      title: 'Debt Burden',
      description: 'Analysis of household debt across different demographics',
      charts: [
        {
          id: generateStatId('wealth'),
          title: 'Debt-to-Income Ratio by Race (2023)',
          description: 'Median debt as percentage of annual income',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Debt-to-Income Ratio (%)',
                data: [95.3, 122.7, 116.5, 102.4]
              }
            ]
          }
        },
        {
          id: generateStatId('wealth'),
          title: 'Types of Debt by Race (2023)',
          description: 'Percentage of households with different types of debt',
          type: 'bar',
          data: {
            labels: ['Mortgage', 'Auto Loan', 'Credit Card', 'Student Loan', 'Medical Debt'],
            datasets: [
              {
                name: 'White (%)',
                data: [43.8, 37.5, 48.2, 21.6, 16.3]
              },
              {
                name: 'Black (%)',
                data: [26.2, 33.7, 45.6, 31.2, 27.9]
              }
            ]
          }
        }
      ],
      sources: [
        'Federal Reserve, Survey of Consumer Finances (2023)',
        'Urban Institute, Debt in America (2023)',
        'Consumer Financial Protection Bureau, Consumer Credit Report (2023)'
      ]
    },
    'business-ownership': {
      title: 'Business Ownership',
      description: 'Analysis of business ownership across different demographics',
      charts: [
        {
          id: generateStatId('wealth'),
          title: 'Business Ownership by Race (2023)',
          description: 'Percentage of adults who own a business',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Ownership Rate (%)',
                data: [7.2, 3.5, 5.1, 6.8]
              }
            ]
          }
        },
        {
          id: generateStatId('wealth'),
          title: 'Access to Business Capital (2023)',
          description: 'Loan application approval rates for small businesses',
          type: 'bar',
          data: {
            labels: ['White-owned', 'Black-owned', 'Hispanic-owned', 'Asian-owned'],
            datasets: [
              {
                name: 'Loan Approval Rate (%)',
                data: [82.3, 66.9, 72.7, 77.4]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Small Business Administration, Small Business Credit Survey (2023)',
        'Federal Reserve Banks, Small Business Credit Survey (2023)',
        'Minority Business Development Agency, Disparities in Capital Access Report (2023)'
      ]
    }
  };
};
