
import { generateStatId } from '../utils';

export const getAchievementGapData = () => {
  return {
    title: 'Achievement Gap',
    description: 'Analysis of disparities in academic performance between racial groups',
    charts: [
      {
        id: generateStatId('education'),
        title: 'Reading Proficiency Gap by Race (2023)',
        description: 'Gap in reading proficiency between white students and students of color',
        type: 'bar',
        data: {
          labels: ['Grade 4', 'Grade 8', 'Grade 12'],
          datasets: [
            {
              name: 'White-Black Gap (percentage points)',
              data: [26, 28, 29]
            },
            {
              name: 'White-Hispanic Gap (percentage points)',
              data: [23, 22, 20]
            }
          ]
        }
      },
      {
        id: generateStatId('education'),
        title: 'Math Proficiency Gap by Race (2023)',
        description: 'Gap in mathematics proficiency between white students and students of color',
        type: 'bar',
        data: {
          labels: ['Grade 4', 'Grade 8', 'Grade 12'],
          datasets: [
            {
              name: 'White-Black Gap (percentage points)',
              data: [30, 33, 34]
            },
            {
              name: 'White-Hispanic Gap (percentage points)',
              data: [24, 25, 22]
            }
          ]
        }
      },
      {
        id: generateStatId('education'),
        title: 'Achievement Gap Trends (2015-2023)',
        description: 'Changes in White-Black reading and math achievement gaps over time',
        type: 'line',
        data: {
          labels: ['2015', '2017', '2019', '2021', '2023'],
          datasets: [
            {
              name: 'Reading Gap (Grade 8)',
              data: [30, 29, 28, 27, 28]
            },
            {
              name: 'Math Gap (Grade 8)',
              data: [36, 35, 34, 34, 33]
            }
          ]
        }
      }
    ],
    sources: [
      'National Assessment of Educational Progress (NAEP), 2023',
      'U.S. Department of Education, Office for Civil Rights, 2023',
      'Stanford Education Data Archive (SEDA), 2023'
    ]
  };
};
