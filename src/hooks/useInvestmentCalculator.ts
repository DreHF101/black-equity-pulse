
import { useState } from 'react';

export interface InvestmentFormData {
  initialAmount: number;
  monthlyContribution: number;
  annualReturn: number;
  timeHorizon: number;
  investmentType: 'stocks' | 'bonds' | 'real-estate' | 'business' | 'mixed';
  riskTolerance: 'conservative' | 'moderate' | 'aggressive';
  taxRate: number;
  inflationRate: number;
}

export interface CalculationResults {
  finalAmount: number;
  totalContributions: number;
  totalGains: number;
  inflationAdjustedAmount: number;
  yearlyBreakdown: Array<{
    year: number;
    balance: number;
    contributions: number;
    gains: number;
    inflationAdjusted: number;
  }>;
  monthlyProjections: Array<{
    month: number;
    balance: number;
    totalContributions: number;
  }>;
}

export function useInvestmentCalculator() {
  const [formData, setFormData] = useState<InvestmentFormData>({
    initialAmount: 1000,
    monthlyContribution: 500,
    annualReturn: 7,
    timeHorizon: 10,
    investmentType: 'stocks',
    riskTolerance: 'moderate',
    taxRate: 22,
    inflationRate: 2.5,
  });

  const [results, setResults] = useState<CalculationResults | null>(null);
  const [isCalculated, setIsCalculated] = useState(false);

  const calculateInvestmentReturns = (data: InvestmentFormData): CalculationResults => {
    const { initialAmount, monthlyContribution, annualReturn, timeHorizon, taxRate, inflationRate } = data;
    
    const monthlyReturn = annualReturn / 100 / 12;
    const totalMonths = timeHorizon * 12;
    const monthlyInflation = inflationRate / 100 / 12;
    
    let balance = initialAmount;
    const yearlyBreakdown = [];
    const monthlyProjections = [];
    let totalContributions = initialAmount;
    
    // Calculate month by month
    for (let month = 1; month <= totalMonths; month++) {
      // Add monthly contribution
      balance += monthlyContribution;
      totalContributions += monthlyContribution;
      
      // Apply monthly return
      balance *= (1 + monthlyReturn);
      
      // Store monthly data for charts
      monthlyProjections.push({
        month,
        balance: Math.round(balance),
        totalContributions: Math.round(totalContributions),
      });
      
      // Store yearly data
      if (month % 12 === 0) {
        const year = month / 12;
        const gains = balance - totalContributions;
        const inflationAdjusted = balance / Math.pow(1 + inflationRate / 100, year);
        
        yearlyBreakdown.push({
          year,
          balance: Math.round(balance),
          contributions: Math.round(totalContributions),
          gains: Math.round(gains),
          inflationAdjusted: Math.round(inflationAdjusted),
        });
      }
    }
    
    const finalAmount = balance;
    const totalGains = finalAmount - totalContributions;
    const inflationAdjustedAmount = finalAmount / Math.pow(1 + inflationRate / 100, timeHorizon);
    
    return {
      finalAmount: Math.round(finalAmount),
      totalContributions: Math.round(totalContributions),
      totalGains: Math.round(totalGains),
      inflationAdjustedAmount: Math.round(inflationAdjustedAmount),
      yearlyBreakdown,
      monthlyProjections,
    };
  };

  const handleFormSubmit = () => {
    const calculatedResults = calculateInvestmentReturns(formData);
    setResults(calculatedResults);
    setIsCalculated(true);
    console.log('Investment calculation completed:', calculatedResults);
  };

  const handleFormChange = (field: keyof InvestmentFormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetCalculator = () => {
    setResults(null);
    setIsCalculated(false);
    setFormData({
      initialAmount: 1000,
      monthlyContribution: 500,
      annualReturn: 7,
      timeHorizon: 10,
      investmentType: 'stocks',
      riskTolerance: 'moderate',
      taxRate: 22,
      inflationRate: 2.5,
    });
  };

  return {
    formData,
    results,
    isCalculated,
    handleFormSubmit,
    handleFormChange,
    resetCalculator,
  };
}
