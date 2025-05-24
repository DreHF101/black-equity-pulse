
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Users, DollarSign, Target } from 'lucide-react';
import { CalculationResults } from '@/hooks/useInvestmentCalculator';

interface WealthGapImpactAnalysisProps {
  results: CalculationResults | null;
  isCalculated: boolean;
}

const WealthGapImpactAnalysis = ({ results, isCalculated }: WealthGapImpactAnalysisProps) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Current wealth gap statistics
  const currentWealthGap = [
    { name: 'White Households', median: 188200, color: '#94a3b8' },
    { name: 'Black Households', median: 24100, color: '#15803d' },
  ];

  // Projected impact with your investment
  const projectedImpact = results ? [
    { name: 'White Households', median: 188200, color: '#94a3b8' },
    { name: 'Black Households (Current)', median: 24100, color: '#ef4444' },
    { name: 'Your Portfolio Impact', median: results.finalAmount, color: '#15803d' },
  ] : [];

  // Community scaling data
  const communityScaling = [
    { investors: 100, totalWealth: 2410000, impact: '2.4M' },
    { investors: 1000, totalWealth: 24100000, impact: '24.1M' },
    { investors: 10000, totalWealth: 241000000, impact: '241M' },
    { investors: 100000, totalWealth: 2410000000, impact: '2.41B' },
  ];

  const COLORS = ['#15803d', '#3b82f6', '#f59e0b', '#ef4444'];

  if (!isCalculated || !results) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <Target className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">Wealth Gap Impact Analysis</h3>
          <p className="text-gray-500">Calculate your investment returns to see the potential impact on closing the Black-White wealth gap.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      {/* Impact Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-green-50 border-green-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-800 flex items-center gap-2">
              <DollarSign className="h-4 w-4" />
              Your Wealth Building
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-700">{formatCurrency(results.finalAmount)}</p>
            <p className="text-sm text-green-600">Projected portfolio value</p>
          </CardContent>
        </Card>

        <Card className="bg-blue-50 border-blue-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-blue-800 flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Gap Reduction
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-blue-700">
              {((results.finalAmount / 188200) * 100).toFixed(1)}%
            </p>
            <p className="text-sm text-blue-600">Of median white wealth</p>
          </CardContent>
        </Card>

        <Card className="bg-orange-50 border-orange-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-orange-800 flex items-center gap-2">
              <Users className="h-4 w-4" />
              Community Impact
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-orange-700">
              {formatCurrency(results.finalAmount * 1000)}
            </p>
            <p className="text-sm text-orange-600">If 1,000 people invest</p>
          </CardContent>
        </Card>

        <Card className="bg-purple-50 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-purple-800 flex items-center gap-2">
              <Target className="h-4 w-4" />
              2040 Goal Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-purple-700">
              {(((results.finalAmount - 24100) / (188200 - 24100)) * 100).toFixed(1)}%
            </p>
            <p className="text-sm text-purple-600">Toward wealth parity</p>
          </CardContent>
        </Card>
      </div>

      {/* Current vs Projected Wealth Gap */}
      <Card>
        <CardHeader>
          <CardTitle>Current Wealth Gap vs Your Investment Impact</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={projectedImpact}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis 
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                label={{ value: 'Median Wealth ($)', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip formatter={(value: number) => [formatCurrency(value), 'Median Wealth']} />
              <Bar dataKey="median" fill="#15803d" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Community Scaling Impact */}
      <Card>
        <CardHeader>
          <CardTitle>Community Scaling Impact - What If More People Invest?</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={communityScaling}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="investors" label={{ value: 'Number of Investors', position: 'insideBottom', offset: -10 }} />
              <YAxis 
                tickFormatter={(value) => `$${(value / 1000000).toFixed(0)}M`}
                label={{ value: 'Total Community Wealth ($)', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip 
                formatter={(value: number) => [formatCurrency(value), 'Total Wealth']}
                labelFormatter={(investors) => `${investors} Investors`}
              />
              <Bar dataKey="totalWealth" fill="#15803d" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Key Insights */}
      <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
        <CardHeader>
          <CardTitle className="text-green-800">Key Insights: Your Role in Closing the Wealth Gap</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-semibold text-green-700">Individual Impact</h4>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>• Your projected wealth: {formatCurrency(results.finalAmount)}</li>
                <li>• {((results.finalAmount / 24100) - 1) * 100 > 0 ? `${(((results.finalAmount / 24100) - 1) * 100).toFixed(0)}x` : '0x'} current Black median wealth</li>
                <li>• Contributing to generational wealth building</li>
                <li>• Setting example for community investment</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-blue-700">Community Impact</h4>
              <ul className="text-sm space-y-1 text-gray-700">
                <li>• Collective investment creates systemic change</li>
                <li>• Supporting Black-owned businesses and ventures</li>
                <li>• Building economic power within the community</li>
                <li>• Working toward our 2040 wealth parity goal</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WealthGapImpactAnalysis;
