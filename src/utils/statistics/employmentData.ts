
import { generateStatId } from './utils';

export const getMockEmploymentData = () => {
  return {
    'unemployment-rates': {
      title: 'Unemployment Rates',
      description: 'Analysis of unemployment rates across different demographics',
      charts: [
        {
          id: generateStatId('employment'),
          title: 'Unemployment Rates by Race (2023)',
          description: 'Percentage of labor force that is unemployed',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Unemployment Rate',
                data: [3.2, 6.8, 4.1, 2.9]
              }
            ]
          }
        },
        {
          id: generateStatId('employment'),
          title: 'Historical Unemployment Trends (2015-2023)',
          description: 'Unemployment rates over time by racial group',
          type: 'line',
          data: {
            labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023'],
            datasets: [
              {
                name: 'White',
                data: [4.6, 4.2, 3.8, 3.5, 3.3, 7.3, 5.1, 3.4, 3.2]
              },
              {
                name: 'Black',
                data: [9.5, 8.9, 7.9, 6.5, 6.1, 11.4, 9.1, 7.2, 6.8]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Bureau of Labor Statistics, Labor Force Statistics (2023)',
        'Economic Policy Institute, State of Working America (2023)'
      ]
    },
    'occupation-distribution': {
      title: 'Occupational Distribution',
      description: 'Analysis of job types and industries by race',
      charts: [
        {
          id: generateStatId('employment'),
          title: 'Occupation Distribution by Race (2023)',
          description: 'Percentage of workers in each major occupational category',
          type: 'bar',
          data: {
            labels: ['Management', 'Professional', 'Service', 'Sales', 'Office Admin', 'Construction', 'Production'],
            datasets: [
              {
                name: 'White',
                data: [18, 26, 15, 10, 12, 8, 11]
              },
              {
                name: 'Black',
                data: [10, 21, 24, 11, 14, 6, 14]
              }
            ]
          }
        },
        {
          id: generateStatId('employment'),
          title: 'Industry Representation (2023)',
          description: 'Black workers as percentage of total workforce by industry',
          type: 'pie',
          data: {
            labels: ['Healthcare', 'Retail', 'Education', 'Manufacturing', 'Transportation', 'Finance', 'Tech'],
            datasets: [
              {
                name: 'Percentage',
                data: [16, 13, 10, 9, 18, 8, 7]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Bureau of Labor Statistics, Current Population Survey (2023)',
        'U.S. Equal Employment Opportunity Commission, Job Patterns Report (2023)'
      ]
    },
    'wage-disparities': {
      title: 'Wage Disparities',
      description: 'Analysis of income inequality and wage gaps',
      charts: [
        {
          id: generateStatId('employment'),
          title: 'Median Hourly Wage by Race & Gender (2023)',
          description: 'Median hourly earnings in dollars',
          type: 'bar',
          data: {
            labels: ['White Men', 'White Women', 'Black Men', 'Black Women', 'Hispanic Men', 'Hispanic Women'],
            datasets: [
              {
                name: 'Hourly Wage ($)',
                data: [28.50, 23.40, 19.80, 17.30, 18.90, 16.10]
              }
            ]
          }
        },
        {
          id: generateStatId('employment'),
          title: 'Wage Gap Over Time (2015-2023)',
          description: 'Black workers\' wages as a percentage of white workers\' wages',
          type: 'line',
          data: {
            labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023'],
            datasets: [
              {
                name: 'Percentage',
                data: [75, 75.2, 75.5, 76, 76.3, 76.8, 77, 77.5, 78]
              }
            ]
          }
        }
      ],
      sources: [
        'Economic Policy Institute, State of Working America Data Library (2023)',
        'U.S. Bureau of Labor Statistics, Highlights of Women\'s Earnings (2023)',
        'Pew Research Center, Racial Wage Gap Analysis (2023)'
      ]
    },
    'discrimination': {
      title: 'Workplace Discrimination',
      description: 'Analysis of reported workplace discrimination incidents',
      charts: [
        {
          id: generateStatId('employment'),
          title: 'EEOC Discrimination Complaints by Type (2023)',
          description: 'Number of racial discrimination complaints filed with EEOC',
          type: 'bar',
          data: {
            labels: ['Hiring', 'Promotion', 'Termination', 'Harassment', 'Pay', 'Other'],
            datasets: [
              {
                name: 'Number of Complaints',
                data: [9450, 7320, 12540, 13680, 6790, 5430]
              }
            ]
          }
        },
        {
          id: generateStatId('employment'),
          title: 'Callback Rates from Resume Study (2023)',
          description: 'Callback rates for job applications with identical qualifications but different names',
          type: 'bar',
          data: {
            labels: ['White-sounding Names', 'Black-sounding Names'],
            datasets: [
              {
                name: 'Callback Rate (%)',
                data: [36, 24]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Equal Employment Opportunity Commission, Annual Report (2023)',
        'National Bureau of Economic Research, Resume Audit Study (2023)',
        'Harvard Business Review, Hiring Discrimination Research (2023)'
      ]
    }
  };
};
