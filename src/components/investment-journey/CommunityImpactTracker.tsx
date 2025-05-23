import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { Users, TrendingUp, DollarSign, Building, GraduationCap, Heart, Briefcase, Home } from "lucide-react";

const CommunityImpactTracker = () => {
  const overallImpactStats = [
    { title: "Total Community Investment", value: "$18.4M", change: "+23%", icon: <DollarSign className="h-6 w-6 text-green-600" /> },
    { title: "Black Businesses Funded", value: "1,247", change: "+15%", icon: <Briefcase className="h-6 w-6 text-blue-600" /> },
    { title: "Jobs Created", value: "8,930", change: "+28%", icon: <Users className="h-6 w-6 text-purple-600" /> },
    { title: "Students Supported", value: "3,456", change: "+19%", icon: <GraduationCap className="h-6 w-6 text-orange-600" /> }
  ];

  const wealthGapData = [
    { year: 2020, blackWealth: 24200, whiteWealth: 188200, gap: 164000 },
    { year: 2021, blackWealth: 26100, whiteWealth: 189800, gap: 163700 },
    { year: 2022, blackWealth: 28500, whiteWealth: 191200, gap: 162700 },
    { year: 2023, blackWealth: 31200, whiteWealth: 192100, gap: 160900 },
    { year: 2024, blackWealth: 34800, whiteWealth: 193500, gap: 158700 }
  ];

  const sectorialImpact = [
    { sector: "Technology", investment: 4200000, businesses: 89, jobs: 1247 },
    { sector: "Real Estate", investment: 6800000, businesses: 156, jobs: 2890 },
    { sector: "Education", investment: 2100000, businesses: 67, jobs: 890 },
    { sector: "Healthcare", investment: 3400000, businesses: 92, jobs: 1567 },
    { sector: "Finance", investment: 1900000, businesses: 45, jobs: 678 }
  ];

  const policeDiscriminationData = [
    { category: "Traffic Stops", blackRate: 12.3, whiteRate: 8.1, disparity: 51.9 },
    { category: "Searches", blackRate: 8.7, whiteRate: 4.2, disparity: 107.1 },
    { category: "Use of Force", blackRate: 3.2, whiteRate: 1.4, disparity: 128.6 },
    { category: "Arrests", blackRate: 15.6, whiteRate: 7.8, disparity: 100.0 }
  ];

  const educationDisparityData = [
    { metric: "High School Graduation", black: 79.6, white: 89.1, gap: 9.5 },
    { metric: "College Enrollment", black: 36.3, white: 42.1, gap: 5.8 },
    { metric: "College Completion", black: 23.0, white: 36.2, gap: 13.2 },
    { metric: "Advanced Degrees", black: 9.3, white: 14.1, gap: 4.8 }
  ];

  const employmentData = [
    { metric: "Unemployment Rate", black: 6.4, white: 3.2, ratio: 2.0 },
    { metric: "Labor Force Participation", black: 62.7, white: 63.1, ratio: 0.99 },
    { metric: "Management Positions", black: 8.3, white: 83.7, ratio: 0.1 },
    { metric: "Median Income", black: 45870, white: 70642, ratio: 0.65 }
  ];

  const housingData = [
    { metric: "Homeownership Rate", black: 42.0, white: 73.7, gap: 31.7 },
    { metric: "Median Home Value", black: 150000, white: 215000, gap: 65000 },
    { metric: "Rent Burden (>30% income)", black: 58.0, white: 47.0, gap: 11.0 },
    { metric: "Housing Discrimination Cases", black: 28.4, white: 4.2, ratio: 6.8 }
  ];

  const investmentAllocation = [
    { name: "Black Business Investment", value: 45, color: "#22c55e" },
    { name: "Education Support", value: 25, color: "#3b82f6" },
    { name: "Real Estate Development", value: 20, color: "#f59e0b" },
    { name: "Healthcare Initiatives", value: 10, color: "#ef4444" }
  ];

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Community Impact Dashboard
          </CardTitle>
          <CardDescription>
            Track the collective impact of our community investments and progress toward closing disparities
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Overall Impact Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {overallImpactStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-sm text-green-600">{stat.change} this year</p>
                </div>
                {stat.icon}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="wealth-gap" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-6">
          <TabsTrigger value="wealth-gap">Wealth Gap</TabsTrigger>
          <TabsTrigger value="education">Education</TabsTrigger>
          <TabsTrigger value="employment">Employment</TabsTrigger>
          <TabsTrigger value="housing">Housing</TabsTrigger>
          <TabsTrigger value="police">Police Data</TabsTrigger>
          <TabsTrigger value="sectors">Sectors</TabsTrigger>
        </TabsList>

        <TabsContent value="wealth-gap" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Racial Wealth Gap Progress</CardTitle>
              <CardDescription>
                Tracking progress toward closing the Black-White wealth gap by 2040
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={wealthGapData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis tickFormatter={(value) => `$${(Number(value) / 1000).toFixed(0)}k`} />
                  <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`} />
                  <Line type="monotone" dataKey="blackWealth" stroke="#22c55e" strokeWidth={3} name="Black Median Wealth" />
                  <Line type="monotone" dataKey="whiteWealth" stroke="#3b82f6" strokeWidth={3} name="White Median Wealth" />
                  <Line type="monotone" dataKey="gap" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" name="Wealth Gap" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Current Wealth Gap</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-red-600">$158,700</div>
                  <div className="text-sm text-gray-600">Median wealth difference</div>
                  <Progress value={25} className="mt-4" />
                  <div className="text-xs text-gray-500 mt-2">25% progress toward 2040 goal</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Investment Allocation</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={investmentAllocation}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {investmentAllocation.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `${value}%`} />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>2040 Projection</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">Equal</div>
                  <div className="text-sm text-gray-600">Projected wealth gap closure</div>
                  <div className="mt-4 text-xs text-gray-500">
                    Based on current investment trajectory
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="education" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5" />
                Educational Disparities
              </CardTitle>
              <CardDescription>
                Data from U.S. Census Bureau and Department of Education showing educational achievement gaps
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={educationDisparityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="metric" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="black" fill="#22c55e" name="Black Americans" />
                  <Bar dataKey="white" fill="#3b82f6" name="White Americans" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {educationDisparityData.map((item, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-4">{item.metric}</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Black Americans:</span>
                      <span className="font-medium">{item.black}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span>White Americans:</span>
                      <span className="font-medium">{item.white}%</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="font-semibold">Gap:</span>
                      <span className="font-bold text-red-600">{item.gap}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="employment" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="h-5 w-5" />
                Employment Statistics
              </CardTitle>
              <CardDescription>
                Bureau of Labor Statistics data showing employment disparities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {employmentData.map((item, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <h3 className="font-semibold mb-3">{item.metric}</h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Black Americans</div>
                        <div className="text-lg font-bold">
                          {item.metric.includes('Income') ? `$${Number(item.black).toLocaleString()}` : `${item.black}%`}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">White Americans</div>
                        <div className="text-lg font-bold">
                          {item.metric.includes('Income') ? `$${Number(item.white).toLocaleString()}` : `${item.white}%`}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Ratio</div>
                        <div className="text-lg font-bold text-red-600">{item.ratio}x</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="housing" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Home className="h-5 w-5" />
                Housing Disparities
              </CardTitle>
              <CardDescription>
                Department of Housing and Urban Development data on housing inequalities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {housingData.map((item, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <h3 className="font-semibold mb-3">{item.metric}</h3>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <div className="text-sm text-gray-600">Black Americans</div>
                        <div className="text-lg font-bold">
                          {item.metric.includes('Value') ? `$${Number(item.black).toLocaleString()}` : `${item.black}%`}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">White Americans</div>
                        <div className="text-lg font-bold">
                          {item.metric.includes('Value') ? `$${Number(item.white).toLocaleString()}` : `${item.white}%`}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-gray-600">Gap/Ratio</div>
                        <div className="text-lg font-bold text-red-600">
                          {item.gap !== undefined ? `${item.gap}${item.metric.includes('Value') ? '' : '%'}` : `${item.ratio}x`}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="police" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Police Discrimination Statistics</CardTitle>
              <CardDescription>
                Federal Bureau of Investigation and Bureau of Justice Statistics data on policing disparities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={policeDiscriminationData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="blackRate" fill="#ef4444" name="Black Americans (per 1000)" />
                  <Bar dataKey="whiteRate" fill="#3b82f6" name="White Americans (per 1000)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {policeDiscriminationData.map((item, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <h3 className="font-semibold mb-4">{item.category}</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span>Black Americans:</span>
                      <span className="font-medium">{item.blackRate} per 1000</span>
                    </div>
                    <div className="flex justify-between">
                      <span>White Americans:</span>
                      <span className="font-medium">{item.whiteRate} per 1000</span>
                    </div>
                    <div className="flex justify-between border-t pt-2">
                      <span className="font-semibold">Disparity:</span>
                      <span className="font-bold text-red-600">{item.disparity}% higher</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="sectors" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Investment Impact by Sector</CardTitle>
              <CardDescription>
                How community investments are distributed across different sectors
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={sectorialImpact}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="sector" />
                  <YAxis />
                  <Tooltip formatter={(value, name) => [
                    name === 'investment' ? `$${(Number(value) / 1000000).toFixed(1)}M` : value,
                    name === 'investment' ? 'Investment' : name === 'businesses' ? 'Businesses' : 'Jobs Created'
                  ]} />
                  <Bar dataKey="investment" fill="#22c55e" name="investment" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {sectorialImpact.map((sector, index) => (
              <Card key={index}>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-center mb-4">{sector.sector}</h3>
                  <div className="space-y-2 text-center">
                    <div>
                      <div className="text-lg font-bold text-green-600">
                        ${(Number(sector.investment) / 1000000).toFixed(1)}M
                      </div>
                      <div className="text-xs text-gray-600">Investment</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold">{sector.businesses}</div>
                      <div className="text-xs text-gray-600">Businesses</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold">{sector.jobs}</div>
                      <div className="text-xs text-gray-600">Jobs Created</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CommunityImpactTracker;
