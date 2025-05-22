import { generateStatId } from './utils';

export const getMockEducationData = () => {
  return {
    'graduation-rates': {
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
    },
    'educational-attainment': {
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
    },
    'school-funding': {
      title: 'School Funding',
      description: 'Analysis of school funding disparities across districts',
      charts: [
        {
          id: generateStatId('education'),
          title: 'School Funding by District Demographics (2023)',
          description: 'Average per-pupil spending based on district racial composition',
          type: 'bar',
          data: {
            labels: ['Majority White', 'Majority Black', 'Majority Hispanic', 'Mixed'],
            datasets: [
              {
                name: 'Average Annual Per-Pupil Funding ($)',
                data: [14250, 11340, 10980, 12650]
              }
            ]
          }
        },
        {
          id: generateStatId('education'),
          title: 'Funding Gap Trends (2015-2023)',
          description: 'Evolution of the funding gap between majority-white and majority-black school districts',
          type: 'line',
          data: {
            labels: ['2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023'],
            datasets: [
              {
                name: 'Funding Gap ($)',
                data: [3450, 3320, 3280, 3200, 3150, 3050, 2980, 2950, 2910]
              }
            ]
          }
        }
      ],
      sources: [
        'Education Trust, Funding Gaps Report (2023)',
        'Urban Institute, School Funding Analysis (2023)',
        'Federal Education Budget Project (2023)'
      ]
    },
    'college-debt': {
      title: 'Student Loan Debt',
      description: 'Analysis of student loan debt burden across racial groups',
      charts: [
        {
          id: generateStatId('education'),
          title: 'Average Student Loan Debt by Race (2023)',
          description: 'Average debt at graduation for bachelor\'s degree recipients',
          type: 'bar',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian'],
            datasets: [
              {
                name: 'Average Debt ($)',
                data: [28000, 37500, 27400, 25200]
              }
            ]
          }
        },
        {
          id: generateStatId('education'),
          title: 'Student Loan Default Rates (2023)',
          description: 'Percentage of borrowers who default on student loans within 5 years',
          type: 'pie',
          data: {
            labels: ['White', 'Black', 'Hispanic', 'Asian', 'Other'],
            datasets: [
              {
                name: 'Default Rate (%)',
                data: [5.1, 17.7, 9.2, 3.4, 7.5]
              }
            ]
          }
        }
      ],
      sources: [
        'Federal Reserve Bank, Student Loan Data (2023)',
        'Center for American Progress, Borrowers of Color Report (2023)',
        'U.S. Department of Education, Federal Student Aid Office (2023)'
      ]
    },
    'achievement-gap': {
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
    }
  };
};
