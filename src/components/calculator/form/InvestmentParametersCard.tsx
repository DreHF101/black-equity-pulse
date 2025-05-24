
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calculator } from 'lucide-react';
import { InvestmentFormData } from '@/hooks/useInvestmentFormData';
import MoneyInputField from './fields/MoneyInputField';
import SliderField from './fields/SliderField';

interface InvestmentParametersCardProps {
  formData: InvestmentFormData;
  onFormChange: (field: keyof InvestmentFormData, value: any) => void;
}

const InvestmentParametersCard = ({ formData, onFormChange }: InvestmentParametersCardProps) => {
  return (
    <Card className="shadow-lg border-0 bg-white">
      <CardHeader className="pb-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-t-lg">
        <CardTitle className="flex items-center gap-2 text-green-700">
          <Calculator className="h-5 w-5" />
          Investment Parameters
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 p-6">
        <MoneyInputField
          id="initialAmount"
          label="Initial Investment Amount ($)"
          value={formData.initialAmount}
          onChange={(value) => onFormChange('initialAmount', value)}
          placeholder="Enter initial amount"
          helpText="Minimum recommended: $100"
          step="100"
        />

        <MoneyInputField
          id="monthlyContribution"
          label="Monthly Contribution ($)"
          value={formData.monthlyContribution}
          onChange={(value) => onFormChange('monthlyContribution', value)}
          placeholder="Enter monthly amount"
          helpText="Regular contributions compound your returns"
          step="50"
        />

        <SliderField
          label="Expected Annual Return"
          value={formData.annualReturn}
          onChange={(value) => onFormChange('annualReturn', value)}
          min={1}
          max={15}
          step={0.5}
          unit="%"
          color="green"
          leftLabel="Conservative (1%)"
          rightLabel="Aggressive (15%)"
        />

        <SliderField
          label="Investment Time Horizon"
          value={formData.timeHorizon}
          onChange={(value) => onFormChange('timeHorizon', value)}
          min={1}
          max={40}
          step={1}
          unit=" years"
          color="blue"
          leftLabel="Short-term (1 year)"
          rightLabel="Long-term (40 years)"
        />
      </CardContent>
    </Card>
  );
};

export default InvestmentParametersCard;
