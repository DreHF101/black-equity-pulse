
import { generateStatId } from './utils';

export const getMockHealthData = () => {
  return {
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
          title: 'Insurance Coverage Type by Race (2023)',
          description: 'Distribution of insurance types across racial groups',
          type: 'bar',
          data: {
            labels: ['Employer', 'Direct-purchase', 'Medicaid', 'Medicare', 'Military', 'Uninsured'],
            datasets: [
              {
                name: 'White (%)',
                data: [58.7, 10.8, 12.2, 8.3, 2.5, 7.5]
              },
              {
                name: 'Black (%)',
                data: [47.2, 5.9, 26.3, 6.8, 2.5, 11.3]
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
    'health-outcomes': {
      title: 'Health Outcomes',
      description: 'Analysis of various health outcomes across different demographics',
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
          title: 'Infant Mortality by Race (2023)',
          description: 'Infant deaths per 1,000 live births',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian', 'Native American'],
            datasets: [
              {
                name: 'Mortality Rate',
                data: [4.7, 11.2, 5.0, 3.9, 8.3]
              }
            ]
          }
        }
      ],
      sources: [
        'CDC, National Center for Health Statistics (2023)',
        'U.S. Department of Health and Human Services, Office of Minority Health (2023)',
        'American Public Health Association, Health Disparities Report (2023)'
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
          title: 'Hypertension by Race and Gender (2023)',
          description: 'Percentage of adults with hypertension',
          type: 'bar',
          data: {
            labels: ['White Men', 'Black Men', 'White Women', 'Black Women'],
            datasets: [
              {
                name: 'Hypertension Rate (%)',
                data: [34.2, 48.5, 32.5, 45.6]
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
          title: 'No Usual Source of Care by Race (2023)',
          description: 'Percentage of adults without a regular healthcare provider',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'No Regular Provider (%)',
                data: [16.4, 23.5, 32.8, 21.7]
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
            labels: ['White', 'Black', 'Hispanic', 'Asian', 'Other'],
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
