
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, Area, AreaChart } from 'recharts';
import { DollarSign, TrendingUp, PieChart, Clock, Download, Calculator } from 'lucide-react';
import { CalculationResults, InvestmentFormData } from '@/hooks/useInvestmentCalculator';

interface CalculatorResultsProps {
  results: CalculationResults | null;
  isCalculated: boolean;
  formData: InvestmentFormData;
  onDownload?: () => void;
}

const CalculatorResults = ({ results, isCalculated, formData, onDownload }: CalculatorResultsProps) => {
  if (!isCalculated || !results) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <Calculator className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No Calculations Yet</h3>
          <p className="text-gray-500">Use the calculator tab to input your investment parameters and see projected returns.</p>
        </CardContent>
      </Card>
    );
  }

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
    <div className="space-y-8">
      {/* Header with Download Button */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Investment Projection Results</h2>
          <p className="text-gray-600">Based on your {formData.timeHorizon}-year investment plan</p>
        </div>
        {onDownload && (
          <Button onClick={onDownload} className="bg-green-700 hover:bg-green-800">
            <Download className="h-4 w-4 mr-2" />
            Download Report
          </Button>
        )}
      </div>

      {/* Enhanced Summary Cards */}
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

      {/* Key Metrics */}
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

      {/* Enhanced Growth Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Investment Growth Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={results.monthlyProjections}>
              <defs>
                <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#15803d" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#15803d" stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="colorContributions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1d4ed8" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#1d4ed8" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="month" 
                label={{ value: 'Months', position: 'insideBottom', offset: -10 }}
              />
              <YAxis 
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                label={{ value: 'Amount ($)', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip 
                formatter={(value: number) => [formatCurrency(value), '']}
                labelFormatter={(month) => `Month ${month}`}
              />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="balance" 
                stroke="#15803d" 
                fillOpacity={1}
                fill="url(#colorBalance)"
                name="Total Balance"
              />
              <Area 
                type="monotone" 
                dataKey="totalContributions" 
                stroke="#1d4ed8" 
                fillOpacity={1}
                fill="url(#colorContributions)"
                name="Total Contributions"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Enhanced Yearly Breakdown */}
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

      {/* Detailed Breakdown Table */}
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
    </div>
  );
};

export default CalculatorResults;
