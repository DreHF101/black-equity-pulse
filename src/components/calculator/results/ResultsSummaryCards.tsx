
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, TrendingUp, PieChart, Clock } from 'lucide-react';
import { CalculationResults, InvestmentFormData } from '@/hooks/useInvestmentCalculator';

interface ResultsSummaryCardsProps {
  results: CalculationResults;
  formData: InvestmentFormData;
}

const ResultsSummaryCards = ({ results, formData }: ResultsSummaryCardsProps) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatPercentage = (value: number) => {
    return `${value.toFixed(1)}%`;
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <Card className="bg-gradient-to-r from-green-50 to-green-100 border-green-200">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-green-800 flex items-center gap-2">
            <DollarSign className="h-4 w-4" />
            Final Amount
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-green-700">{formatCurrency(results.finalAmount)}</p>
          <p className="text-sm text-green-600">After {formData.timeHorizon} years</p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-blue-800 flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Total Gains
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-blue-700">{formatCurrency(results.totalGains)}</p>
          <p className="text-sm text-blue-600">{formatPercentage(results.summary.totalReturn)} return</p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-purple-800 flex items-center gap-2">
            <PieChart className="h-4 w-4" />
            After-Tax Amount
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-purple-700">{formatCurrency(results.afterTaxAmount)}</p>
          <p className="text-sm text-purple-600">Net of {formData.taxRate}% taxes</p>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-r from-orange-50 to-orange-100 border-orange-200">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-orange-800 flex items-center gap-2">
            <Clock className="h-4 w-4" />
            Real Value
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold text-orange-700">{formatCurrency(results.inflationAdjustedAmount)}</p>
          <p className="text-sm text-orange-600">Inflation-adjusted</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResultsSummaryCards;
