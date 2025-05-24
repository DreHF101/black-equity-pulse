
import { generateStatId } from './utils';

export const getMockHealthData = () => {
  return {
    'overview': {
      title: 'Health Overview',
      description: 'Comprehensive health statistics across all major demographic groups',
      charts: [
        {
          id: generateStatId('health'),
          title: 'Life Expectancy by Race/Ethnicity (2023)',
          description: 'Average life expectancy at birth by demographic group',
          type: 'bar',
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Life Expectancy (Years)',
                data: [74.8, 78.8, 81.8, 85.6]
              }
            ]
          }
        },
        {
          id: generateStatId('health'),
          title: 'Health Insurance Coverage Rates (2023)',
          description: 'Percentage of population with health insurance by demographic group',
          type: 'bar',
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Insured Population (%)',
                data: [89.2, 93.8, 81.7, 93.1]
              }
            ]
          }
        }
      ],
      sources: [
        'Centers for Disease Control and Prevention, Health Statistics (2023)',
        'U.S. Census Bureau, Health Insurance Coverage (2023)'
      ]
    },
    'life-expectancy': {
      title: 'Life Expectancy Analysis',
      description: 'Detailed analysis of life expectancy trends and disparities',
      charts: [
        {
          id: generateStatId('health'),
          title: 'Life Expectancy Trends (2010-2023)',
          description: 'Historical life expectancy trends by demographic group',
          type: 'line',
          data: {
            labels: ['2010', '2012', '2014', '2016', '2018', '2020', '2022', '2023'],
            datasets: [
              {
                name: 'Black',
                data: [74.7, 75.1, 75.6, 75.3, 75.0, 71.8, 73.8, 74.8]
              },
              {
                name: 'White',
                data: [78.9, 79.1, 79.0, 78.9, 78.7, 77.4, 78.2, 78.8]
              },
              {
                name: 'Hispanic',
                data: [81.2, 81.6, 81.8, 81.9, 81.8, 79.1, 80.8, 81.8]
              },
              {
                name: 'Asian',
                data: [86.3, 86.5, 86.8, 86.7, 86.2, 83.6, 84.9, 85.6]
              }
            ]
          }
        },
        {
          id: generateStatId('health'),
          title: 'Infant Mortality Rates (2023)',
          description: 'Deaths per 1,000 live births by demographic group',
          type: 'bar',
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Infant Mortality Rate',
                data: [10.8, 4.6, 5.0, 3.8]
              }
            ]
          }
        }
      ],
      sources: [
        'National Center for Health Statistics, Vital Statistics (2023)',
        'CDC Wonder Database, Mortality Data (2023)'
      ]
    },
    'chronic-diseases': {
      title: 'Chronic Disease Prevalence',
      description: 'Prevalence of major chronic diseases across demographic groups',
      charts: [
        {
          id: generateStatId('health'),
          title: 'Diabetes Prevalence by Demographics (2023)',
          description: 'Percentage of adults diagnosed with diabetes',
          type: 'bar',
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Diabetes Prevalence (%)',
                data: [12.7, 7.4, 12.1, 9.5]
              }
            ]
          }
        },
        {
          id: generateStatId('health'),
          title: 'Hypertension Rates by Demographics (2023)',
          description: 'Percentage of adults with high blood pressure',
          type: 'bar',
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Hypertension Rate (%)',
                data: [58.0, 43.0, 43.7, 39.2]
              }
            ]
          }
        },
        {
          id: generateStatId('health'),
          title: 'Heart Disease Mortality Rates (2023)',
          description: 'Age-adjusted death rates per 100,000 population',
          type: 'bar',
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Heart Disease Mortality Rate',
                data: [208.4, 168.9, 117.5, 85.6]
              }
            ]
          }
        }
      ],
      sources: [
        'CDC, Behavioral Risk Factor Surveillance System (2023)',
        'American Heart Association, Heart Disease Statistics (2023)'
      ]
    },
    'maternal-health': {
      title: 'Maternal Health Outcomes',
      description: 'Maternal and reproductive health statistics by demographic group',
      charts: [
        {
          id: generateStatId('health'),
          title: 'Maternal Mortality Rates (2023)',
          description: 'Pregnancy-related deaths per 100,000 live births',
          type: 'bar',
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Maternal Mortality Rate',
                data: [69.9, 26.9, 28.0, 18.2]
              }
            ]
          }
        },
        {
          id: generateStatId('health'),
          title: 'Prenatal Care Access (2023)',
          description: 'Percentage receiving prenatal care in first trimester',
          type: 'bar',
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Early Prenatal Care (%)',
                data: [69.9, 83.1, 72.6, 84.0]
              }
            ]
          }
        }
      ],
      sources: [
        'CDC, Pregnancy Mortality Surveillance System (2023)',
        'National Center for Health Statistics, Natality Data (2023)'
      ]
    },
    'health-insurance': {
      title: 'Health Insurance Coverage',
      description: 'Health insurance coverage patterns and access across groups',
      charts: [
        {
          id: generateStatId('health'),
          title: 'Health Insurance Coverage by Type (2023)',
          description: 'Percentage of population by insurance type and demographic group',
          type: 'bar',
          data: {
            labels: ['Private Insurance', 'Medicaid', 'Medicare', 'Uninsured'],
            datasets: [
              {
                name: 'Black (%)',
                data: [55.4, 30.8, 14.2, 10.8]
              },
              {
                name: 'White (%)',
                data: [73.8, 16.2, 18.1, 6.2]
              },
              {
                name: 'Hispanic (%)',
                data: [49.1, 30.1, 8.7, 18.3]
              },
              {
                name: 'Asian (%)',
                data: [71.2, 15.8, 10.1, 6.9]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Census Bureau, Current Population Survey (2023)',
        'Kaiser Family Foundation, Health Insurance Coverage (2023)'
      ]
    },
    'healthcare-access': {
      title: 'Healthcare Access and Quality',
      description: 'Healthcare access barriers and quality metrics by demographic group',
      charts: [
        {
          id: generateStatId('health'),
          title: 'Healthcare Access Barriers (2023)',
          description: 'Percentage reporting difficulty accessing healthcare',
          type: 'bar',
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Access Barriers (%)',
                data: [23.4, 14.2, 28.9, 12.8]
              }
            ]
          }
        },
        {
          id: generateStatId('health'),
          title: 'Primary Care Physician Access (2023)',
          description: 'Percentage with a usual source of healthcare',
          type: 'bar',
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Has Primary Care Physician (%)',
                data: [75.6, 86.2, 68.4, 81.9]
              }
            ]
          }
        }
      ],
      sources: [
        'Agency for Healthcare Research and Quality, Medical Expenditure Panel Survey (2023)',
        'Commonwealth Fund, Health Care Access Survey (2023)'
      ]
    }
  };
};
