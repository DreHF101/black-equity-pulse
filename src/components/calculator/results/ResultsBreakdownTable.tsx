
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CalculationResults } from '@/hooks/useInvestmentCalculator';

interface ResultsBreakdownTableProps {
  results: CalculationResults;
}

const ResultsBreakdownTable = ({ results }: ResultsBreakdownTableProps) => {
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
        <CardTitle>Year-by-Year Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 px-4">Year</th>
                <th className="text-left py-3 px-4">Total Balance</th>
                <th className="text-left py-3 px-4">Contributions</th>
                <th className="text-left py-3 px-4">Gains</th>
                <th className="text-left py-3 px-4">After Tax</th>
                <th className="text-left py-3 px-4">Real Value</th>
              </tr>
            </thead>
            <tbody>
              {results.yearlyBreakdown.map((year, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">{year.year}</td>
                  <td className="py-3 px-4 text-green-700 font-semibold">{formatCurrency(year.balance)}</td>
                  <td className="py-3 px-4">{formatCurrency(year.contributions)}</td>
                  <td className="py-3 px-4 text-blue-700">{formatCurrency(year.gains)}</td>
                  <td className="py-3 px-4 text-purple-700">{formatCurrency(year.afterTax)}</td>
                  <td className="py-3 px-4 text-orange-700">{formatCurrency(year.inflationAdjusted)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};

export default ResultsBreakdownTable;
