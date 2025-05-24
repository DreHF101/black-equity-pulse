
import { generateStatId } from '../utils';

export const getGraduationRatesData = () => {
  return {
    title: 'Graduation Rates',
    description: 'Comparative analysis of high school and college graduation rates across all major demographic groups',
    charts: [
      {
        id: generateStatId('education'),
        title: 'High School Graduation Rates by Race/Ethnicity (2023)',
        description: 'Percentage of students who graduate from high school within 4 years by demographic group',
        type: 'bar',
        data: {
          labels: ['Black', 'White', 'Hispanic', 'Asian'],
          datasets: [
            {
              name: 'Graduation Rate (%)',
              data: [79, 89, 82, 93]
            }
          ]
        }
      },
      {
        id: generateStatId('education'),
        title: 'College Graduation Rates by Race/Ethnicity (2023)',
        description: 'Percentage of students who complete their bachelor\'s degree within 6 years by demographic group',
        type: 'bar',
        data: {
          labels: ['Black', 'White', 'Hispanic', 'Asian'],
          datasets: [
            {
              name: 'Graduation Rate (%)',
              data: [45, 71, 57, 78]
            }
          ]
        }
      },
      {
        id: generateStatId('education'),
        title: 'High School Graduation Rate Trends (2015-2023)',
        description: 'Graduation rate trends over time for all major demographic groups',
        type: 'line',
        data: {
          labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023'],
          datasets: [
            {
              name: 'Black Students',
              data: [71, 72, 73, 74, 75, 76, 77, 78, 79]
            },
            {
              name: 'White Students',
              data: [83, 84, 84, 85, 86, 86, 87, 88, 89]
            },
            {
              name: 'Hispanic Students',
              data: [76, 77, 78, 79, 80, 80, 81, 81, 82]
            },
            {
              name: 'Asian Students',
              data: [89, 90, 90, 91, 91, 92, 92, 93, 93]
            }
          ]
        }
      },
      {
        id: generateStatId('education'),
        title: 'College Enrollment Rates by Demographics (2023)',
        description: 'Percentage of high school graduates enrolling in college by demographic group',
        type: 'bar',
        data: {
          labels: ['Black', 'White', 'Hispanic', 'Asian'],
          datasets: [
            {
              name: 'College Enrollment Rate (%)',
              data: [58, 69, 63, 84]
            }
          ]
        }
      }
    ],
    sources: [
      'U.S. Department of Education, National Center for Education Statistics (2023)',
      'American Council on Education, Status Report on Minority Educational Achievement (2023)',
      'Pew Research Center Educational Attainment Studies (2023)'
    ]
  };
};
