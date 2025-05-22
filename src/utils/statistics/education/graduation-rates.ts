
import { generateStatId } from '../utils';

export const getGraduationRatesData = () => {
  return {
    title: 'Graduation Rates',
    description: 'Comparative analysis of high school and college graduation rates across different demographics',
    charts: [
      {
        id: generateStatId('education'),
        title: 'High School Graduation Rates by Race (2023)',
        description: 'Percentage of students who graduate from high school within 4 years',
        type: 'bar',
        data: {
          labels: ['White', 'Black', 'Hispanic', 'Asian', 'Native American'],
          datasets: [
            {
              name: 'Graduation Rate',
              data: [89, 79, 82, 93, 74]
            }
          ]
        }
      },
      {
        id: generateStatId('education'),
        title: 'College Graduation Rates by Race (2023)',
        description: 'Percentage of students who complete their bachelor\'s degree within 6 years',
        type: 'bar',
        data: {
          labels: ['White', 'Black', 'Hispanic', 'Asian', 'Native American'],
          datasets: [
            {
              name: 'Graduation Rate',
              data: [71, 45, 57, 78, 41]
            }
          ]
        }
      },
      {
        id: generateStatId('education'),
        title: 'Graduation Rate Trends (2015-2023)',
        description: 'Black student graduation rates over time compared to national average',
        type: 'line',
        data: {
          labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023'],
          datasets: [
            {
              name: 'Black Students',
              data: [71, 72, 73, 74, 75, 76, 77, 78, 79]
            },
            {
              name: 'National Average',
              data: [83, 84, 84, 85, 86, 86, 87, 87, 88]
            }
          ]
        }
      }
    ],
    sources: [
      'U.S. Department of Education, National Center for Education Statistics (2023)',
      'American Council on Education, Status Report on Minority Educational Achievement (2023)'
    ]
  };
};
