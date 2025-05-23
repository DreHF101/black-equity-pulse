
import { AssessmentFormData } from "../types";

export interface MockFinancialData {
  monthlyIncome: string;
  monthlyExpenses: string;
  savings: string;
  debt: string;
  emergencyFund: string;
  creditScore: string;
}

export const generateMockFinancialData = (assessmentData: AssessmentFormData): MockFinancialData => {
  // Base income mapping from assessment income ranges
  const incomeMap: { [key: string]: number } = {
    "under-25000": 22000,
    "25000-50000": 40000,
    "50000-75000": 62000,
    "75000-100000": 87000,
    "100000-150000": 125000,
    "over-150000": 180000
  };

  const monthlyIncome = Math.round((incomeMap[assessmentData.income] || 50000) / 12);
  
  // Age-based adjustments for savings and debt
  const ageMultipliers: { [key: string]: { savings: number; debt: number; expenses: number } } = {
    "18-25": { savings: 0.5, debt: 1.2, expenses: 0.7 },
    "26-35": { savings: 1.0, debt: 1.0, expenses: 0.8 },
    "36-45": { savings: 1.5, debt: 0.8, expenses: 0.85 },
    "46-55": { savings: 2.0, debt: 0.6, expenses: 0.9 },
    "56+": { savings: 2.5, debt: 0.4, expenses: 0.75 }
  };

  const ageMultiplier = ageMultipliers[assessmentData.age] || ageMultipliers["26-35"];
  
  // Experience-based credit score
  const creditScoreMap: { [key: string]: number } = {
    "beginner": 680,
    "intermediate": 720,
    "advanced": 750,
    "expert": 780
  };

  const baseExpenses = Math.round(monthlyIncome * ageMultiplier.expenses);
  const baseSavings = Math.round(monthlyIncome * 12 * 0.15 * ageMultiplier.savings);
  const baseDebt = Math.round(monthlyIncome * 8 * ageMultiplier.debt);
  const emergencyFund = Math.round(baseExpenses * 3.5);
  const creditScore = creditScoreMap[assessmentData.investmentExperience] || 720;

  return {
    monthlyIncome: monthlyIncome.toString(),
    monthlyExpenses: baseExpenses.toString(),
    savings: baseSavings.toString(),
    debt: baseDebt.toString(),
    emergencyFund: emergencyFund.toString(),
    creditScore: creditScore.toString()
  };
};
