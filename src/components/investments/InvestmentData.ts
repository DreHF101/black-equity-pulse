
// Define the investment opportunity interface
export interface InvestmentOpportunity {
  id: number;
  title: string;
  description: string;
  minInvestment: string;
  projectedReturn: string;
  category: string;
  fullDescription?: string;
  teamSize?: string;
  riskLevel?: string;
  duration?: string;
  investmentType?: string;
  sectors?: string[];
  documents?: {name: string, url: string}[];
}

// Mock data for investment opportunities
export const investmentOpportunities: InvestmentOpportunity[] = [
  {
    id: 1,
    title: "Black-Owned Tech Accelerator",
    description: "Investment opportunity in a tech accelerator focused on Black entrepreneurs in emerging markets.",
    fullDescription: "The Black-Owned Tech Accelerator provides capital, mentorship, and resources to early-stage tech startups led by Black entrepreneurs. This investment opportunity allows you to participate in the growth of innovative companies addressing market gaps with scalable solutions. Your investment funds operational costs, seed funding for portfolio startups, and program development that directly benefits Black tech entrepreneurs.",
    minInvestment: "$500",
    projectedReturn: "8-12% annually",
    category: "Tech",
    teamSize: "8 expert mentors",
    riskLevel: "Moderate",
    duration: "3-5 years",
    investmentType: "Equity",
    sectors: ["Software", "FinTech", "EdTech", "HealthTech"],
    documents: [
      {name: "Investment Prospectus", url: "#"},
      {name: "Past Performance Report", url: "#"},
      {name: "Term Sheet", url: "#"},
    ]
  },
  {
    id: 2,
    title: "Community Real Estate Fund",
    description: "Investment in affordable housing and commercial real estate in historically Black neighborhoods.",
    fullDescription: "The Community Real Estate Fund focuses on acquiring, developing, and managing residential and commercial properties in historically Black neighborhoods. This fund addresses housing affordability while creating economic opportunities through strategic property development. Investments support the renovation of existing properties and development of new affordable housing units, with a focus on sustainable community growth without displacement.",
    minInvestment: "$1,000",
    projectedReturn: "6-9% annually",
    category: "Real Estate",
    teamSize: "12 real estate professionals",
    riskLevel: "Low-Moderate",
    duration: "5-7 years",
    investmentType: "REIT Structure",
    sectors: ["Residential Housing", "Commercial Space", "Mixed-Use Development"],
    documents: [
      {name: "Fund Structure Document", url: "#"},
      {name: "Property Portfolio", url: "#"},
      {name: "Market Analysis Report", url: "#"},
    ]
  },
  {
    id: 3,
    title: "Black Business Expansion Fund",
    description: "Support the growth of established Black-owned businesses with proven revenue models.",
    fullDescription: "The Black Business Expansion Fund provides growth capital to established Black-owned businesses looking to scale operations, enter new markets, or develop new product lines. These businesses have already demonstrated market viability with consistent revenue streams. Your investment directly supports business expansion, job creation within Black communities, and wealth building for Black entrepreneurs and their employees.",
    minInvestment: "$250",
    projectedReturn: "7-11% annually",
    category: "Business",
    teamSize: "6 business analysts and advisors",
    riskLevel: "Moderate",
    duration: "2-4 years",
    investmentType: "Revenue Share",
    sectors: ["Retail", "Food & Beverage", "Professional Services", "Manufacturing"],
    documents: [
      {name: "Business Selection Criteria", url: "#"},
      {name: "Portfolio Companies", url: "#"},
      {name: "Investment Strategy", url: "#"},
    ]
  },
];
