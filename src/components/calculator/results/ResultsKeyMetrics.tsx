
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CalculationResults } from '@/hooks/useInvestmentCalculator';

interface ResultsKeyMetricsProps {
  results: CalculationResults;
}

const ResultsKeyMetrics = ({ results }: ResultsKeyMetricsProps) => {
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
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Compound Annual Growth Rate</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold text-green-700">{formatPercentage(results.compoundAnnualGrowthRate)}</p>
          <p className="text-sm text-gray-600">Average yearly growth</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Real Return</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold text-blue-700">{formatPercentage(results.realReturn)}</p>
          <p className="text-sm text-gray-600">Adjusted for inflation</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Net Worth Increase</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold text-purple-700">{formatCurrency(results.summary.netWorthIncrease)}</p>
          <p className="text-sm text-gray-600">Total wealth gained</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResultsKeyMetrics;
