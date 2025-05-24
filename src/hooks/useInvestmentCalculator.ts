
import { useState } from 'react';
import { calculateInvestmentReturns } from '@/utils/investmentCalculations';
import { downloadInvestmentReport } from '@/utils/reportGenerator';
import { useInvestmentFormData } from '@/hooks/useInvestmentFormData';

// Re-export types for backward compatibility
export type { InvestmentFormData } from '@/hooks/useInvestmentFormData';

export interface CalculationResults {
  finalAmount: number;
  totalContributions: number;
  totalGains: number;
  inflationAdjustedAmount: number;
  afterTaxAmount: number;
  realReturn: number;
  compoundAnnualGrowthRate: number;
  yearlyBreakdown: Array<{
    year: number;
    balance: number;
    contributions: number;
    gains: number;
    inflationAdjusted: number;
    afterTax: number;
  }>;
  monthlyProjections: Array<{
    month: number;
    balance: number;
    totalContributions: number;
    gains: number;
  }>;
  summary: {
    totalReturn: number;
    averageAnnualReturn: number;
    purchasingPower: number;
    netWorthIncrease: number;
  };
}

export function useInvestmentCalculator() {
  const { formData, handleFormChange, resetFormData } = useInvestmentFormData();
  const [results, setResults] = useState<CalculationResults | null>(null);
  const [isCalculated, setIsCalculated] = useState(false);

  const handleFormSubmit = () => {
    console.log('Form submit triggered - calculating returns...');
    try {
      const calculatedResults = calculateInvestmentReturns(formData);
      setResults(calculatedResults);
      setIsCalculated(true);
      console.log('Results set successfully:', calculatedResults);
    } catch (error) {
      console.error('Error during calculation:', error);
    }
  };

  const resetCalculator = () => {
    console.log('Resetting calculator to default values');
    setResults(null);
    setIsCalculated(false);
    resetFormData();
  };

  const downloadResults = () => {
    if (!results) {
      console.log('No results to download');
      return;
    }
    downloadInvestmentReport(results, formData);
  };

  return {
    formData,
    results,
    isCalculated,
    handleFormSubmit,
    handleFormChange,
    resetCalculator,
    downloadResults,
  };
}
