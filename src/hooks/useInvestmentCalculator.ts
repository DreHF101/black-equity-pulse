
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

  const handleFormChange = (field: keyof InvestmentFormData, value: any) => {
    console.log(`Updating ${field} to:`, value);
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetCalculator = () => {
    console.log('Resetting calculator to default values');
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

  const downloadResults = () => {
    if (!results) {
      console.log('No results to download');
      return;
    }

    console.log('Generating download report...');

    const formatCurrency = (amount: number) => {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(amount);
    };

    const reportContent = `
INVESTMENT RETURN CALCULATOR REPORT
Generated on: ${new Date().toLocaleDateString()}

INVESTMENT PARAMETERS:
- Initial Investment: ${formatCurrency(formData.initialAmount)}
- Monthly Contribution: ${formatCurrency(formData.monthlyContribution)}
- Expected Annual Return: ${formData.annualReturn}%
- Investment Timeline: ${formData.timeHorizon} years
- Investment Type: ${formData.investmentType}
- Risk Tolerance: ${formData.riskTolerance}
- Tax Rate: ${formData.taxRate}%
- Inflation Rate: ${formData.inflationRate}%

CALCULATION RESULTS:
- Final Amount: ${formatCurrency(results.finalAmount)}
- Total Contributions: ${formatCurrency(results.totalContributions)}
- Total Gains: ${formatCurrency(results.totalGains)}
- After-Tax Amount: ${formatCurrency(results.afterTaxAmount)}
- Inflation-Adjusted Value: ${formatCurrency(results.inflationAdjustedAmount)}
- Real Return: ${results.realReturn}%
- Compound Annual Growth Rate: ${results.compoundAnnualGrowthRate}%

SUMMARY METRICS:
- Total Return: ${results.summary.totalReturn}%
- Average Annual Return: ${results.summary.averageAnnualReturn}%
- Purchasing Power: ${results.summary.purchasingPower}%
- Net Worth Increase: ${formatCurrency(results.summary.netWorthIncrease)}

YEARLY BREAKDOWN:
${results.yearlyBreakdown.map(year => 
  `Year ${year.year}: Balance: ${formatCurrency(year.balance)}, Gains: ${formatCurrency(year.gains)}, After-Tax: ${formatCurrency(year.afterTax)}`
).join('\n')}

This report was generated by the Black Community Investment Calculator.
Visit our website for more financial tools and resources.
    `;

    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `investment-calculator-report-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    console.log('Download initiated successfully');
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
