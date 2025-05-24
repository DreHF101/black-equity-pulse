
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Calculator, RotateCcw, TrendingUp } from 'lucide-react';
import { InvestmentFormData } from '@/hooks/useInvestmentCalculator';

interface InvestmentCalculatorFormProps {
  formData: InvestmentFormData;
  onFormChange: (field: keyof InvestmentFormData, value: any) => void;
  onSubmit: () => void;
  onReset: () => void;
}

const InvestmentCalculatorForm = ({ formData, onFormChange, onSubmit, onReset }: InvestmentCalculatorFormProps) => {
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted via form handler');
    onSubmit();
  };

  const handleCalculateClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Calculate button clicked directly');
    console.log('Current form data:', formData);
    onSubmit();
  };

  const handleResetClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Reset button clicked');
    onReset();
  };

  return (
    <form onSubmit={handleFormSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5" />
            Investment Parameters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="initialAmount">Initial Investment Amount ($)</Label>
            <Input
              id="initialAmount"
              type="number"
              value={formData.initialAmount}
              onChange={(e) => onFormChange('initialAmount', Number(e.target.value))}
              min="0"
              step="100"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="monthlyContribution">Monthly Contribution ($)</Label>
            <Input
              id="monthlyContribution"
              type="number"
              value={formData.monthlyContribution}
              onChange={(e) => onFormChange('monthlyContribution', Number(e.target.value))}
              min="0"
              step="50"
            />
          </div>

          <div className="space-y-2">
            <Label>Expected Annual Return (%): {formData.annualReturn}%</Label>
            <Slider
              value={[formData.annualReturn]}
              onValueChange={(value) => onFormChange('annualReturn', value[0])}
              max={15}
              min={1}
              step={0.5}
              className="w-full"
            />
            <div className="flex justify-between text-sm text-gray-500">
              <span>Conservative (1%)</span>
              <span>Aggressive (15%)</span>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Investment Time Horizon (Years): {formData.timeHorizon}</Label>
            <Slider
              value={[formData.timeHorizon]}
              onValueChange={(value) => onFormChange('timeHorizon', value[0])}
              max={40}
              min={1}
              step={1}
              className="w-full"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Investment Strategy
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="investmentType">Investment Type</Label>
            <Select value={formData.investmentType} onValueChange={(value) => onFormChange('investmentType', value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="stocks">Stock Market</SelectItem>
                <SelectItem value="bonds">Bonds</SelectItem>
                <SelectItem value="real-estate">Real Estate</SelectItem>
                <SelectItem value="business">Black-Owned Business</SelectItem>
                <SelectItem value="mixed">Mixed Portfolio</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="riskTolerance">Risk Tolerance</Label>
            <Select value={formData.riskTolerance} onValueChange={(value) => onFormChange('riskTolerance', value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="conservative">Conservative</SelectItem>
                <SelectItem value="moderate">Moderate</SelectItem>
                <SelectItem value="aggressive">Aggressive</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Tax Rate (%): {formData.taxRate}%</Label>
            <Slider
              value={[formData.taxRate]}
              onValueChange={(value) => onFormChange('taxRate', value[0])}
              max={40}
              min={10}
              step={1}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <Label>Inflation Rate (%): {formData.inflationRate}%</Label>
            <Slider
              value={[formData.inflationRate]}
              onValueChange={(value) => onFormChange('inflationRate', value[0])}
              max={5}
              min={1}
              step={0.1}
              className="w-full"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <Button 
              onClick={handleCalculateClick} 
              className="flex-1 bg-green-700 hover:bg-green-800"
              type="submit"
            >
              Calculate Returns
            </Button>
            <Button 
              onClick={handleResetClick} 
              variant="outline" 
              className="flex items-center gap-2"
              type="button"
            >
              <RotateCcw className="h-4 w-4" />
              Reset
            </Button>
          </div>
        </CardContent>
      </Card>
    </form>
  );
};

export default InvestmentCalculatorForm;
