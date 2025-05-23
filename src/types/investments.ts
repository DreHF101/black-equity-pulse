
export interface Startup {
  id: string;
  name: string;
  industry: string;
  location: string;
  shortDescription: string;
  description?: string;
  fundingGoal: number;
  fundingRaised: number;
  minInvestment: number;
  valuation: number;
  investors: number;
  growthRate: number;
  sharePrice: number;
  deadline: string;
  daysLeft: number;
  logoUrl?: string;
  videoUrl?: string;
  problem?: string;
  solution?: string;
  marketOpportunity?: string;
  traction?: string;
  team?: TeamMember[];
  useOfFunds?: FundAllocation[];
  updates?: CompanyUpdate[];
  communityImpact?: string;
  jobsCreated?: string;
  communityInvestment?: string;
  revenueGrowth?: string;
  annualRevenue?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  photoUrl?: string;
  linkedin?: string;
}

export interface FundAllocation {
  category: string;
  percentage: number;
}

export interface CompanyUpdate {
  title: string;
  date: string;
  content: string;
  link?: string;
}

