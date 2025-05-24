
import { generateStatId } from './utils';

export const getMockHousingData = () => {
  return {
    'homeownership': {
      title: 'Homeownership Rates',
      description: 'Comprehensive homeownership statistics across all major demographic groups',
      charts: [
        {
          id: generateStatId('housing'),
          title: 'Homeownership Rates by Race/Ethnicity (2023)',
          description: 'Percentage of households that own their homes by demographic group',
          type: 'bar',
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Homeownership Rate (%)',
                data: [44.8, 73.8, 51.1, 63.2]
              }
            ]
          }
        },
        {
          id: generateStatId('housing'),
          title: 'Homeownership Rate Trends (2010-2023)',
          description: 'Historical homeownership rates by demographic group',
          type: 'line',
          data: {
            labels: ['2010', '2012', '2014', '2016', '2018', '2020', '2022', '2023'],
            datasets: [
              {
                name: 'Black',
                data: [49.1, 44.9, 42.1, 41.7, 41.1, 44.1, 43.5, 44.8]
              },
              {
                name: 'White',
                data: [74.4, 73.5, 72.9, 72.0, 73.0, 74.5, 74.1, 73.8]
              },
              {
                name: 'Hispanic',
                data: [47.5, 45.6, 45.4, 46.2, 47.4, 48.9, 50.8, 51.1]
              },
              {
                name: 'Asian',
                data: [59.3, 58.9, 57.8, 58.7, 59.8, 61.2, 62.8, 63.2]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Census Bureau, Quarterly Residential Vacancies and Homeownership (2023)',
        'National Association of Realtors, Housing Statistics (2023)'
      ]
    },
    'housing-costs': {
      title: 'Housing Costs and Affordability',
      description: 'Analysis of housing costs and affordability challenges across demographic groups',
      charts: [
        {
          id: generateStatId('housing'),
          title: 'Median Home Values by Race/Ethnicity (2023)',
          description: 'Median home values for owner-occupied housing by demographic group',
          type: 'bar',
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Median Home Value ($)',
                data: [230000, 275000, 265000, 485000]
              }
            ]
          }
        },
        {
          id: generateStatId('housing'),
          title: 'Housing Cost Burden by Demographics (2023)',
          description: 'Percentage of households spending >30% of income on housing',
          type: 'bar',
          data: {
            labels: ['Black', 'White', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Cost Burdened Households (%)',
                data: [35.2, 28.4, 32.1, 29.8]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Census Bureau, American Community Survey (2023)',
        'Department of Housing and Urban Development, Housing Affordability Index (2023)'
      ]
    },
    'residential-segregation': {
      title: 'Residential Patterns',
      description: 'Analysis of residential segregation and neighborhood demographics',
      charts: [
        {
          id: generateStatId('housing'),
          title: 'Neighborhood Diversity Index (2023)',
          description: 'Residential integration levels by metropolitan areas',
          type: 'bar',
          data: {
            labels: ['Highly Segregated', 'Moderately Segregated', 'Integrated', 'Highly Integrated'],
            datasets: [
              {
                name: 'Black Households (%)',
                data: [42, 31, 18, 9]
              },
              {
                name: 'White Households (%)',
                data: [15, 25, 35, 25]
              },
              {
                name: 'Hispanic Households (%)',
                data: [28, 32, 25, 15]
              },
              {
                name: 'Asian Households (%)',
                data: [12, 23, 38, 27]
              }
            ]
          }
        }
      ],
      sources: [
        'Brookings Institution, Residential Segregation Studies (2023)',
        'U.S. Census Bureau, Demographic and Housing Characteristics (2023)'
      ]
    }
  };
};
