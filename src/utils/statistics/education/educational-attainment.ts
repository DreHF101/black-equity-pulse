
import { generateStatId } from '../utils';

export const getEducationalAttainmentData = () => {
  return {
    title: 'Educational Attainment',
    description: 'Analysis of educational attainment levels across racial groups',
    charts: [
      {
        id: generateStatId('education'),
        title: 'Educational Attainment by Race (2023)',
        description: 'Highest level of education achieved by adults age 25 and older',
        type: 'bar',
        data: {
          labels: ['Less than High School', 'High School', 'Some College', 'Associate Degree', 'Bachelor\'s Degree', 'Advanced Degree'],
          datasets: [
            {
              name: 'White',
              data: [7, 28, 20, 10, 23, 12]
            },
            {
              name: 'Black',
              data: [11, 31, 24, 11, 17, 6]
            }
          ]
        }
      },
      {
        id: generateStatId('education'),
        title: 'Advanced Degree Holders by Race (2023)',
        description: 'Percentage of adults with master\'s, professional, or doctoral degrees',
        type: 'pie',
        data: {
          labels: ['White', 'Black', 'Hispanic', 'Asian', 'Other'],
          datasets: [
            {
              name: 'Percentage',
              data: [66, 9, 9, 13, 3]
            }
          ]
        }
      }
    ],
    sources: [
      'U.S. Census Bureau, Educational Attainment in the United States (2023)',
      'Pew Research Center, Race and Ethnicity in Higher Education (2023)'
    ]
  };
};
