
import { Card, CardContent } from "@/components/ui/card";
import { LineChart, BarChart, PieChart } from 'recharts';
import { Bar, Line, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const ImpactMetrics = () => {
  // Sample data for charts - replace with actual metrics
  const communityImpactData = [
    { year: 2020, value: 15 },
    { year: 2021, value: 35 },
    { year: 2022, value: 58 },
    { year: 2023, value: 87 },
    { year: 2024, value: 120 },
  ];

  const fundingDistributionData = [
    { name: 'Education', value: 30 },
    { name: 'Small Business', value: 40 },
    { name: 'Housing', value: 15 },
    { name: 'Health', value: 15 },
  ];

  const COLORS = ['#2E7D32', '#4CAF50', '#81C784', '#A5D6A7'];

  const wealthGapTrendData = [
    { year: '2020', black: 17, white: 171 },
    { year: '2021', black: 19, white: 174 },
    { year: '2022', black: 22, white: 178 },
    { year: '2023', black: 25, white: 181 },
    { year: '2024', black: 28, white: 183 },
  ];

  return (
    <div>
      <div className="text-center mb-12">
        <h3 className="text-2xl font-bold mb-4">Our Impact & Progress</h3>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Tracking our progress toward flipping the Black-White wealth gap by 2040 
          through measurable metrics and community impact.
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardContent className="p-6">
            <h4 className="text-lg font-bold mb-4">Community Investments (in millions $)</h4>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={communityImpactData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#2E7D32" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <h4 className="text-lg font-bold mb-4">Investment Distribution by Sector</h4>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={fundingDistributionData}
                    cx="50%"
                    cy="50%"
                    labelLine={true}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({name, percent}) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {fundingDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            <h4 className="text-lg font-bold mb-4">Median Wealth Gap Trends (in thousands $)</h4>
            <p className="text-sm text-gray-600 mb-4">
              Tracking the wealth gap between Black and White households, with progress toward our 2040 goal
            </p>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={wealthGapTrendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="black" 
                    stroke="#2E7D32" 
                    strokeWidth={2} 
                    name="Black Households"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="white" 
                    stroke="#9E9E9E" 
                    strokeWidth={2}
                    name="White Households"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 text-right text-sm text-gray-500">
              Source: Sample data - will be replaced with Federal Reserve data
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="mt-12 bg-green-50 p-6 rounded-lg">
        <h4 className="text-lg font-bold mb-4">Our 2040 Goal</h4>
        <p className="text-gray-700">
          By 2040, we aim to substantially reduce the Black-White wealth gap through strategic investments, 
          community empowerment, and data-driven initiatives. Our progress is tracked through key metrics 
          including community investments, business growth, homeownership rates, and median household wealth.
        </p>
      </div>
    </div>
  );
};

export default ImpactMetrics;
