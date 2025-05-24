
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

const defaultFormData: InvestmentFormData = {
  initialAmount: 1000,
  monthlyContribution: 500,
  annualReturn: 7,
  timeHorizon: 10,
  investmentType: 'stocks',
  riskTolerance: 'moderate',
  taxRate: 22,
  inflationRate: 2.5,
};

export function useInvestmentFormData() {
  const [formData, setFormData] = useState<InvestmentFormData>(defaultFormData);

  const handleFormChange = (field: keyof InvestmentFormData, value: any) => {
    console.log(`Updating ${field} to:`, value);
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetFormData = () => {
    console.log('Resetting form data to default values');
    setFormData(defaultFormData);
  };

  return {
    formData,
    handleFormChange,
    resetFormData,
  };
}
