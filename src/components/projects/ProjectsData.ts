
export interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  status: string;
  goal: number;
  raised: number;
  backers: number;
  daysLeft: number;
  createdAt: string;
  minInvestment: string;
  projectedReturn: string;
  teamSize: number;
  duration: string;
  impact: string;
  riskLevel: "Low" | "Medium" | "High";
  investmentType: string;
}

export const projectsData: Project[] = [
  {
    id: 1,
    title: "Black-Owned Tech Accelerator",
    description: "Investment opportunity in a tech accelerator focused on Black entrepreneurs in emerging markets.",
    category: "Tech",
    status: "active",
    goal: 250000,
    raised: 178500,
    backers: 743,
    daysLeft: 18,
    createdAt: "2024-04-15",
    minInvestment: "$500",
    projectedReturn: "8-12% annually",
    teamSize: 5,
    duration: "12 months",
    impact: "Supporting 25 Black tech entrepreneurs and creating an estimated 75+ jobs",
    riskLevel: "Medium",
    investmentType: "Equity"
  },
  {
    id: 2,
    title: "Community Real Estate Fund",
    description: "Investment in affordable housing and commercial real estate in historically Black neighborhoods.",
    category: "Real Estate",
    status: "active",
    goal: 500000,
    raised: 312000,
    backers: 1245,
    daysLeft: 45,
    createdAt: "2024-03-25",
    minInvestment: "$1,000",
    projectedReturn: "6-9% annually",
    teamSize: 8,
    duration: "36 months",
    impact: "Developing 45 affordable housing units in underserved communities",
    riskLevel: "Medium",
    investmentType: "Equity"
  },
  {
    id: 3,
    title: "Black-Owned Grocery Cooperative",
    description: "Establishing a community-owned grocery store providing fresh food in a food desert area.",
    category: "Business",
    status: "active",
    goal: 180000,
    raised: 98600,
    backers: 512,
    daysLeft: 32,
    createdAt: "2024-04-02",
    minInvestment: "$250",
    projectedReturn: "7-11% annually",
    teamSize: 6,
    duration: "18 months",
    impact: "Providing fresh food access to 5,000+ residents in an underserved area",
    riskLevel: "Medium",
    investmentType: "Equity"
  },
  {
    id: 4,
    title: "Educational Opportunity Fund",
    description: "Invest in educational institutions and scholarship programs serving Black students.",
    category: "Education",
    status: "funded",
    goal: 150000,
    raised: 155000,
    backers: 830,
    daysLeft: 0,
    createdAt: "2024-02-10",
    minInvestment: "$100",
    projectedReturn: "5-8% annually",
    teamSize: 4,
    duration: "24 months",
    impact: "Providing scholarships to 50+ Black students pursuing higher education",
    riskLevel: "Low",
    investmentType: "Loan"
  },
  {
    id: 5,
    title: "Health & Wellness Initiative",
    description: "Support businesses addressing health disparities and wellness in the Black community.",
    category: "Health",
    status: "active",
    goal: 200000,
    raised: 85000,
    backers: 320,
    daysLeft: 60,
    createdAt: "2024-04-20",
    minInvestment: "$500",
    projectedReturn: "7-10% annually",
    teamSize: 7,
    duration: "24 months",
    impact: "Improving health outcomes for 10,000+ community members",
    riskLevel: "Medium",
    investmentType: "Equity"
  },
  {
    id: 6,
    title: "Black Tech Startup Portfolio",
    description: "Diversified investment across multiple early-stage Black-owned tech companies.",
    category: "Tech",
    status: "active",
    goal: 350000,
    raised: 140000,
    backers: 425,
    daysLeft: 52,
    createdAt: "2024-04-05",
    minInvestment: "$750",
    projectedReturn: "9-14% annually",
    teamSize: 12,
    duration: "36 months",
    impact: "Supporting 12 early-stage Black-owned tech startups",
    riskLevel: "High",
    investmentType: "Equity"
  },
  {
    id: 7,
    title: "Urban Development Project",
    description: "Investment in commercial real estate development in underserved urban areas.",
    category: "Real Estate",
    status: "funded",
    goal: 450000,
    raised: 450000,
    backers: 1120,
    daysLeft: 0,
    createdAt: "2024-01-15",
    minInvestment: "$2,000",
    projectedReturn: "8-12% annually",
    teamSize: 9,
    duration: "48 months",
    impact: "Creating 200+ jobs and revitalizing a historically Black business district",
    riskLevel: "Medium",
    investmentType: "Equity"
  },
  {
    id: 8,
    title: "Community Financial Institution",
    description: "Support Black-owned banks and financial institutions serving the community.",
    category: "Finance",
    status: "completed",
    goal: 300000,
    raised: 320000,
    backers: 950,
    daysLeft: 0,
    createdAt: "2023-10-10",
    minInvestment: "$500",
    projectedReturn: "6-9% annually",
    teamSize: 15,
    duration: "60 months",
    impact: "Providing financial services to 5,000+ underbanked Black families",
    riskLevel: "Low",
    investmentType: "Loan"
  },
  {
    id: 9,
    title: "Black Media Production Fund",
    description: "Investment in Black-owned media companies and content production.",
    category: "Business",
    status: "active",
    goal: 275000,
    raised: 92000,
    backers: 385,
    daysLeft: 70,
    createdAt: "2024-04-18",
    minInvestment: "$350",
    projectedReturn: "7-12% annually",
    teamSize: 8,
    duration: "24 months",
    impact: "Supporting 15+ Black content creators and production companies",
    riskLevel: "Medium",
    investmentType: "Equity"
  },
  {
    id: 10,
    title: "Youth Entrepreneurship Academy",
    description: "Funding educational programs teaching business skills to Black youth.",
    category: "Education",
    status: "funded",
    goal: 125000,
    raised: 128000,
    backers: 720,
    daysLeft: 0,
    createdAt: "2024-03-01",
    minInvestment: "$200",
    projectedReturn: "5-8% annually",
    teamSize: 6,
    duration: "18 months",
    impact: "Training 300+ Black youth in entrepreneurship skills",
    riskLevel: "Low",
    investmentType: "Loan"
  }
];
