
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Calculator, RotateCcw, TrendingUp, DollarSign, Target } from 'lucide-react';
import { InvestmentFormData } from '@/hooks/useInvestmentCalculator';

interface InvestmentCalculatorFormProps {
  formData: InvestmentFormData;
  onFormChange: (field: keyof InvestmentFormData, value: any) => void;
  onSubmit: () => void;
  onReset: () => void;
}

const InvestmentCalculatorForm = ({ formData, onFormChange, onSubmit, onReset }: InvestmentCalculatorFormProps) => {
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    console.log('Form submitted - triggering calculation');
    console.log('Form data being calculated:', formData);
    
    setIsSubmitting(true);
    
    try {
      // Add a small delay to show loading state
      await new Promise(resolve => setTimeout(resolve, 500));
      onSubmit();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCalculateClick = async () => {
    console.log('Calculate button clicked - starting calculation');
    console.log('Current form data:', formData);
    
    setIsSubmitting(true);
    
    try {
      // Add a small delay to show loading state
      await new Promise(resolve => setTimeout(resolve, 500));
      onSubmit();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetClick = () => {
    console.log('Reset button clicked');
    setIsSubmitting(false);
    onReset();
  };

  // Calculate estimated monthly return for preview
  const estimatedMonthlyReturn = (formData.initialAmount + (formData.monthlyContribution * 12)) * (formData.annualReturn / 100);

  return (
    <div className="space-y-6">
      {/* Progress Summary Card */}
      <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Quick Preview</h3>
              <p className="text-sm text-gray-600">
                Based on your current inputs, you could potentially earn{' '}
                <span className="font-bold text-green-700">
                  ${Math.round(estimatedMonthlyReturn).toLocaleString()}
                </span>{' '}
                annually
              </p>
            </div>
            <div className="text-right">
              <DollarSign className="h-8 w-8 text-green-600 mb-2" />
              <p className="text-xs text-gray-500">Estimated Return</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <form onSubmit={handleFormSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="shadow-lg border-0 bg-white">
          <CardHeader className="pb-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-t-lg">
            <CardTitle className="flex items-center gap-2 text-green-700">
              <Calculator className="h-5 w-5" />
              Investment Parameters
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 p-6">
            <div className="space-y-3">
              <Label htmlFor="initialAmount" className="text-sm font-medium text-gray-700">
                Initial Investment Amount ($)
              </Label>
              <Input
                id="initialAmount"
                type="number"
                value={formData.initialAmount}
                onChange={(e) => onFormChange('initialAmount', Number(e.target.value))}
                min="0"
                step="100"
                className="border-gray-300 focus:border-green-500 focus:ring-green-200"
                placeholder="Enter initial amount"
              />
              <p className="text-xs text-gray-500">
                Minimum recommended: $100
              </p>
            </div>

            <div className="space-y-3">
              <Label htmlFor="monthlyContribution" className="text-sm font-medium text-gray-700">
                Monthly Contribution ($)
              </Label>
              <Input
                id="monthlyContribution"
                type="number"
                value={formData.monthlyContribution}
                onChange={(e) => onFormChange('monthlyContribution', Number(e.target.value))}
                min="0"
                step="50"
                className="border-gray-300 focus:border-green-500 focus:ring-green-200"
                placeholder="Enter monthly amount"
              />
              <p className="text-xs text-gray-500">
                Regular contributions compound your returns
              </p>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-medium text-gray-700">
                Expected Annual Return: <span className="text-green-600 font-bold">{formData.annualReturn}%</span>
              </Label>
              <Slider
                value={[formData.annualReturn]}
                onValueChange={(value) => onFormChange('annualReturn', value[0])}
                max={15}
                min={1}
                step={0.5}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Conservative (1%)</span>
                <span className="text-green-600">Current: {formData.annualReturn}%</span>
                <span>Aggressive (15%)</span>
              </div>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-medium text-gray-700">
                Investment Time Horizon: <span className="text-blue-600 font-bold">{formData.timeHorizon} years</span>
              </Label>
              <Slider
                value={[formData.timeHorizon]}
                onValueChange={(value) => onFormChange('timeHorizon', value[0])}
                max={40}
                min={1}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Short-term (1 year)</span>
                <span className="text-blue-600">Current: {formData.timeHorizon} years</span>
                <span>Long-term (40 years)</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0 bg-white">
          <CardHeader className="pb-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-t-lg">
            <CardTitle className="flex items-center gap-2 text-blue-700">
              <TrendingUp className="h-5 w-5" />
              Investment Strategy
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 p-6">
            <div className="space-y-3">
              <Label htmlFor="investmentType" className="text-sm font-medium text-gray-700">
                Investment Type
              </Label>
              <Select value={formData.investmentType} onValueChange={(value) => onFormChange('investmentType', value)}>
                <SelectTrigger className="border-gray-300 focus:border-blue-500">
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

            <div className="space-y-3">
              <Label htmlFor="riskTolerance" className="text-sm font-medium text-gray-700">
                Risk Tolerance
              </Label>
              <Select value={formData.riskTolerance} onValueChange={(value) => onFormChange('riskTolerance', value)}>
                <SelectTrigger className="border-gray-300 focus:border-blue-500">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="conservative">Conservative</SelectItem>
                  <SelectItem value="moderate">Moderate</SelectItem>
                  <SelectItem value="aggressive">Aggressive</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-medium text-gray-700">
                Tax Rate: <span className="text-purple-600 font-bold">{formData.taxRate}%</span>
              </Label>
              <Slider
                value={[formData.taxRate]}
                onValueChange={(value) => onFormChange('taxRate', value[0])}
                max={40}
                min={10}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Low (10%)</span>
                <span className="text-purple-600">Current: {formData.taxRate}%</span>
                <span>High (40%)</span>
              </div>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-medium text-gray-700">
                Inflation Rate: <span className="text-orange-600 font-bold">{formData.inflationRate}%</span>
              </Label>
              <Slider
                value={[formData.inflationRate]}
                onValueChange={(value) => onFormChange('inflationRate', value[0])}
                max={5}
                min={1}
                step={0.1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500">
                <span>Low (1%)</span>
                <span className="text-orange-600">Current: {formData.inflationRate}%</span>
                <span>High (5%)</span>
              </div>
            </div>

            <div className="flex gap-4 pt-6">
              <Button 
                type="submit"
                onClick={handleCalculateClick}
                disabled={isSubmitting}
                className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold py-3 shadow-lg"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Calculating...
                  </>
                ) : (
                  <>
                    <Target className="h-4 w-4 mr-2" />
                    Calculate Returns
                  </>
                )}
              </Button>
              <Button 
                type="button"
                onClick={handleResetClick}
                variant="outline" 
                className="flex items-center gap-2 border-gray-300 hover:border-gray-400 px-6"
                disabled={isSubmitting}
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
};

export default InvestmentCalculatorForm;
