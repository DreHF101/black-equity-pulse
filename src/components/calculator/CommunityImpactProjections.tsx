
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { Users, Building, TrendingUp, Target } from 'lucide-react';
import { CalculationResults } from '@/hooks/useInvestmentCalculator';

interface CommunityImpactProjectionsProps {
  results: CalculationResults | null;
  isCalculated: boolean;
}

const CommunityImpactProjections = ({ results, isCalculated }: CommunityImpactProjectionsProps) => {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Community scaling scenarios
  const communityScenarios = [
    { participants: 100, label: '100 Investors' },
    { participants: 500, label: '500 Investors' },
    { participants: 1000, label: '1,000 Investors' },
    { participants: 5000, label: '5,000 Investors' },
    { participants: 10000, label: '10,000 Investors' },
    { participants: 50000, label: '50,000 Investors' },
  ];

  // Black-owned business impact data
  const businessImpactData = [
    { year: 2024, businesses: 2500000, revenue: 150000000000 },
    { year: 2027, businesses: 2750000, revenue: 175000000000 },
    { year: 2030, businesses: 3000000, revenue: 200000000000 },
    { year: 2035, businesses: 3500000, revenue: 250000000000 },
    { year: 2040, businesses: 4000000, revenue: 300000000000 },
  ];

  // Generate community projections based on user's results
  const communityProjections = results ? communityScenarios.map(scenario => ({
    ...scenario,
    totalWealth: results.finalAmount * scenario.participants,
    businessesSupported: Math.floor(scenario.participants * 0.1), // Assume 10% start businesses
    jobsCreated: Math.floor(scenario.participants * 0.5), // Assume 0.5 jobs per investor on average
  })) : [];

  if (!isCalculated || !results) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <Users className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">Community Impact Projections</h3>
          <p className="text-gray-500">Calculate your investment returns to see how your participation could scale across the community.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      {/* Community Impact Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-blue-800 flex items-center gap-2">
              <Users className="h-4 w-4" />
              Individual Impact
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-blue-700">{formatCurrency(results.finalAmount)}</p>
            <p className="text-sm text-blue-600">Your projected wealth</p>
          </CardContent>
        </Card>

        <Card className="bg-green-50 border-green-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-green-800 flex items-center gap-2">
              <Building className="h-4 w-4" />
              Business Support
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-green-700">
              {formatCurrency(results.finalAmount * 0.3)}
            </p>
            <p className="text-sm text-green-600">Potential business investment</p>
          </CardContent>
        </Card>

        <Card className="bg-purple-50 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-purple-800 flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Community Multiplier
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-purple-700">
              {formatCurrency(results.finalAmount * 1000)}
            </p>
            <p className="text-sm text-purple-600">If 1,000 people follow</p>
          </CardContent>
        </Card>

        <Card className="bg-orange-50 border-orange-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-orange-800 flex items-center gap-2">
              <Target className="h-4 w-4" />
              2040 Goal Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-orange-700">
              {(((results.finalAmount - 24100) / (188200 - 24100)) * 100).toFixed(1)}%
            </p>
            <p className="text-sm text-orange-600">Toward wealth parity</p>
          </CardContent>
        </Card>
      </div>

      {/* Community Scaling Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Community Wealth Building Scenarios</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={communityProjections}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" />
              <YAxis 
                tickFormatter={(value) => `$${(value / 1000000000).toFixed(1)}B`}
                label={{ value: 'Total Community Wealth ($)', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip 
                formatter={(value: number) => [formatCurrency(value), 'Total Wealth']}
              />
              <Area 
                type="monotone" 
                dataKey="totalWealth" 
                stroke="#15803d" 
                fill="#dcfce7"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Black-Owned Business Growth Projection */}
      <Card>
        <CardHeader>
          <CardTitle>Black-Owned Business Growth Projections (2024-2040)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={businessImpactData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis 
                yAxisId="businesses"
                orientation="left"
                tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`}
                label={{ value: 'Number of Businesses', angle: -90, position: 'insideLeft' }}
              />
              <YAxis 
                yAxisId="revenue"
                orientation="right"
                tickFormatter={(value) => `$${(value / 1000000000).toFixed(0)}B`}
                label={{ value: 'Annual Revenue ($)', angle: 90, position: 'insideRight' }}
              />
              <Tooltip 
                formatter={(value: number, name: string) => {
                  if (name === 'businesses') {
                    return [(value / 1000000).toFixed(1) + 'M', 'Businesses'];
                  }
                  return [formatCurrency(value), 'Annual Revenue'];
                }}
              />
              <Legend />
              <Line 
                yAxisId="businesses"
                type="monotone" 
                dataKey="businesses" 
                stroke="#15803d" 
                strokeWidth={3}
                name="Number of Businesses"
              />
              <Line 
                yAxisId="revenue"
                type="monotone" 
                dataKey="revenue" 
                stroke="#3b82f6" 
                strokeWidth={3}
                name="Annual Revenue"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Community Impact Table */}
      <Card>
        <CardHeader>
          <CardTitle>Community Impact by Scale</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4">Participants</th>
                  <th className="text-left py-3 px-4">Total Community Wealth</th>
                  <th className="text-left py-3 px-4">Businesses Supported</th>
                  <th className="text-left py-3 px-4">Jobs Created</th>
                  <th className="text-left py-3 px-4">Economic Impact</th>
                </tr>
              </thead>
              <tbody>
                {communityProjections.map((projection, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium">{projection.participants.toLocaleString()}</td>
                    <td className="py-3 px-4 text-green-700 font-semibold">
                      {formatCurrency(projection.totalWealth)}
                    </td>
                    <td className="py-3 px-4">{projection.businessesSupported.toLocaleString()}</td>
                    <td className="py-3 px-4">{projection.jobsCreated.toLocaleString()}</td>
                    <td className="py-3 px-4 text-blue-700 font-semibold">
                      {formatCurrency(projection.totalWealth * 1.5)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Action Steps */}
      <Card className="bg-gradient-to-r from-green-600 to-blue-600 text-white">
        <CardHeader>
          <CardTitle className="text-white">Your Role in Community Transformation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="font-semibold text-lg">Individual Actions</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-yellow-300">•</span>
                  Start your investment journey with our recommended portfolio
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-300">•</span>
                  Support Black-owned businesses with your investment dollars
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-300">•</span>
                  Share financial knowledge with family and friends
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-300">•</span>
                  Track your progress toward the 2040 wealth parity goal
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-lg">Community Impact</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-yellow-300">•</span>
                  Encourage others to join our investment community
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-300">•</span>
                  Participate in crowdfunding for Black-owned businesses
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-300">•</span>
                  Advocate for economic policies that support our community
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-yellow-300">•</span>
                  Create generational wealth for future generations
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CommunityImpactProjections;
