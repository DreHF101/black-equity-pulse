
import { AssessmentFormData } from "../types";

export interface CalculatedResults {
  riskScore: number;
  recommendedAllocation: {
    conservative: number;
    moderate: number;
    aggressive: number;
  };
  projectedReturns: {
    oneYear: number;
    fiveYears: number;
    tenYears: number;
    twentyYears: number;
  };
  communityImpact: number;
  bestInvestmentTypes: string[];
}

export const calculateAssessmentResults = (formData: AssessmentFormData): CalculatedResults => {
  // Calculate risk score based on inputs
  let riskScore = 0;
  
  // Age factor
  if (formData.age === "18-25") riskScore += 10;
  else if (formData.age === "26-35") riskScore += 8;
  else if (formData.age === "36-45") riskScore += 6;
  else if (formData.age === "46-55") riskScore += 4;
  else riskScore += 2; // 56+
  
  // Risk tolerance
  if (formData.riskTolerance === "conservative") riskScore += 2;
  else if (formData.riskTolerance === "moderate") riskScore += 5;
  else if (formData.riskTolerance === "aggressive") riskScore += 10;
  
  // Investment experience
  if (formData.investmentExperience === "beginner") riskScore += 3;
  else if (formData.investmentExperience === "intermediate") riskScore += 5;
  else if (formData.investmentExperience === "advanced") riskScore += 8;
  else if (formData.investmentExperience === "expert") riskScore += 10;
  
  // Time horizon
  if (formData.timeHorizon === "short") riskScore += 2;
  else if (formData.timeHorizon === "medium") riskScore += 5;
  else if (formData.timeHorizon === "long") riskScore += 8;
  else if (formData.timeHorizon === "retirement") riskScore += 10;
  
  // Normalize to 0-100
  riskScore = Math.min(100, Math.max(0, riskScore * 2.5));
  
  // Calculate allocation based on risk score
  let conservative, moderate, aggressive;
  if (riskScore < 30) {
    conservative = 70;
    moderate = 25;
    aggressive = 5;
  } else if (riskScore < 50) {
    conservative = 50;
    moderate = 40;
    aggressive = 10;
  } else if (riskScore < 70) {
    conservative = 30;
    moderate = 50;
    aggressive = 20;
  } else {
    conservative = 10;
    moderate = 40;
    aggressive = 50;
  }
  
  // Calculate projected returns
  const initialAmount = formData.investmentAmount[0];
  const avgReturn = 0.02 + (riskScore / 1000); // Higher risk score = higher return potential
  
  const oneYear = initialAmount * (1 + avgReturn);
  const fiveYears = initialAmount * Math.pow(1 + avgReturn, 5);
  const tenYears = initialAmount * Math.pow(1 + avgReturn, 10);
  const twentyYears = initialAmount * Math.pow(1 + avgReturn, 20);
  
  // Calculate community impact score
  let communityImpact = formData.communityFocus.length * 10;
  if (formData.investmentGoals.includes("Support Black-owned businesses")) communityImpact += 20;
  if (formData.investmentGoals.includes("Create community impact")) communityImpact += 20;
  if (formData.investmentGoals.includes("Support economic empowerment")) communityImpact += 20;
  communityImpact = Math.min(100, communityImpact);
  
  // Determine best investment types based on profile
  let bestInvestmentTypes = [];
  if (riskScore < 30) {
    bestInvestmentTypes = ["Community Development Funds", "Educational Scholarships", "Low-Risk Community Bonds"];
  } else if (riskScore < 60) {
    bestInvestmentTypes = ["Real Estate Development", "Black-owned Business Investments", "Community Infrastructure"];
  } else {
    bestInvestmentTypes = ["Tech Startup Equity", "Venture Capital Funds", "High-Growth Sectors"];
  }
  
  return {
    riskScore,
    recommendedAllocation: { conservative, moderate, aggressive },
    projectedReturns: { oneYear, fiveYears, tenYears, twentyYears },
    communityImpact,
    bestInvestmentTypes
  };
};
