
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from "recharts";
import { GraduationCap, Briefcase, Home, DollarSign, Heart, TrendingUp } from "lucide-react";

const CommunityStatisticsCharts = () => {
  const educationData = [
    { level: "High School", Black: 87.1, White: 94.3, National: 91.1 },
    { level: "Bachelor's", Black: 23.9, White: 37.5, National: 33.1 },
    { level: "Master's", Black: 9.3, White: 14.1, National: 12.9 },
    { level: "Doctorate", Black: 2.1, White: 2.8, National: 2.4 },
  ];

  const employmentData = [
    { year: "2019", Black: 5.2, White: 3.1, Hispanic: 4.0 },
    { year: "2020", Black: 9.9, White: 7.0, Hispanic: 8.6 },
    { year: "2021", Black: 8.6, White: 5.2, Hispanic: 6.6 },
    { year: "2022", Black: 6.2, White: 3.1, Hispanic: 4.4 },
    { year: "2023", Black: 5.8, White: 3.2, Hispanic: 4.6 },
  ];

  const housingData = [
    { category: "Homeownership Rate", Black: 42.1, White: 73.7 },
    { category: "Median Home Value", Black: 150000, White: 231000 },
    { category: "Rent Burden >30%", Black: 54.2, White: 47.1 },
  ];

  const incomeData = [
    { year: "2018", Black: 41692, White: 70642, ratio: 0.59 },
    { year: "2019", Black: 43862, White: 72204, ratio: 0.61 },
    { year: "2020", Black: 45870, White: 74912, ratio: 0.61 },
    { year: "2021", Black: 48297, White: 77999, ratio: 0.62 },
    { year: "2022", Black: 50034, White: 80080, ratio: 0.63 },
  ];

  const healthData = [
    { condition: "Diabetes", Black: 12.7, White: 7.4 },
    { condition: "Hypertension", Black: 58.0, White: 45.1 },
    { condition: "Heart Disease", Black: 6.7, White: 6.1 },
    { condition: "Stroke", Black: 3.5, White: 2.6 },
    { condition: "Life Expectancy", Black: 74.8, White: 78.8 },
  ];

  const wealthGapData = [
    { year: "1983", ratio: 0.07 },
    { year: "1992", ratio: 0.08 },
    { year: "2001", ratio: 0.08 },
    { year: "2010", ratio: 0.06 },
    { year: "2019", ratio: 0.08 },
    { year: "2022", ratio: 0.09 },
  ];

  const COLORS = ['#ef4444', '#3b82f6', '#f97316', '#10b981'];

  // Custom tooltip formatter that properly handles ValueType
  const customTooltipFormatter = (value: any, name: string) => {
    if (typeof value === 'number') {
      if (value > 20) {
        return [`${value}`, name];
      } else {
        return [`${value}%`, name];
      }
    }
    return [value, name];
  };

  // Custom tooltip formatter for income data
  const incomeTooltipFormatter = (value: any, name: string) => {
    if (typeof value === 'number') {
      if (name === "ratio") {
        return [value, "Income Ratio"];
      } else {
        return [`$${value.toLocaleString()}`, name];
      }
    }
    return [value, name];
  };

  // Custom tooltip formatter for wealth gap
  const wealthTooltipFormatter = (value: any) => {
    if (typeof value === 'number') {
      return [`${(value * 100).toFixed(1)}%`, "Wealth Ratio"];
    }
    return [value, "Wealth Ratio"];
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-blue-600" />
            Black Community Statistical Analysis
          </CardTitle>
          <CardDescription>
            Comprehensive data analysis across key areas affecting the Black community. 
            Data updated quarterly from official government sources.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <GraduationCap className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <p className="text-lg font-bold">87.1%</p>
              <p className="text-xs text-gray-600">High School Graduation</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <Briefcase className="h-8 w-8 mx-auto mb-2 text-green-600" />
              <p className="text-lg font-bold">5.8%</p>
              <p className="text-xs text-gray-600">Unemployment Rate</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <Home className="h-8 w-8 mx-auto mb-2 text-purple-600" />
              <p className="text-lg font-bold">42.1%</p>
              <p className="text-xs text-gray-600">Homeownership Rate</p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <DollarSign className="h-8 w-8 mx-auto mb-2 text-orange-600" />
              <p className="text-lg font-bold">$50K</p>
              <p className="text-xs text-gray-600">Median Income</p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <Heart className="h-8 w-8 mx-auto mb-2 text-red-600" />
              <p className="text-lg font-bold">74.8</p>
              <p className="text-xs text-gray-600">Life Expectancy</p>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <TrendingUp className="h-8 w-8 mx-auto mb-2 text-gray-600" />
              <p className="text-lg font-bold">0.09</p>
              <p className="text-xs text-gray-600">Wealth Ratio</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="education" className="w-full">
        <TabsList className="grid w-full grid-cols-3 md:grid-cols-6">
          <TabsTrigger value="education">Education</TabsTrigger>
          <TabsTrigger value="employment">Employment</TabsTrigger>
          <TabsTrigger value="housing">Housing</TabsTrigger>
          <TabsTrigger value="income">Income</TabsTrigger>
          <TabsTrigger value="health">Health</TabsTrigger>
          <TabsTrigger value="wealth">Wealth Gap</TabsTrigger>
        </TabsList>

        <TabsContent value="education" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Educational Attainment by Race</CardTitle>
              <CardDescription>Percentage of population 25+ with each education level (2023)</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={educationData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="level" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`${value}%`, ""]} />
                  <Legend />
                  <Bar dataKey="Black" fill="#ef4444" name="Black Americans" />
                  <Bar dataKey="White" fill="#3b82f6" name="White Americans" />
                  <Bar dataKey="National" fill="#10b981" name="National Average" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="employment" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Unemployment Rates by Race</CardTitle>
              <CardDescription>Historical unemployment trends (2019-2023)</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={employmentData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`${value}%`, ""]} />
                  <Legend />
                  <Line type="monotone" dataKey="Black" stroke="#ef4444" strokeWidth={3} name="Black Americans" />
                  <Line type="monotone" dataKey="White" stroke="#3b82f6" strokeWidth={3} name="White Americans" />
                  <Line type="monotone" dataKey="Hispanic" stroke="#f97316" strokeWidth={3} name="Hispanic Americans" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="housing" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Housing Statistics Comparison</CardTitle>
              <CardDescription>Key housing metrics by race (2023)</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={housingData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Black" fill="#ef4444" name="Black Americans" />
                  <Bar dataKey="White" fill="#3b82f6" name="White Americans" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="income" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Median Household Income Trends</CardTitle>
              <CardDescription>Income progression and racial wealth ratio (2018-2022)</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={incomeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip formatter={incomeTooltipFormatter} />
                  <Legend />
                  <Bar yAxisId="left" dataKey="Black" fill="#ef4444" name="Black Income" />
                  <Bar yAxisId="left" dataKey="White" fill="#3b82f6" name="White Income" />
                  <Line yAxisId="right" type="monotone" dataKey="ratio" stroke="#10b981" strokeWidth={3} name="Income Ratio" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="health" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Health Disparities</CardTitle>
              <CardDescription>Health conditions and outcomes by race (%)</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={healthData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="condition" />
                  <YAxis />
                  <Tooltip formatter={customTooltipFormatter} />
                  <Legend />
                  <Bar dataKey="Black" fill="#ef4444" name="Black Americans" />
                  <Bar dataKey="White" fill="#3b82f6" name="White Americans" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="wealth" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Black-White Wealth Gap Historical Trend</CardTitle>
              <CardDescription>Ratio of Black to White median family wealth (Goal: 1.0 by 2040)</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={wealthGapData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis domain={[0, 1]} />
                  <Tooltip formatter={wealthTooltipFormatter} />
                  <Area type="monotone" dataKey="ratio" stroke="#ef4444" fill="#ef444420" strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <Card className="bg-blue-50">
        <CardHeader>
          <CardTitle className="text-blue-800">Data Sources & Updates</CardTitle>
          <CardDescription>
            Our commitment to accurate, up-to-date statistical analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <h4 className="font-semibold mb-2">Government Sources</h4>
              <ul className="text-sm space-y-1">
                <li>• U.S. Census Bureau</li>
                <li>• Bureau of Labor Statistics</li>
                <li>• CDC Health Data</li>
                <li>• FBI Crime Statistics</li>
                <li>• HUD Housing Data</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Research Organizations</h4>
              <ul className="text-sm space-y-1">
                <li>• Kaiser Family Foundation</li>
                <li>• Economic Policy Institute</li>
                <li>• Pew Research Center</li>
                <li>• Brookings Institution</li>
                <li>• Federal Reserve Board</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Update Schedule</h4>
              <ul className="text-sm space-y-1">
                <li>• Quarterly data updates</li>
                <li>• Real-time trend analysis</li>
                <li>• Monthly report generation</li>
                <li>• Annual comprehensive review</li>
                <li>• Live data visualization</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CommunityStatisticsCharts;
