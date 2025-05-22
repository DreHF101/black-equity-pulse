
import { Report, ReportCategory } from "@/types/reports";
import { ChartData } from "@/types/charts";

export const reportCategories: ReportCategory[] = [
  { id: "investment", name: "Investment Opportunities" },
  { id: "wealth", name: "Wealth Building" },
  { id: "business", name: "Business Development" },
  { id: "education", name: "Financial Education" },
  { id: "housing", name: "Housing & Real Estate" }
];

// Sample chart data for reports
const wealthGapChart: ChartData = {
  id: "wealth-gap",
  title: "Black-White Wealth Gap Trends",
  description: "Median wealth by race, 2010-2023",
  type: "line",
  data: {
    labels: ["2010", "2013", "2016", "2019", "2021", "2023"],
    datasets: [
      {
        name: "Black Households",
        data: [16000, 13700, 17600, 24100, 28000, 40300]
      },
      {
        name: "White Households",
        data: [134000, 141900, 171000, 188200, 256900, 285000]
      }
    ]
  }
};

const businessGrowthChart: ChartData = {
  id: "business-growth",
  title: "Black-Owned Business Growth",
  description: "Annual growth rate of Black-owned businesses",
  type: "bar",
  data: {
    labels: ["2018", "2019", "2020", "2021", "2022", "2023"],
    datasets: [
      {
        name: "Growth Rate (%)",
        data: [2.1, 2.8, 3.2, 4.5, 6.1, 8.0]
      }
    ]
  }
};

const investmentDistributionChart: ChartData = {
  id: "investment-distribution",
  title: "Investment Distribution by Sector",
  description: "Where Black community investments are directed",
  type: "pie",
  data: {
    labels: ["Real Estate", "Business", "Education", "Stock Market", "Bonds"],
    datasets: [
      {
        name: "Percentage",
        data: [45, 25, 15, 10, 5]
      }
    ]
  }
};

const homeownershipChart: ChartData = {
  id: "homeownership",
  title: "Homeownership Rates",
  description: "Percentage of households that own their homes by race",
  type: "line",
  data: {
    labels: ["2018", "2019", "2020", "2021", "2022", "2023"],
    datasets: [
      {
        name: "Black",
        data: [41.1, 42.1, 44.1, 44.6, 43.5, 44.8]
      },
      {
        name: "White",
        data: [73.0, 73.2, 74.5, 74.0, 74.1, 73.8]
      }
    ]
  }
};

// Sample reports data
const mockReports: Report[] = [
  {
    id: "black-wealth-2023",
    title: "Black Wealth Report 2023",
    description: "Annual analysis of wealth building and investment trends in the Black community",
    date: "May 15, 2023",
    category: "wealth",
    charts: [wealthGapChart, businessGrowthChart, investmentDistributionChart]
  },
  {
    id: "investment-opportunities-q1-2023",
    title: "Investment Opportunities Q1 2023",
    description: "Quarterly overview of high-potential investment opportunities in Black communities",
    date: "April 2, 2023",
    category: "investment",
    charts: [investmentDistributionChart, businessGrowthChart]
  },
  {
    id: "community-real-estate-trends",
    title: "Community Real Estate Investment Analysis",
    description: "Analysis of housing market and real estate investment opportunities in predominantly Black neighborhoods",
    date: "March 10, 2023",
    category: "housing",
    charts: [homeownershipChart]
  },
  {
    id: "business-development-strategies",
    title: "Black Business Development Strategies",
    description: "Strategic approaches to fostering Black entrepreneurship and business growth",
    date: "February 18, 2023",
    category: "business",
    charts: [businessGrowthChart]
  },
  {
    id: "financial-literacy-impact",
    title: "Financial Literacy Impact Study",
    description: "How financial education programs are affecting wealth building in the Black community",
    date: "January 25, 2023",
    category: "education"
  },
  {
    id: "investment-circles-study",
    title: "Community Investment Circles: A Case Study",
    description: "Analysis of community-based investment groups and their impact on local economies",
    date: "December 12, 2022",
    category: "investment"
  }
];

// Get all reports
export const getMockReportsData = (): Report[] => {
  return mockReports;
};

// Get a specific report by ID
export const getReportById = (id: string): Report | null => {
  return mockReports.find(report => report.id === id) || null;
};

// Get reports by category
export const getReportsByCategory = (category: string): Report[] => {
  if (category === "all") return mockReports;
  return mockReports.filter(report => report.category === category);
};
