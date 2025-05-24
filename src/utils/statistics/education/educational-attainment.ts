
import { generateStatId } from '../utils';

export const getEducationalAttainmentData = () => {
  return {
    title: 'Educational Attainment',
    description: 'Comprehensive analysis of educational achievement levels across all major demographic groups',
    charts: [
      {
        id: generateStatId('education'),
        title: 'Educational Attainment by Race/Ethnicity (2023)',
        description: 'Percentage of adults (25+) with different levels of education by demographic group',
        type: 'bar',
        data: {
          labels: ['Less than High School', 'High School', 'Some College', 'Bachelor\'s', 'Graduate Degree'],
          datasets: [
            {
              name: 'Black',
              data: [12.8, 31.2, 33.1, 15.8, 7.1]
            },
            {
              name: 'White',
              data: [7.3, 27.8, 29.4, 23.1, 12.4]
            },
            {
              name: 'Hispanic',
              data: [24.9, 28.7, 27.1, 13.2, 6.1]
            },
            {
              name: 'Asian',
              data: [9.2, 16.8, 18.9, 31.2, 23.9]
            }
          ]
        }
      },
      {
        id: generateStatId('education'),
        title: 'Bachelor\'s Degree Attainment Trends (2010-2023)',
        description: 'Percentage of adults with bachelor\'s degrees over time by demographic group',
        type: 'line',
        data: {
          labels: ['2010', '2012', '2014', '2016', '2018', '2020', '2022', '2023'],
          datasets: [
            {
              name: 'Black',
              data: [12.1, 12.8, 13.5, 14.2, 14.8, 15.2, 15.5, 15.8]
            },
            {
              name: 'White',
              data: [20.8, 21.3, 21.8, 22.2, 22.6, 22.9, 23.0, 23.1]
            },
            {
              name: 'Hispanic',
              data: [8.9, 9.6, 10.3, 11.1, 11.8, 12.4, 12.8, 13.2]
            },
            {
              name: 'Asian',
              data: [27.8, 28.5, 29.1, 29.8, 30.4, 30.8, 31.0, 31.2]
            }
          ]
        }
      },
      {
        id: generateStatId('education'),
        title: 'Graduate Degree Attainment by Demographics (2023)',
        description: 'Percentage of adults with advanced degrees by demographic group',
        type: 'bar',
        data: {
          labels: ['Black', 'White', 'Hispanic', 'Asian'],
          datasets: [
            {
              name: 'Master\'s Degree (%)',
              data: [5.8, 9.7, 4.8, 16.2]
            },
            {
              name: 'Doctoral Degree (%)',
              data: [1.3, 2.7, 1.3, 7.7]
            }
          ]
        }
      }
    ],
    sources: [
      'U.S. Census Bureau, Educational Attainment in the United States (2023)',
      'Bureau of Labor Statistics, Educational Attainment and Employment (2023)',
      'National Science Foundation, Science and Engineering Indicators (2023)'
    ]
  };
};
