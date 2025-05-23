
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, DollarSign, Users, Target, ArrowUpRight, ArrowDownRight } from "lucide-react";

const InvestmentStatistics = () => {
  // Investment performance data
  const performanceData = [
    { month: "Jan", returns: 8.5, benchmark: 6.2 },
    { month: "Feb", returns: 12.3, benchmark: 7.1 },
    { month: "Mar", returns: 15.7, benchmark: 8.9 },
    { month: "Apr", returns: 18.2, benchmark: 9.5 },
    { month: "May", returns: 22.1, benchmark: 11.2 },
    { month: "Jun", returns: 19.8, benchmark: 10.8 }
  ];

  // Sector allocation
  const sectorData = [
    { name: "Technology", value: 35, color: "#3b82f6" },
    { name: "Real Estate", value: 25, color: "#10b981" },
    { name: "Healthcare", value: 15, color: "#f59e0b" },
    { name: "Finance", value: 12, color: "#8b5cf6" },
    { name: "Education", value: 8, color: "#ef4444" },
    { name: "Other", value: 5, color: "#6b7280" }
  ];

  // Community impact metrics
  const impactData = [
    { category: "Jobs Created", q1: 450, q2: 620, q3: 780, q4: 920 },
    { category: "Businesses Funded", q1: 12, q2: 18, q3: 25, q4: 32 },
    { category: "Students Educated", q1: 1200, q2: 1850, q3: 2400, q4: 3100 },
    { category: "Families Housed", q1: 85, q2: 140, q3: 195, q4: 260 }
  ];

  // Investment flow data
  const flowData = [
    { year: 2020, inflow: 2.1, outflow: 0.8 },
    { year: 2021, inflow: 4.2, outflow: 1.2 },
    { year: 2022, inflow: 6.8, outflow: 1.8 },
    { year: 2023, inflow: 12.4, outflow: 2.1 },
    { year: 2024, inflow: 18.7, outflow: 2.8 }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4">Investment Performance & Impact</h2>
        <p className="text-gray-600 max-w-4xl mx-auto">
          Comprehensive analytics showing how Black community investments are performing 
          financially while creating measurable social impact.
        </p>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="text-center">
          <CardContent className="pt-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              <TrendingUp className="h-8 w-8 text-green-600" />
              <ArrowUpRight className="h-4 w-4 text-green-600" />
            </div>
            <h3 className="text-3xl font-bold text-green-600">18.7%</h3>
            <p className="text-gray-600">Average Annual Return</p>
            <p className="text-xs text-green-600">+2.3% vs market</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <DollarSign className="h-8 w-8 mx-auto mb-2 text-blue-600" />
            <h3 className="text-3xl font-bold text-blue-600">$47.2M</h3>
            <p className="text-gray-600">Total Assets Under Management</p>
            <p className="text-xs text-blue-600">+156% YoY growth</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <Users className="h-8 w-8 mx-auto mb-2 text-purple-600" />
            <h3 className="text-3xl font-bold text-purple-600">12,847</h3>
            <p className="text-gray-600">Active Investors</p>
            <p className="text-xs text-purple-600">+89% new this year</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <Target className="h-8 w-8 mx-auto mb-2 text-orange-600" />
            <h3 className="text-3xl font-bold text-orange-600">94.2%</h3>
            <p className="text-gray-600">Success Rate</p>
            <p className="text-xs text-orange-600">Above industry avg</p>
          </CardContent>
        </Card>
      </div>

      {/* Performance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Investment Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Investment Performance vs Market</CardTitle>
            <CardDescription>
              6-month performance comparison showing consistent outperformance
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value}%`, "Return"]} />
                <Legend />
                <Line name="Black Community Investments" type="monotone" dataKey="returns" stroke="#10b981" strokeWidth={3} />
                <Line name="Market Benchmark" type="monotone" dataKey="benchmark" stroke="#6b7280" strokeWidth={2} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Sector Allocation */}
        <Card>
          <CardHeader>
            <CardTitle>Investment Sector Allocation</CardTitle>
            <CardDescription>
              Current portfolio distribution across key sectors
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sectorData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {sectorData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Investment Flow */}
        <Card>
          <CardHeader>
            <CardTitle>Capital Flow Trends ($ Millions)</CardTitle>
            <CardDescription>
              Investment inflows vs outflows showing growing investor confidence
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={flowData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar name="Capital Inflow" dataKey="inflow" fill="#10b981" />
                <Bar name="Capital Outflow" dataKey="outflow" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Community Impact Metrics */}
        <Card>
          <CardHeader>
            <CardTitle>Quarterly Community Impact</CardTitle>
            <CardDescription>
              Measurable social outcomes from our investment strategy
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={impactData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="category" type="category" width={120} />
                <Tooltip />
                <Legend />
                <Bar name="Q4 2024" dataKey="q4" fill="#3b82f6" />
                <Bar name="Q3 2024" dataKey="q3" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Risk Metrics */}
      <Card>
        <CardHeader>
          <CardTitle>Risk & Diversification Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <h4 className="font-semibold mb-2">Portfolio Volatility</h4>
              <div className="text-2xl font-bold text-green-600">12.4%</div>
              <p className="text-sm text-gray-600">Below market average of 16.8%</p>
            </div>
            <div className="text-center">
              <h4 className="font-semibold mb-2">Sharpe Ratio</h4>
              <div className="text-2xl font-bold text-blue-600">1.67</div>
              <p className="text-sm text-gray-600">Strong risk-adjusted returns</p>
            </div>
            <div className="text-center">
              <h4 className="font-semibold mb-2">Max Drawdown</h4>
              <div className="text-2xl font-bold text-purple-600">-8.2%</div>
              <p className="text-sm text-gray-600">Resilient during market stress</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Attribution */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Attribution</CardTitle>
          <CardDescription>
            Key factors driving investment outperformance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span>Community-focused strategy</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: "85%" }}></div>
                </div>
                <span className="text-sm font-medium">+4.2%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span>ESG integration</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: "70%" }}></div>
                </div>
                <span className="text-sm font-medium">+2.8%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span>Active management</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{ width: "60%" }}></div>
                </div>
                <span className="text-sm font-medium">+1.9%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span>Sector allocation</span>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div className="bg-orange-600 h-2 rounded-full" style={{ width: "45%" }}></div>
                </div>
                <span className="text-sm font-medium">+1.3%</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InvestmentStatistics;
