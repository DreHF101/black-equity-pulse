
import { Report } from "@/types/reports";

// Mock data for reports
export const getMockReportsData = (): Report[] => [
  {
    id: "wealth-gap-2024",
    title: "Black-White Wealth Gap Analysis 2024",
    description: "Comprehensive analysis of the current wealth gap between Black and White households, including trends and projections through 2040.",
    date: "March 15, 2024",
    category: "investment",
    content: "This report provides an in-depth analysis of the persistent wealth gap between Black and White households in America...",
    charts: [
      {
        id: "wealth-gap-trends",
        title: "Wealth Gap Trends Over Time",
        description: "Historical and projected wealth gap between Black and White households",
        type: "line",
        data: {
          labels: ["2000", "2005", "2010", "2015", "2020", "2025", "2030", "2035", "2040"],
          datasets: [
            {
              name: "Current Trend",
              data: [7.8, 8.2, 10.1, 11.3, 12.1, 13.5, 14.8, 15.9, 16.7]
            },
            {
              name: "With Intervention",
              data: [7.8, 8.2, 10.1, 11.3, 10.8, 8.9, 6.2, 3.8, 1.5]
            }
          ]
        }
      },
      {
        id: "investment-allocation",
        title: "Investment Allocation by Community",
        description: "Current investment distribution across Black communities",
        type: "pie",
        data: {
          labels: ["Real Estate", "Small Business", "Education", "Stocks", "Bonds", "Other"],
          datasets: [
            {
              name: "Percentage",
              data: [32, 28, 18, 12, 7, 3]
            }
          ]
        }
      }
    ],
    recommendations: [
      "Increase community investment fund participation by 40%",
      "Establish 500 new Black-owned businesses by 2025",
      "Launch financial literacy programs in 100 communities",
      "Create targeted homeownership assistance programs"
    ]
  },
  {
    id: "community-investment-q1-2024",
    title: "Community Investment Report Q1 2024",
    description: "Quarterly analysis of investment flows and impact within Black communities, highlighting successful initiatives and growth opportunities.",
    date: "April 1, 2024",
    category: "community",
    content: "The first quarter of 2024 has shown promising trends in community investment...",
    charts: [
      {
        id: "quarterly-growth",
        title: "Quarterly Investment Growth",
        description: "Investment growth across different sectors in Q1 2024",
        type: "bar",
        data: {
          labels: ["Tech Startups", "Real Estate", "Small Business", "Education", "Healthcare"],
          datasets: [
            {
              name: "Q1 2024 Growth (%)",
              data: [15, 12, 8, 18, 10]
            }
          ]
        }
      }
    ]
  },
  {
    id: "education-funding-impact-2024",
    title: "Education Funding Impact Study 2024",
    description: "Assessment of educational funding programs and their impact on Black student achievement and community development.",
    date: "February 20, 2024",
    category: "education",
    content: "This comprehensive study examines the impact of targeted education funding...",
    charts: [
      {
        id: "graduation-rates",
        title: "Graduation Rate Improvements",
        description: "High school graduation rates in communities with increased funding",
        type: "line",
        data: {
          labels: ["2019", "2020", "2021", "2022", "2023"],
          datasets: [
            {
              name: "Funded Schools",
              data: [72, 76, 80, 84, 87]
            },
            {
              name: "National Average",
              data: [85, 85, 86, 87, 87]
            }
          ]
        }
      }
    ]
  }
];

export const getReportById = (id: string): Report | null => {
  const reports = getMockReportsData();
  return reports.find(report => report.id === id) || null;
};
