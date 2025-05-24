
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingDown, DollarSign, Home, Briefcase } from "lucide-react";

const WealthGapAnalysis = () => {
  const wealthGapData = [
    { year: "1963", BlackWealth: 7, WhiteWealth: 100, gap: 93 },
    { year: "1983", BlackWealth: 8, WhiteWealth: 100, gap: 92 },
    { year: "2003", BlackWealth: 9, WhiteWealth: 100, gap: 91 },
    { year: "2016", BlackWealth: 10, WhiteWealth: 100, gap: 90 },
    { year: "2019", BlackWealth: 12, WhiteWealth: 100, gap: 88 },
    { year: "2023", BlackWealth: 15, WhiteWealth: 100, gap: 85 },
  ];

  const projectedData = [
    { year: "2024", current: 15, target: 20 },
    { year: "2026", current: 18, target: 30 },
    { year: "2028", current: 22, target: 40 },
    { year: "2030", current: 28, target: 50 },
    { year: "2035", current: 35, target: 70 },
    { year: "2040", current: 50, target: 100 },
  ];

  const wealthFactors = [
    { factor: "Homeownership", Black: 42, White: 73, gap: 31 },
    { factor: "Business Ownership", Black: 8, White: 15, gap: 7 },
    { factor: "Stock Market", Black: 34, White: 61, gap: 27 },
    { factor: "Retirement Savings", Black: 23, White: 65, gap: 42 },
  ];

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingDown className="h-6 w-6 text-red-600" />
            Black-White Wealth Gap: Path to 2040 Parity
          </CardTitle>
          <CardDescription>
            Comprehensive analysis of wealth disparities and our revolutionary plan to close the gap
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <TrendingDown className="h-8 w-8 mx-auto mb-2 text-red-600" />
              <p className="text-2xl font-bold text-red-600">85¢</p>
              <p className="text-sm text-gray-600">Per $1 White Wealth</p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <DollarSign className="h-8 w-8 mx-auto mb-2 text-orange-600" />
              <p className="text-2xl font-bold text-orange-600">$171k</p>
              <p className="text-sm text-gray-600">Median Black Wealth</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <Home className="h-8 w-8 mx-auto mb-2 text-purple-600" />
              <p className="text-2xl font-bold text-purple-600">31%</p>
              <p className="text-sm text-gray-600">Homeownership Gap</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <Briefcase className="h-8 w-8 mx-auto mb-2 text-green-600" />
              <p className="text-2xl font-bold text-green-600">16</p>
              <p className="text-sm text-gray-600">Years to Parity</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Historical Wealth Gap (1963-2023)</CardTitle>
            <CardDescription>
              Black wealth as percentage of White wealth over 60 years
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={wealthGapData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="BlackWealth" stroke="#ef4444" strokeWidth={3} name="Black Wealth %" />
                <Line type="monotone" dataKey="gap" stroke="#94a3b8" strokeWidth={2} name="Wealth Gap" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>2040 Wealth Parity Projection</CardTitle>
            <CardDescription>
              Our revolutionary platform's impact trajectory
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={projectedData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="current" stroke="#ef4444" strokeWidth={3} name="Current Trajectory" />
                <Line type="monotone" dataKey="target" stroke="#10b981" strokeWidth={3} name="Our Platform Target" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Wealth Building Factors</CardTitle>
            <CardDescription>
              Key areas where our platform creates investment opportunities
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={wealthFactors}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="factor" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Black" fill="#ef4444" name="Black Americans %" />
                <Bar dataKey="White" fill="#3b82f6" name="White Americans %" />
                <Bar dataKey="gap" fill="#f59e0b" name="Gap %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-green-50">
        <CardHeader>
          <CardTitle className="text-green-800">Our Revolutionary Strategy to Close the Gap by 2040</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-green-700 mb-2">Investment Platform</h4>
              <p className="text-sm text-gray-700">
                Direct community investments, crowdfunding for Black businesses, 
                and equity opportunities within our community.
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-green-700 mb-2">Financial Education</h4>
              <p className="text-sm text-gray-700">
                Comprehensive financial literacy, investment training, 
                and wealth-building education programs.
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-green-700 mb-2">Data Analytics</h4>
              <p className="text-sm text-gray-700">
                Real-time tracking of progress, identifying opportunities, 
                and measuring our collective impact on wealth building.
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-green-700 mb-2">Community Focus</h4>
              <p className="text-sm text-gray-700">
                Keeping wealth circulating within the Black community 
                through strategic investments and business support.
              </p>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-green-100 rounded-lg">
            <h4 className="font-semibold text-green-800 mb-2">Submit Ideas That Build Wealth:</h4>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-green-700">
              <li>• Black-owned business investment funds</li>
              <li>• Community development financial institutions</li>
              <li>• Real estate investment cooperatives</li>
              <li>• Financial literacy and investment education</li>
              <li>• Technology platforms for wealth building</li>
              <li>• Retirement and savings programs</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WealthGapAnalysis;
