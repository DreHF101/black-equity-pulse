
import { generateStatId } from './utils';

export const getMockWealthData = () => {
  return {
    'net-worth': {
      id: generateStatId('wealth'),
      title: 'Net Worth Analysis Across Demographics',
      description: 'Comprehensive analysis of median household net worth across all major demographic groups',
      type: 'bar',
      data: {
        labels: ['Black', 'White', 'Hispanic', 'Asian'],
        datasets: [
          {
            name: 'Median Net Worth ($)',
            data: [40300, 285000, 61600, 536200]
          }
        ]
      }
    },
    'financial-assets': {
      id: generateStatId('wealth'),
      title: 'Financial Assets Distribution',
      description: 'Average financial asset holdings by demographic group',
      type: 'bar',
      data: {
        labels: ['Retirement Accounts', 'Stocks/Bonds', 'Bank Accounts', 'Other Financial Assets'],
        datasets: [
          {
            name: 'Black ($)',
            data: [28400, 12800, 8900, 6200]
          },
          {
            name: 'White ($)',
            data: [134500, 89200, 23400, 31800]
          },
          {
            name: 'Hispanic ($)',
            data: [35600, 18400, 11200, 8900]
          },
          {
            name: 'Asian ($)',
            data: [201800, 145600, 31200, 52400]
          }
        ]
      }
    },
    'debt-burden': {
      id: generateStatId('wealth'),
      title: 'Household Debt Analysis',
      description: 'Average household debt levels across demographic groups',
      type: 'bar',
      data: {
        labels: ['Total Debt', 'Mortgage Debt', 'Credit Card Debt', 'Student Loan Debt'],
        datasets: [
          {
            name: 'Black ($)',
            data: [89400, 62800, 8900, 32100]
          },
          {
            name: 'White ($)',
            data: [142300, 112400, 6200, 28900]
          },
          {
            name: 'Hispanic ($)',
            data: [95600, 71200, 7800, 26400]
          },
          {
            name: 'Asian ($)',
            data: [159800, 134200, 5400, 31200]
          }
        ]
      }
    },
    'business-ownership': {
      id: generateStatId('wealth'),
      title: 'Business Ownership Rates',
      description: 'Business ownership and entrepreneurship rates by demographic group',
      type: 'bar',
      data: {
        labels: ['Black', 'White', 'Hispanic', 'Asian'],
        datasets: [
          {
            name: 'Business Ownership Rate (%)',
            data: [7.1, 11.9, 10.4, 14.8]
          },
          {
            name: 'Average Business Value ($)',
            data: [85600, 189400, 124800, 234500]
          }
        ]
      }
    }
  };
};
