
import { generateStatId } from '../utils';

export const getCollegeDebtData = () => {
  return {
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
  };
};
