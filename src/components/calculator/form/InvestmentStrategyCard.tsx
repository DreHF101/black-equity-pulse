
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp } from 'lucide-react';
import { InvestmentFormData } from '@/hooks/useInvestmentFormData';
import SelectField from './fields/SelectField';
import SliderField from './fields/SliderField';

interface InvestmentStrategyCardProps {
  formData: InvestmentFormData;
  onFormChange: (field: keyof InvestmentFormData, value: any) => void;
}

const InvestmentStrategyCard = ({ formData, onFormChange }: InvestmentStrategyCardProps) => {
  return (
    <Card className="shadow-lg border-0 bg-white">
      <CardHeader className="pb-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-t-lg">
        <CardTitle className="flex items-center gap-2 text-blue-700">
          <TrendingUp className="h-5 w-5" />
          Investment Strategy
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 p-6">
        <SelectField
          id="investmentType"
          label="Investment Type"
          value={formData.investmentType}
          onChange={(value) => onFormChange('investmentType', value)}
          options={[
            { value: 'stocks', label: 'Stock Market' },
            { value: 'bonds', label: 'Bonds' },
            { value: 'real-estate', label: 'Real Estate' },
            { value: 'business', label: 'Black-Owned Business' },
            { value: 'mixed', label: 'Mixed Portfolio' },
          ]}
        />

        <SelectField
          id="riskTolerance"
          label="Risk Tolerance"
          value={formData.riskTolerance}
          onChange={(value) => onFormChange('riskTolerance', value)}
          options={[
            { value: 'conservative', label: 'Conservative' },
            { value: 'moderate', label: 'Moderate' },
            { value: 'aggressive', label: 'Aggressive' },
          ]}
        />

        <SliderField
          label="Tax Rate"
          value={formData.taxRate}
          onChange={(value) => onFormChange('taxRate', value)}
          min={10}
          max={40}
          step={1}
          unit="%"
          color="purple"
          leftLabel="Low (10%)"
          rightLabel="High (40%)"
        />

        <SliderField
          label="Inflation Rate"
          value={formData.inflationRate}
          onChange={(value) => onFormChange('inflationRate', value)}
          min={1}
          max={5}
          step={0.1}
          unit="%"
          color="orange"
          leftLabel="Low (1%)"
          rightLabel="High (5%)"
        />
      </CardContent>
    </Card>
  );
};

export default InvestmentStrategyCard;
