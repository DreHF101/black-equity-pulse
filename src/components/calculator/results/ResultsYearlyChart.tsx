
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { CalculationResults } from '@/hooks/useInvestmentCalculator';

interface ResultsYearlyChartProps {
  results: CalculationResults;
}

const ResultsYearlyChart = ({ results }: ResultsYearlyChartProps) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Comprehensive Yearly Analysis</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={results.yearlyBreakdown}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" label={{ value: 'Year', position: 'insideBottom', offset: -10 }} />
            <YAxis 
              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              label={{ value: 'Amount ($)', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip formatter={(value: number) => [formatCurrency(value), '']} />
            <Legend />
            <Bar dataKey="contributions" fill="#1d4ed8" name="Contributions" />
            <Bar dataKey="gains" fill="#15803d" name="Investment Gains" />
            <Bar dataKey="afterTax" fill="#7c3aed" name="After-Tax Value" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default ResultsYearlyChart;
