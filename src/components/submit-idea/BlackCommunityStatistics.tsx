
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { GraduationCap, Briefcase, Home, DollarSign, Heart, Users } from "lucide-react";

const BlackCommunityStatistics = () => {
  // Education Data
  const educationData = [
    { category: "High School Graduation", Black: 79, White: 89, gap: 10 },
    { category: "Bachelor's Degree", Black: 23, White: 36, gap: 13 },
    { category: "Advanced Degree", Black: 9, White: 14, gap: 5 },
    { category: "STEM Graduates", Black: 18, White: 32, gap: 14 },
  ];

  // Employment Data
  const employmentTrends = [
    { year: "2018", Black: 6.2, White: 3.2 },
    { year: "2019", Black: 5.4, White: 2.8 },
    { year: "2020", Black: 9.9, White: 7.0 },
    { year: "2021", Black: 8.6, White: 5.2 },
    { year: "2022", Black: 6.4, White: 3.1 },
    { year: "2023", Black: 5.5, White: 2.9 },
  ];

  // Housing Data
  const housingData = [
    { type: "Homeownership Rate", Black: 42, White: 73 },
    { type: "Median Home Value", Black: 180000, White: 250000 },
    { type: "Housing Cost Burden", Black: 52, White: 38 },
  ];

  // Income Distribution
  const incomeDistribution = [
    { range: "Under $25k", Black: 28, White: 16 },
    { range: "$25k-$50k", Black: 24, White: 19 },
    { range: "$50k-$75k", Black: 17, White: 18 },
    { range: "$75k-$100k", Black: 12, White: 15 },
    { range: "$100k+", Black: 19, White: 32 },
  ];

  // Health Disparities
  const healthData = [
    { condition: "Diabetes", Black: 12.7, White: 7.4 },
    { condition: "Hypertension", Black: 45.7, White: 27.8 },
    { condition: "Heart Disease", Black: 6.5, White: 5.9 },
    { condition: "Stroke", Black: 3.5, White: 2.5 },
  ];

  // Crime & Justice
  const crimeData = [
    { category: "Incarceration Rate (per 100k)", Black: 1240, White: 272 },
    { category: "Police Stops Rate", Black: 12.8, White: 7.2 },
    { category: "Use of Force Rate", Black: 2.8, White: 0.8 },
  ];

  const COLORS = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Comprehensive Black Community Statistical Analysis</CardTitle>
          <CardDescription>
            Data-driven insights highlighting disparities and opportunities for our revolutionary platform
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mb-8">
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <GraduationCap className="h-8 w-8 mx-auto mb-2 text-red-600" />
              <p className="text-2xl font-bold text-red-600">13%</p>
              <p className="text-sm text-gray-600">Education Gap</p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <Briefcase className="h-8 w-8 mx-auto mb-2 text-orange-600" />
              <p className="text-2xl font-bold text-orange-600">5.5%</p>
              <p className="text-sm text-gray-600">Unemployment Rate</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <Home className="h-8 w-8 mx-auto mb-2 text-purple-600" />
              <p className="text-2xl font-bold text-purple-600">42%</p>
              <p className="text-sm text-gray-600">Homeownership</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <DollarSign className="h-8 w-8 mx-auto mb-2 text-green-600" />
              <p className="text-2xl font-bold text-green-600">$48k</p>
              <p className="text-sm text-gray-600">Median Income</p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <Heart className="h-8 w-8 mx-auto mb-2 text-red-600" />
              <p className="text-2xl font-bold text-red-600">45.7%</p>
              <p className="text-sm text-gray-600">Hypertension Rate</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <Users className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <p className="text-2xl font-bold text-blue-600">4.6x</p>
              <p className="text-sm text-gray-600">Incarceration Rate</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Education Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Educational Attainment Gaps</CardTitle>
            <CardDescription>
              Percentage comparison between Black and White Americans
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={educationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" angle={-45} textAnchor="end" height={100} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Black" fill="#ef4444" name="Black Americans" />
                <Bar dataKey="White" fill="#3b82f6" name="White Americans" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Unemployment Rate Trends</CardTitle>
            <CardDescription>
              Historical unemployment rates by race (2018-2023)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={employmentTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="Black" stroke="#ef4444" strokeWidth={3} name="Black Americans" />
                <Line type="monotone" dataKey="White" stroke="#3b82f6" strokeWidth={3} name="White Americans" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Income Distribution</CardTitle>
            <CardDescription>
              Percentage distribution by income ranges
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={incomeDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="range" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Black" fill="#ef4444" name="Black Americans" />
                <Bar dataKey="White" fill="#3b82f6" name="White Americans" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Health Disparities</CardTitle>
            <CardDescription>
              Prevalence rates of major health conditions (%)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={healthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="condition" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Black" fill="#ef4444" name="Black Americans" />
                <Bar dataKey="White" fill="#3b82f6" name="White Americans" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Data Sources */}
      <Card>
        <CardHeader>
          <CardTitle>Quarterly Data Sources & Automatic Updates</CardTitle>
          <CardDescription>
            Our platform automatically pulls from these authoritative sources every quarter
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="border rounded-lg p-4">
              <h4 className="font-semibold mb-2">U.S. Census Bureau</h4>
              <p className="text-sm text-gray-600 mb-2">Demographics, housing, education, and income data</p>
              <p className="text-xs text-blue-600">census.gov</p>
            </div>
            <div className="border rounded-lg p-4">
              <h4 className="font-semibold mb-2">CDC</h4>
              <p className="text-sm text-gray-600 mb-2">Health disparities and disease prevalence data</p>
              <p className="text-xs text-blue-600">cdc.gov</p>
            </div>
            <div className="border rounded-lg p-4">
              <h4 className="font-semibold mb-2">FBI Crime Data</h4>
              <p className="text-sm text-gray-600 mb-2">Crime statistics and law enforcement data</p>
              <p className="text-xs text-blue-600">fbi.gov</p>
            </div>
            <div className="border rounded-lg p-4">
              <h4 className="font-semibold mb-2">Bureau of Justice Statistics</h4>
              <p className="text-sm text-gray-600 mb-2">Criminal justice and policing data</p>
              <p className="text-xs text-blue-600">bjs.gov</p>
            </div>
            <div className="border rounded-lg p-4">
              <h4 className="font-semibold mb-2">HUD</h4>
              <p className="text-sm text-gray-600 mb-2">Housing and urban development statistics</p>
              <p className="text-xs text-blue-600">hud.gov</p>
            </div>
            <div className="border rounded-lg p-4">
              <h4 className="font-semibold mb-2">Kaiser Family Foundation</h4>
              <p className="text-sm text-gray-600 mb-2">Health policy research and analysis</p>
              <p className="text-xs text-blue-600">kff.org</p>
            </div>
            <div className="border rounded-lg p-4">
              <h4 className="font-semibold mb-2">Economic Policy Institute</h4>
              <p className="text-sm text-gray-600 mb-2">Economic research and wage data</p>
              <p className="text-xs text-blue-600">epi.org</p>
            </div>
            <div className="border rounded-lg p-4">
              <h4 className="font-semibold mb-2">Bureau of Labor Statistics</h4>
              <p className="text-sm text-gray-600 mb-2">Employment and labor market data</p>
              <p className="text-xs text-blue-600">bls.gov</p>
            </div>
            <div className="border rounded-lg p-4">
              <h4 className="font-semibold mb-2">Federal Reserve</h4>
              <p className="text-sm text-gray-600 mb-2">Wealth and financial data</p>
              <p className="text-xs text-blue-600">federalreserve.gov</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Insights */}
      <Card className="bg-green-50">
        <CardHeader>
          <CardTitle className="text-green-800">How Our Platform Addresses These Disparities</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold mb-2 text-green-700">Education & Awareness</h4>
              <p className="text-sm text-gray-700">
                Financial literacy programs, investment education, and data visualization 
                to help the community understand wealth-building opportunities.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-green-700">Economic Empowerment</h4>
              <p className="text-sm text-gray-700">
                Crowdfunding platform for Black-owned businesses, investment opportunities, 
                and community development projects to circulate wealth within our community.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-green-700">Data-Driven Solutions</h4>
              <p className="text-sm text-gray-700">
                Real-time statistical analysis to identify opportunities, track progress, 
                and measure our impact on closing the wealth gap by 2040.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BlackCommunityStatistics;
