
import { generateStatId } from './utils';

export const getMockHealthData = () => {
  return {
    'overview': {
      title: 'Health Overview',
      description: 'Comprehensive overview of health disparities across racial demographics',
      charts: [
        {
          id: generateStatId('health'),
          title: 'Life Expectancy by Race (2023)',
          description: 'Life expectancy at birth in years',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian', 'Native American'],
            datasets: [
              {
                name: 'Life Expectancy (years)',
                data: [78.8, 74.2, 81.9, 85.7, 74.3]
              }
            ]
          }
        },
        {
          id: generateStatId('health'),
          title: 'Access to Healthcare by Race (2023)',
          description: 'Percentage with regular access to healthcare',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian', 'Native American'],
            datasets: [
              {
                name: 'Regular Healthcare Access (%)',
                data: [86.4, 77.8, 69.3, 89.7, 71.2]
              }
            ]
          }
        }
      ],
      sources: [
        'CDC, National Center for Health Statistics (2023)',
        'U.S. Department of Health and Human Services (2023)',
        'American Public Health Association (2023)'
      ]
    },
    'health-insurance': {
      title: 'Health Insurance Coverage',
      description: 'Analysis of health insurance coverage across different demographics',
      charts: [
        {
          id: generateStatId('health'),
          title: 'Uninsured Rates by Race (2023)',
          description: 'Percentage of population without health insurance',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian', 'Native American'],
            datasets: [
              {
                name: 'Uninsured Rate (%)',
                data: [7.5, 11.3, 19.4, 6.8, 22.5]
              }
            ]
          }
        },
        {
          id: generateStatId('health'),
          title: 'Insurance Coverage Type (2023)',
          description: 'Distribution of insurance types across racial groups',
          type: 'pie',
          data: {
            labels: ['Employer', 'Direct-purchase', 'Medicaid', 'Medicare', 'Military', 'Uninsured'],
            datasets: [
              {
                name: 'Distribution (%)',
                data: [58.7, 10.8, 12.2, 8.3, 2.5, 7.5]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Census Bureau, Health Insurance Coverage in the United States (2023)',
        'Kaiser Family Foundation, Key Facts about the Uninsured Population (2023)',
        'CDC, National Health Interview Survey (2023)'
      ]
    },
    'life-expectancy': {
      title: 'Life Expectancy',
      description: 'Analysis of life expectancy trends across different demographics',
      charts: [
        {
          id: generateStatId('health'),
          title: 'Life Expectancy Trends by Race (2010-2023)',
          description: 'Life expectancy over time in years',
          type: 'line',
          data: {
            labels: ['2010', '2013', '2016', '2019', '2023'],
            datasets: [
              {
                name: 'White',
                data: [78.9, 79.1, 78.8, 78.8, 78.8]
              },
              {
                name: 'Black',
                data: [74.7, 75.1, 74.8, 74.7, 74.2]
              },
              {
                name: 'Hispanic',
                data: [81.8, 81.9, 81.8, 81.9, 81.9]
              }
            ]
          }
        },
        {
          id: generateStatId('health'),
          title: 'Leading Causes of Death by Race (2023)',
          description: 'Top causes of mortality by percentage',
          type: 'bar',
          data: {
            labels: ['Heart Disease', 'Cancer', 'COVID-19', 'Stroke', 'Diabetes'],
            datasets: [
              {
                name: 'White (%)',
                data: [23.5, 21.2, 8.3, 5.1, 2.9]
              },
              {
                name: 'Black (%)',
                data: [24.1, 19.8, 10.5, 6.2, 4.6]
              }
            ]
          }
        }
      ],
      sources: [
        'CDC, National Vital Statistics System (2023)',
        'National Institutes of Health (2023)',
        'JAMA Network Open Research (2023)'
      ]
    },
    'maternal-health': {
      title: 'Maternal Health',
      description: 'Analysis of maternal health outcomes across different demographics',
      charts: [
        {
          id: generateStatId('health'),
          title: 'Maternal Mortality by Race (2023)',
          description: 'Maternal deaths per 100,000 live births',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian', 'Native American'],
            datasets: [
              {
                name: 'Mortality Rate',
                data: [14.9, 41.4, 11.6, 13.5, 28.3]
              }
            ]
          }
        },
        {
          id: generateStatId('health'),
          title: 'Prenatal Care Access by Race (2023)',
          description: 'Percentage receiving first-trimester prenatal care',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian', 'Native American'],
            datasets: [
              {
                name: 'First Trimester Care (%)',
                data: [82.3, 67.1, 72.2, 81.8, 63.9]
              }
            ]
          }
        }
      ],
      sources: [
        'CDC, Pregnancy Mortality Surveillance System (2023)',
        'American College of Obstetricians and Gynecologists (2023)',
        'National Center for Health Statistics (2023)'
      ]
    },
    'chronic-diseases': {
      title: 'Chronic Disease Prevalence',
      description: 'Analysis of chronic disease rates across different demographics',
      charts: [
        {
          id: generateStatId('health'),
          title: 'Diabetes Prevalence by Race (2023)',
          description: 'Percentage of adults diagnosed with diabetes',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian', 'Native American'],
            datasets: [
              {
                name: 'Diabetes Rate (%)',
                data: [8.3, 13.2, 11.9, 9.2, 15.1]
              }
            ]
          }
        },
        {
          id: generateStatId('health'),
          title: 'Hypertension Rates by Race (2023)',
          description: 'Percentage of adults with hypertension',
          type: 'line',
          data: {
            labels: ['2010', '2013', '2016', '2019', '2023'],
            datasets: [
              {
                name: 'White',
                data: [30.2, 31.5, 32.9, 33.7, 34.2]
              },
              {
                name: 'Black',
                data: [41.3, 43.7, 44.9, 46.1, 48.5]
              },
              {
                name: 'Hispanic',
                data: [27.8, 28.1, 29.0, 30.2, 31.6]
              }
            ]
          }
        }
      ],
      sources: [
        'CDC, National Diabetes Statistics Report (2023)',
        'American Heart Association, Heart Disease and Stroke Statistics (2023)',
        'National Institutes of Health, Minority Health Report (2023)'
      ]
    },
    'healthcare-access': {
      title: 'Healthcare Access and Quality',
      description: 'Analysis of healthcare access disparities',
      charts: [
        {
          id: generateStatId('health'),
          title: 'No Regular Healthcare Provider by Race (2023)',
          description: 'Percentage of adults without a regular healthcare provider',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian', 'Native American'],
            datasets: [
              {
                name: 'No Regular Provider (%)',
                data: [16.4, 23.5, 32.8, 21.7, 25.3]
              }
            ]
          }
        },
        {
          id: generateStatId('health'),
          title: 'Delayed Care Due to Cost by Race (2023)',
          description: 'Percentage who delayed seeking medical care due to cost',
          type: 'pie',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian', 'Native American'],
            datasets: [
              {
                name: 'Delayed Care (%)',
                data: [11.2, 17.3, 20.8, 9.6, 15.5]
              }
            ]
          }
        }
      ],
      sources: [
        'CDC, National Health Interview Survey (2023)',
        'Agency for Healthcare Research and Quality, National Healthcare Quality and Disparities Report (2023)',
        'Commonwealth Fund, Healthcare Access Survey (2023)'
      ]
    }
  };
};
