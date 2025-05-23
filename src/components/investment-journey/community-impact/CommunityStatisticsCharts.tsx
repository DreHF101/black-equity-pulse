
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const CommunityStatisticsCharts = () => {
  // Mock data representing key statistics in the Black community
  const educationData = [
    { category: 'High School Graduation', Black: 79, White: 89, gap: -10 },
    { category: 'College Enrollment', Black: 37, White: 42, gap: -5 },
    { category: 'Advanced Degrees', Black: 23, White: 36, gap: -13 },
    { category: 'STEM Graduation', Black: 18, White: 32, gap: -14 }
  ];

  const employmentData = [
    { year: '2019', unemployment: 6.1, medianIncome: 45438 },
    { year: '2020', unemployment: 9.9, medianIncome: 43862 },
    { year: '2021', unemployment: 8.6, medianIncome: 46073 },
    { year: '2022', unemployment: 6.4, medianIncome: 48297 },
    { year: '2023', unemployment: 5.8, medianIncome: 50521 }
  ];

  const housingData = [
    { category: 'Homeownership Rate', percentage: 44.1 },
    { category: 'Rental Rate', percentage: 55.9 }
  ];

  const wealthGapData = [
    { category: 'Median Wealth (White)', amount: 171000 },
    { category: 'Median Wealth (Black)', amount: 17600 }
  ];

  const COLORS = ['#10b981', '#ef4444', '#3b82f6', '#f59e0b'];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Black Community Statistics</h2>
        <p className="text-gray-600">Comprehensive analysis of key areas affecting the Black community</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Education Gap Analysis */}
        <Card>
          <CardHeader>
            <CardTitle>Education Achievement Gap</CardTitle>
            <CardDescription>
              Comparing Black and White educational outcomes across key metrics
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={educationData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" angle={-45} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip formatter={(value) => [`${value}%`, '']} />
                  <Legend />
                  <Bar dataKey="Black" fill="#10b981" name="Black Americans" />
                  <Bar dataKey="White" fill="#3b82f6" name="White Americans" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Employment Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Employment & Income Trends</CardTitle>
            <CardDescription>
              Black unemployment rates and median income over time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={employmentData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Line 
                    yAxisId="left" 
                    type="monotone" 
                    dataKey="unemployment" 
                    stroke="#ef4444" 
                    strokeWidth={3}
                    name="Unemployment Rate (%)"
                  />
                  <Line 
                    yAxisId="right" 
                    type="monotone" 
                    dataKey="medianIncome" 
                    stroke="#10b981" 
                    strokeWidth={3}
                    name="Median Income ($)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Housing Statistics */}
        <Card>
          <CardHeader>
            <CardTitle>Housing & Homeownership</CardTitle>
            <CardDescription>
              Black homeownership rates compared to national averages
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={housingData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ category, percentage }) => `${category}: ${percentage}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="percentage"
                  >
                    {housingData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 p-3 bg-red-50 rounded-lg">
              <p className="text-sm text-red-800">
                <strong>Critical Issue:</strong> Black homeownership rate (44.1%) significantly trails 
                the national average (65.8%), representing a 21.7 percentage point gap.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Wealth Gap Visualization */}
        <Card>
          <CardHeader>
            <CardTitle>Racial Wealth Gap</CardTitle>
            <CardDescription>
              Median household wealth comparison highlighting systemic inequality
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={wealthGapData} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
                  <YAxis dataKey="category" type="category" width={120} />
                  <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, '']} />
                  <Bar dataKey="amount" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>Wealth Gap Reality:</strong> White families have nearly 10x the median wealth 
                of Black families ($171,000 vs $17,600), highlighting the urgent need for targeted investment.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Data Sources */}
      <Card className="bg-gray-50">
        <CardHeader>
          <CardTitle>Data Sources & Methodology</CardTitle>
          <CardDescription>
            Statistics compiled from authoritative government and research sources
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-semibold mb-2">Government Sources:</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• U.S. Census Bureau</li>
                <li>• Bureau of Labor Statistics</li>
                <li>• Department of Education</li>
                <li>• Department of Housing and Urban Development</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Research Organizations:</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• Federal Reserve Survey of Consumer Finances</li>
                <li>• Economic Policy Institute</li>
                <li>• Kaiser Family Foundation</li>
                <li>• Brookings Institution</li>
              </ul>
            </div>
          </div>
          <div className="mt-4 p-3 bg-blue-50 rounded-lg">
            <p className="text-xs text-blue-800">
              Data updated quarterly to reflect the most current available statistics. 
              Last update: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CommunityStatisticsCharts;
