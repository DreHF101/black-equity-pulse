
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingDown, TrendingUp, AlertTriangle, Users } from "lucide-react";

const CommunityStatistics = () => {
  // Education statistics
  const educationData = [
    { category: 'High School Graduation', black: 79, white: 89, gap: 10 },
    { category: 'Bachelor\'s Degree', black: 23, white: 36, gap: 13 },
    { category: 'Graduate Degree', black: 9, white: 14, gap: 5 },
    { category: 'STEM Degrees', black: 18, white: 31, gap: 13 }
  ];

  // Employment and income data
  const employmentData = [
    { year: '2020', blackUnemployment: 10.8, whiteUnemployment: 7.3, blackIncome: 45870, whiteIncome: 70642 },
    { year: '2021', blackUnemployment: 8.6, whiteUnemployment: 5.2, blackIncome: 48297, whiteIncome: 72204 },
    { year: '2022', blackUnemployment: 6.4, whiteUnemployment: 3.2, blackIncome: 50521, whiteIncome: 74912 },
    { year: '2023', blackUnemployment: 5.8, whiteUnemployment: 3.1, blackIncome: 52187, whiteIncome: 77348 }
  ];

  // Housing statistics
  const housingData = [
    { metric: 'Homeownership Rate', black: 42.0, white: 73.7, gap: 31.7 },
    { metric: 'Median Home Value', black: 150000, white: 215000, gap: 65000 },
    { metric: 'Housing Cost Burden', black: 32.1, white: 21.6, gap: 10.5 },
    { metric: 'Foreclosure Rate', black: 3.2, white: 1.8, gap: 1.4 }
  ];

  // Criminal justice disparities
  const crimeData = [
    { category: 'Traffic Stops', blackRate: 8.1, whiteRate: 4.4, ratio: 1.84 },
    { category: 'Drug Arrests', blackRate: 6.5, whiteRate: 2.8, ratio: 2.32 },
    { category: 'Prison Population', blackRate: 33.0, whiteRate: 12.0, ratio: 2.75 },
    { category: 'Police Encounters', blackRate: 21.2, whiteRate: 8.6, ratio: 2.47 }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-800">
            <Users className="h-6 w-6" />
            Black Community Statistical Analysis
          </CardTitle>
          <CardDescription>
            Key statistics highlighting disparities and areas for community investment impact
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-white rounded-lg border border-blue-200">
              <div className="text-2xl font-bold text-blue-600">47.9M</div>
              <div className="text-sm text-blue-700">Black Americans</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg border border-blue-200">
              <div className="text-2xl font-bold text-red-600">10:1</div>
              <div className="text-sm text-red-700">Wealth Gap Ratio</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg border border-blue-200">
              <div className="text-2xl font-bold text-green-600">$171K</div>
              <div className="text-sm text-green-700">Wealth Gap Amount</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg border border-blue-200">
              <div className="text-2xl font-bold text-purple-600">2040</div>
              <div className="text-sm text-purple-700">Target Year for Equity</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Education Disparities */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            Education Achievement Gaps
          </CardTitle>
          <CardDescription>
            Educational attainment disparities between Black and White Americans (2023 data)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={educationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis label={{ value: 'Percentage (%)', angle: -90, position: 'insideLeft' }} />
                <Tooltip formatter={(value, name) => [`${value}%`, name === 'black' ? 'Black Americans' : 'White Americans']} />
                <Legend />
                <Bar dataKey="black" fill="#3b82f6" name="Black Americans" />
                <Bar dataKey="white" fill="#94a3b8" name="White Americans" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 p-4 bg-orange-50 rounded-lg">
            <p className="text-sm text-orange-800">
              <strong>Investment Impact:</strong> Educational funding can help close achievement gaps 
              and increase Black graduation rates, creating pathways to higher-paying careers.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Employment and Income Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Unemployment Rate Trends</CardTitle>
            <CardDescription>
              Black vs White unemployment rates over time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={employmentData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis label={{ value: 'Rate (%)', angle: -90, position: 'insideLeft' }} />
                  <Tooltip formatter={(value) => [`${value}%`, '']} />
                  <Legend />
                  <Line type="monotone" dataKey="blackUnemployment" stroke="#dc2626" strokeWidth={3} name="Black Unemployment" />
                  <Line type="monotone" dataKey="whiteUnemployment" stroke="#94a3b8" strokeWidth={3} name="White Unemployment" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Median Household Income</CardTitle>
            <CardDescription>
              Income disparity trends (2020-2023)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={employmentData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
                  <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, '']} />
                  <Legend />
                  <Line type="monotone" dataKey="blackIncome" stroke="#10b981" strokeWidth={3} name="Black Income" />
                  <Line type="monotone" dataKey="whiteIncome" stroke="#94a3b8" strokeWidth={3} name="White Income" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Housing Disparities */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingDown className="h-5 w-5 text-red-600" />
            Housing and Homeownership Gaps
          </CardTitle>
          <CardDescription>
            Critical housing disparities affecting Black wealth building
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={housingData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="metric" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="black" fill="#dc2626" name="Black Americans" />
                <Bar dataKey="white" fill="#94a3b8" name="White Americans" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3 bg-red-50 rounded-lg">
              <h4 className="font-semibold text-red-800">Key Impact</h4>
              <p className="text-sm text-red-700">
                Lower homeownership rates limit wealth accumulation through property appreciation
              </p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <h4 className="font-semibold text-green-800">Investment Opportunity</h4>
              <p className="text-sm text-green-700">
                Housing initiatives can increase homeownership and build generational wealth
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Criminal Justice Disparities */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-600" />
            Criminal Justice System Disparities
          </CardTitle>
          <CardDescription>
            Disproportionate impact on Black communities affecting economic opportunities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={crimeData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis label={{ value: 'Rate per 1,000', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="blackRate" fill="#dc2626" name="Black Americans" />
                <Bar dataKey="whiteRate" fill="#94a3b8" name="White Americans" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-3">
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <h4 className="font-semibold text-yellow-800 mb-2">System Reform Needed</h4>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li>• Black Americans are 2-3x more likely to be stopped by police</li>
                <li>• Disproportionate arrest rates despite similar crime patterns</li>
                <li>• Higher incarceration rates limit employment opportunities</li>
                <li>• Criminal records create barriers to homeownership and business loans</li>
              </ul>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">Community Investment Impact</h4>
              <p className="text-sm text-blue-700">
                Investing in Black-owned businesses, legal aid, and community programs can help 
                address systemic issues and create economic opportunities that reduce reliance 
                on systems with documented disparities.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CommunityStatistics;
