import { useState, useEffect } from "react";
import { AssessmentFormData } from "../types";
import { generateMockFinancialData, MockFinancialData } from "../utils/mockDataGenerator";

export const useFinancialHealth = (assessmentData: AssessmentFormData | null, onComplete?: () => void) => {
  const [financialData, setFinancialData] = useState<MockFinancialData>({
    monthlyIncome: "",
    monthlyExpenses: "",
    savings: "",
    debt: "",
    emergencyFund: "",
    creditScore: ""
  });

  const [healthScore, setHealthScore] = useState(0);
  const [isCalculated, setIsCalculated] = useState(false);

  // Generate mock data when assessment data is available
  useEffect(() => {
    if (assessmentData) {
      const mockData = generateMockFinancialData(assessmentData);
      setFinancialData(mockData);
    }
  }, [assessmentData]);

  const handleRefreshData = () => {
    if (assessmentData) {
      const mockData = generateMockFinancialData(assessmentData);
      setFinancialData(mockData);
      // Keep the score visible but allow recalculation
    }
  };

  const handleRecalculate = () => {
    // Only reset the calculation state when explicitly recalculating
    setHealthScore(0);
    setIsCalculated(false);
  };

  const calculateHealthScore = () => {
    let score = 0;
    const income = parseFloat(financialData.monthlyIncome) || 0;
    const expenses = parseFloat(financialData.monthlyExpenses) || 0;
    const savings = parseFloat(financialData.savings) || 0;
    const debt = parseFloat(financialData.debt) || 0;
    const emergency = parseFloat(financialData.emergencyFund) || 0;
    const credit = parseFloat(financialData.creditScore) || 0;

    // Income vs Expenses (25 points)
    if (income > expenses) score += 25;
    else if (income * 0.9 > expenses) score += 15;
    else if (income * 0.8 > expenses) score += 10;

    // Savings rate (25 points)
    const savingsRate = savings / income;
    if (savingsRate >= 0.2) score += 25;
    else if (savingsRate >= 0.15) score += 20;
    else if (savingsRate >= 0.1) score += 15;
    else if (savingsRate >= 0.05) score += 10;

    // Debt to income ratio (25 points)
    const debtRatio = debt / income;
    if (debtRatio <= 0.1) score += 25;
    else if (debtRatio <= 0.2) score += 20;
    else if (debtRatio <= 0.3) score += 15;
    else if (debtRatio <= 0.4) score += 10;

    // Emergency fund (15 points)
    const emergencyMonths = emergency / expenses;
    if (emergencyMonths >= 6) score += 15;
    else if (emergencyMonths >= 3) score += 10;
    else if (emergencyMonths >= 1) score += 5;

    // Credit score (10 points)
    if (credit >= 750) score += 10;
    else if (credit >= 700) score += 8;
    else if (credit >= 650) score += 6;
    else if (credit >= 600) score += 4;

    setHealthScore(score);
    setIsCalculated(true);
    
    if (onComplete && score > 0) {
      onComplete();
    }
  };

  return {
    financialData,
    setFinancialData,
    healthScore,
    isCalculated,
    handleRefreshData,
    handleRecalculate,
    calculateHealthScore
  };
};
