
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingDown, TrendingUp, DollarSign, Home, GraduationCap, Briefcase } from "lucide-react";

const WealthGapAnalysis = () => {
  // Historical wealth gap data
  const wealthGapTrend = [
    { year: 1990, whiteWealth: 100000, blackWealth: 9000, ratio: 11.1 },
    { year: 2000, whiteWealth: 121000, blackWealth: 11000, ratio: 11.0 },
    { year: 2010, whiteWealth: 139000, blackWealth: 12000, ratio: 11.6 },
    { year: 2020, whiteWealth: 184000, blackWealth: 23000, ratio: 8.0 },
    { year: 2024, whiteWealth: 206000, blackWealth: 35600, ratio: 5.8 }
  ];

  // Wealth gap projection with investment
  const projectionData = [
    { year: 2024, withoutInvestment: 35600, withInvestment: 35600 },
    { year: 2026, withoutInvestment: 38200, withInvestment: 45800 },
    { year: 2028, withoutInvestment: 41100, withInvestment: 58400 },
    { year: 2030, withoutInvestment: 44200, withInvestment: 74600 },
    { year: 2032, withoutInvestment: 47600, withInvestment: 95300 },
    { year: 2034, withoutInvestment: 51200, withInvestment: 121800 },
    { year: 2036, withoutInvestment: 55100, withInvestment: 155600 },
    { year: 2038, withoutInvestment: 59300, withInvestment: 198700 },
    { year: 2040, withoutInvestment: 63800, withInvestment: 254200 }
  ];

  // Asset composition comparison
  const assetData = [
    { category: "Primary Residence", white: 45, black: 52, target: 48 },
    { category: "Financial Assets", white: 35, black: 18, target: 32 },
    { category: "Business Equity", white: 12, black: 8, target: 15 },
    { category: "Other Real Estate", white: 8, black: 22, target: 5 }
  ];

  // Income vs wealth comparison
  const incomeWealthData = [
    { metric: "Income Ratio", current: 0.71, target: 0.85 },
    { metric: "Wealth Ratio", current: 0.17, target: 0.65 },
    { metric: "Homeownership", current: 0.62, target: 0.78 },
    { metric: "Business Ownership", current: 0.45, target: 0.72 }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4">Wealth Gap Analysis & Projections</h2>
        <p className="text-gray-600 max-w-4xl mx-auto">
          Comprehensive analysis of the Black-White wealth gap with projections showing 
          how strategic community investment can dramatically close this disparity by 2040.
        </p>
      </div>

      {/* Current State Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="text-center border-red-200">
          <CardContent className="pt-6">
            <TrendingDown className="h-8 w-8 mx-auto mb-2 text-red-600" />
            <h3 className="text-2xl font-bold text-red-600">5.8:1</h3>
            <p className="text-sm text-gray-600">Current Wealth Ratio</p>
            <p className="text-xs text-red-600">White:Black median wealth</p>
          </CardContent>
        </Card>
        <Card className="text-center border-orange-200">
          <CardContent className="pt-6">
            <Home className="h-8 w-8 mx-auto mb-2 text-orange-600" />
            <h3 className="text-2xl font-bold text-orange-600">73% vs 45%</h3>
            <p className="text-sm text-gray-600">Homeownership Gap</p>
            <p className="text-xs text-orange-600">28 percentage point gap</p>
          </CardContent>
        </Card>
        <Card className="text-center border-blue-200">
          <CardContent className="pt-6">
            <Briefcase className="h-8 w-8 mx-auto mb-2 text-blue-600" />
            <h3 className="text-2xl font-bold text-blue-600">13% vs 4%</h3>
            <p className="text-sm text-gray-600">Business Ownership</p>
            <p className="text-xs text-blue-600">9 percentage point gap</p>
          </CardContent>
        </Card>
        <Card className="text-center border-green-200">
          <CardContent className="pt-6">
            <TrendingUp className="h-8 w-8 mx-auto mb-2 text-green-600" />
            <h3 className="text-2xl font-bold text-green-600">1:1</h3>
            <p className="text-sm text-gray-600">2040 Target Ratio</p>
            <p className="text-xs text-green-600">Through strategic investment</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Analysis Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Historical Wealth Gap */}
        <Card>
          <CardHeader>
            <CardTitle>Historical Wealth Gap Trends</CardTitle>
            <CardDescription>
              Black vs White median household wealth over three decades
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={wealthGapTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, "Median Wealth"]} />
                <Legend />
                <Line name="White Median Wealth" type="monotone" dataKey="whiteWealth" stroke="#3b82f6" strokeWidth={2} />
                <Line name="Black Median Wealth" type="monotone" dataKey="blackWealth" stroke="#dc2626" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Wealth Gap Projection */}
        <Card>
          <CardHeader>
            <CardTitle>Wealth Gap Closure Projection</CardTitle>
            <CardDescription>
              Black median wealth projection with and without strategic investment
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={projectionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, "Median Wealth"]} />
                <Legend />
                <Line name="Without Investment" type="monotone" dataKey="withoutInvestment" stroke="#dc2626" strokeWidth={2} strokeDasharray="5 5" />
                <Line name="With Strategic Investment" type="monotone" dataKey="withInvestment" stroke="#10b981" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Asset Composition */}
        <Card>
          <CardHeader>
            <CardTitle>Asset Portfolio Composition</CardTitle>
            <CardDescription>
              Current vs target asset allocation for Black households
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={assetData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar name="White Households" dataKey="white" fill="#3b82f6" />
                <Bar name="Black Households (Current)" dataKey="black" fill="#dc2626" />
                <Bar name="Black Households (Target)" dataKey="target" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Progress Metrics */}
        <Card>
          <CardHeader>
            <CardTitle>Progress Toward Wealth Equity</CardTitle>
            <CardDescription>
              Current position vs 2040 targets across key metrics
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <div className="space-y-6 pt-4">
              {incomeWealthData.map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{item.metric}</span>
                    <span className="text-sm text-gray-600">
                      {(item.current * 100).toFixed(0)}% → {(item.target * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="relative">
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-red-400 h-3 rounded-full transition-all duration-500" 
                        style={{ width: `${item.current * 100}%` }}
                      ></div>
                      <div 
                        className="absolute top-0 bg-green-600 h-3 rounded-full opacity-30" 
                        style={{ width: `${item.target * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Investment Strategy Impact */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50">
        <CardHeader>
          <CardTitle className="text-green-800">Strategic Investment Impact Analysis</CardTitle>
          <CardDescription className="text-green-700">
            How targeted investments can accelerate wealth gap closure
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold mb-4 text-green-800">Key Investment Drivers</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Homeownership Programs</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-green-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: "85%" }}></div>
                    </div>
                    <span className="text-sm font-medium">+28%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Business Investment</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-green-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: "92%" }}></div>
                    </div>
                    <span className="text-sm font-medium">+31%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Financial Education</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-green-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: "78%" }}></div>
                    </div>
                    <span className="text-sm font-medium">+22%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Investment Access</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-green-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: "95%" }}></div>
                    </div>
                    <span className="text-sm font-medium">+35%</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-green-800">Projected Outcomes by 2040</h4>
              <div className="space-y-4">
                <div className="bg-white rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">Median Wealth Ratio</span>
                    <span className="text-2xl font-bold text-green-600">1:1.2</span>
                  </div>
                  <p className="text-sm text-gray-600">Near-complete wealth gap closure</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">Black Median Wealth</span>
                    <span className="text-2xl font-bold text-green-600">$254K</span>
                  </div>
                  <p className="text-sm text-gray-600">614% increase from current levels</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium">Economic Impact</span>
                    <span className="text-2xl font-bold text-green-600">$1.3T</span>
                  </div>
                  <p className="text-sm text-gray-600">Additional wealth circulating in Black communities</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WealthGapAnalysis;
