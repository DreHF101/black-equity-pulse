
import { InvestmentFormData, CalculationResults } from '@/hooks/useInvestmentCalculator';

export const calculateInvestmentReturns = (data: InvestmentFormData): CalculationResults => {
  console.log('Starting calculation with data:', data);
  
  const { initialAmount, monthlyContribution, annualReturn, timeHorizon, taxRate, inflationRate } = data;
  
  const monthlyReturn = annualReturn / 100 / 12;
  const totalMonths = timeHorizon * 12;
  const monthlyInflation = inflationRate / 100 / 12;
  const taxRateDecimal = taxRate / 100;
  
  let balance = initialAmount;
  const yearlyBreakdown = [];
  const monthlyProjections = [];
  let totalContributions = initialAmount;
  
  console.log('Initial setup:', { monthlyReturn, totalMonths, monthlyInflation, taxRateDecimal });
  
  // Calculate month by month with compound interest
  for (let month = 1; month <= totalMonths; month++) {
    // Add monthly contribution
    balance += monthlyContribution;
    totalContributions += monthlyContribution;
    
    // Apply monthly return (compound interest)
    balance *= (1 + monthlyReturn);
    
    const gains = balance - totalContributions;
    
    // Store monthly data for charts
    monthlyProjections.push({
      month,
      balance: Math.round(balance),
      totalContributions: Math.round(totalContributions),
      gains: Math.round(gains),
    });
    
    // Store yearly data
    if (month % 12 === 0) {
      const year = month / 12;
      const inflationAdjusted = balance / Math.pow(1 + inflationRate / 100, year);
      const taxableGains = Math.max(0, gains);
      const taxes = taxableGains * taxRateDecimal;
      const afterTax = balance - taxes;
      
      yearlyBreakdown.push({
        year,
        balance: Math.round(balance),
        contributions: Math.round(totalContributions),
        gains: Math.round(gains),
        inflationAdjusted: Math.round(inflationAdjusted),
        afterTax: Math.round(afterTax),
      });
    }
  }
  
  const finalAmount = balance;
  const totalGains = finalAmount - totalContributions;
  const inflationAdjustedAmount = finalAmount / Math.pow(1 + inflationRate / 100, timeHorizon);
  const taxableGains = Math.max(0, totalGains);
  const taxes = taxableGains * taxRateDecimal;
  const afterTaxAmount = finalAmount - taxes;
  
  // Calculate real return (adjusted for inflation)
  const realReturn = ((inflationAdjustedAmount / totalContributions) - 1) * 100;
  
  // Calculate Compound Annual Growth Rate (CAGR)
  const compoundAnnualGrowthRate = (Math.pow(finalAmount / initialAmount, 1 / timeHorizon) - 1) * 100;
  
  // Calculate summary metrics
  const totalReturn = ((finalAmount / totalContributions) - 1) * 100;
  const averageAnnualReturn = totalReturn / timeHorizon;
  const purchasingPower = (inflationAdjustedAmount / totalContributions) * 100;
  const netWorthIncrease = afterTaxAmount - totalContributions;
  
  const calculationResults = {
    finalAmount: Math.round(finalAmount),
    totalContributions: Math.round(totalContributions),
    totalGains: Math.round(totalGains),
    inflationAdjustedAmount: Math.round(inflationAdjustedAmount),
    afterTaxAmount: Math.round(afterTaxAmount),
    realReturn: parseFloat(realReturn.toFixed(2)),
    compoundAnnualGrowthRate: parseFloat(compoundAnnualGrowthRate.toFixed(2)),
    yearlyBreakdown,
    monthlyProjections,
    summary: {
      totalReturn: parseFloat(totalReturn.toFixed(2)),
      averageAnnualReturn: parseFloat(averageAnnualReturn.toFixed(2)),
      purchasingPower: parseFloat(purchasingPower.toFixed(2)),
      netWorthIncrease: Math.round(netWorthIncrease),
    },
  };
  
  console.log('Calculation completed:', calculationResults);
  return calculationResults;
};
