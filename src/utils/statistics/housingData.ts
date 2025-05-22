
import { generateStatId } from './utils';

export const getMockHousingData = () => {
  return {
    'homeownership': {
      title: 'Homeownership Rates',
      description: 'Analysis of homeownership rates across different demographics',
      charts: [
        {
          id: generateStatId('housing'),
          title: 'Homeownership Rates by Race (2023)',
          description: 'Percentage of households that own their home',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Homeownership Rate',
                data: [74.5, 45.3, 49.1, 60.7]
              }
            ]
          }
        },
        {
          id: generateStatId('housing'),
          title: 'Homeownership Trends (2015-2023)',
          description: 'Homeownership rates over time by racial group',
          type: 'line',
          data: {
            labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023'],
            datasets: [
              {
                name: 'White',
                data: [72.1, 72.3, 72.5, 73.0, 73.7, 74.0, 74.2, 74.4, 74.5]
              },
              {
                name: 'Black',
                data: [43.0, 42.7, 42.9, 43.6, 44.0, 44.5, 44.7, 45.1, 45.3]
              }
            ]
          }
        }
      ],
      sources: [
        'U.S. Census Bureau, Housing Vacancies and Homeownership Survey (2023)',
        'Urban Institute, Housing Finance Policy Center (2023)'
      ]
    },
    'housing-costs': {
      title: 'Housing Costs and Affordability',
      description: 'Analysis of housing cost burden across different demographics',
      charts: [
        {
          id: generateStatId('housing'),
          title: 'Housing Cost Burden by Race (2023)',
          description: 'Percentage of households spending >30% of income on housing',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Cost-Burdened (%)',
                data: [25.3, 43.6, 40.2, 32.8]
              },
              {
                name: 'Severely Cost-Burdened (>50% of income) (%)',
                data: [11.2, 24.7, 21.3, 15.6]
              }
            ]
          }
        },
        {
          id: generateStatId('housing'),
          title: 'Median Home Value by Neighborhood Composition (2023)',
          description: 'Median home values based on neighborhood racial demographics',
          type: 'bar',
          data: {
            labels: ['Majority White', 'Majority Black', 'Majority Hispanic', 'Mixed'],
            datasets: [
              {
                name: 'Median Home Value ($)',
                data: [356000, 239000, 258000, 312000]
              }
            ]
          }
        }
      ],
      sources: [
        'Joint Center for Housing Studies of Harvard University, State of the Nation\'s Housing (2023)',
        'U.S. Department of Housing and Urban Development, Comprehensive Housing Affordability Strategy data (2023)'
      ]
    },
    'mortgage-lending': {
      title: 'Mortgage Lending Disparities',
      description: 'Analysis of mortgage application outcomes and lending practices',
      charts: [
        {
          id: generateStatId('housing'),
          title: 'Mortgage Application Denial Rates (2023)',
          description: 'Percentage of mortgage applications denied by race',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Denial Rate (%)',
                data: [7.2, 18.9, 13.6, 9.1]
              }
            ]
          }
        },
        {
          id: generateStatId('housing'),
          title: 'Mortgage Interest Rates by Race (2023)',
          description: 'Average mortgage interest rates for 30-year fixed loans',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Average Interest Rate (%)',
                data: [6.1, 6.7, 6.5, 6.2]
              }
            ]
          }
        }
      ],
      sources: [
        'Consumer Financial Protection Bureau, Home Mortgage Disclosure Act Data (2023)',
        'Federal Reserve Bank, Mortgage Market Trends Report (2023)',
        'National Fair Housing Alliance, Fair Housing Trends Report (2023)'
      ]
    },
    'residential-segregation': {
      title: 'Residential Segregation',
      description: 'Analysis of neighborhood racial composition and segregation patterns',
      charts: [
        {
          id: generateStatId('housing'),
          title: 'Residential Segregation Index (2023)',
          description: 'Dissimilarity index measuring segregation in major metropolitan areas',
          type: 'bar',
          data: {
            labels: ['New York', 'Chicago', 'Los Angeles', 'Detroit', 'Houston', 'Atlanta', 'Washington DC', 'Philadelphia'],
            datasets: [
              {
                name: 'Black-White Dissimilarity Index',
                data: [65.3, 72.1, 59.7, 74.8, 56.4, 58.2, 62.7, 67.9]
              }
            ]
          }
        },
        {
          id: generateStatId('housing'),
          title: 'Neighborhood Opportunity by Race (2023)',
          description: 'Access to high-opportunity neighborhoods by race',
          type: 'pie',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian', 'Other'],
            datasets: [
              {
                name: 'Percentage living in high-opportunity areas',
                data: [57, 23, 27, 43, 31]
              }
            ]
          }
        }
      ],
      sources: [
        'Brookings Institution, Metro Segregation Analysis (2023)',
        'Opportunity Insights, Neighborhood Opportunity Research (2023)',
        'American Communities Project, Residential Patterns Study (2023)'
      ]
    }
  };
};
