
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Users, Home, GraduationCap, Briefcase, Heart, TrendingUp } from "lucide-react";

const CommunityImpactMetrics = () => {
  // Jobs created data
  const jobsData = [
    { sector: "Technology", jobs: 1240, avgSalary: 85000 },
    { sector: "Healthcare", jobs: 890, avgSalary: 68000 },
    { sector: "Education", jobs: 650, avgSalary: 55000 },
    { sector: "Finance", jobs: 420, avgSalary: 78000 },
    { sector: "Real Estate", jobs: 380, avgSalary: 62000 },
    { sector: "Retail", jobs: 320, avgSalary: 45000 }
  ];

  // Community wealth data over time
  const wealthData = [
    { year: 2020, medianWealth: 24100, homeownership: 44.1, businessOwnership: 3.2 },
    { year: 2021, medianWealth: 26800, homeownership: 44.8, businessOwnership: 3.6 },
    { year: 2022, medianWealth: 29200, homeownership: 45.3, businessOwnership: 4.1 },
    { year: 2023, medianWealth: 32100, homeownership: 46.2, businessOwnership: 4.7 },
    { year: 2024, medianWealth: 35600, homeownership: 47.1, businessOwnership: 5.3 }
  ];

  // Education impact
  const educationData = [
    { program: "Financial Literacy", participants: 4200, completion: 87 },
    { program: "Entrepreneurship", participants: 1800, completion: 92 },
    { program: "Digital Skills", participants: 2600, completion: 85 },
    { program: "Investment Basics", participants: 3400, completion: 89 },
    { program: "Credit Building", participants: 2100, completion: 91 }
  ];

  // Geographic impact
  const geoData = [
    { region: "Atlanta Metro", businesses: 45, investment: 8.2 },
    { region: "Chicago South", businesses: 38, investment: 6.8 },
    { region: "DC/Baltimore", businesses: 32, investment: 5.9 },
    { region: "Houston", businesses: 28, investment: 4.7 },
    { region: "Detroit", businesses: 25, investment: 4.2 },
    { region: "Oakland/SF", businesses: 22, investment: 3.8 }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4">Community Impact Metrics</h2>
        <p className="text-gray-600 max-w-4xl mx-auto">
          Measuring the real-world impact of our investments on Black communities across 
          economic, educational, and social indicators.
        </p>
      </div>

      {/* Impact Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card className="text-center">
          <CardContent className="pt-6">
            <Briefcase className="h-8 w-8 mx-auto mb-2 text-blue-600" />
            <h3 className="text-2xl font-bold text-blue-600">3,900</h3>
            <p className="text-sm text-gray-600">Jobs Created</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <Home className="h-8 w-8 mx-auto mb-2 text-green-600" />
            <h3 className="text-2xl font-bold text-green-600">1,240</h3>
            <p className="text-sm text-gray-600">Families Housed</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <GraduationCap className="h-8 w-8 mx-auto mb-2 text-purple-600" />
            <h3 className="text-2xl font-bold text-purple-600">14,100</h3>
            <p className="text-sm text-gray-600">Students Educated</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <Users className="h-8 w-8 mx-auto mb-2 text-orange-600" />
            <h3 className="text-2xl font-bold text-orange-600">190</h3>
            <p className="text-sm text-gray-600">Businesses Funded</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <Heart className="h-8 w-8 mx-auto mb-2 text-red-600" />
            <h3 className="text-2xl font-bold text-red-600">8,500</h3>
            <p className="text-sm text-gray-600">Health Services</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <TrendingUp className="h-8 w-8 mx-auto mb-2 text-emerald-600" />
            <h3 className="text-2xl font-bold text-emerald-600">47.8%</h3>
            <p className="text-sm text-gray-600">Wealth Increase</p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Impact Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Jobs Created by Sector */}
        <Card>
          <CardHeader>
            <CardTitle>Jobs Created by Sector</CardTitle>
            <CardDescription>
              Employment opportunities generated through community investments
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={jobsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="sector" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Bar name="Jobs Created" dataKey="jobs" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Community Wealth Growth */}
        <Card>
          <CardHeader>
            <CardTitle>Community Wealth Growth</CardTitle>
            <CardDescription>
              Median household wealth increase in targeted communities
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={wealthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, "Median Wealth"]} />
                <Legend />
                <Line name="Median Wealth" type="monotone" dataKey="medianWealth" stroke="#10b981" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Education Program Impact */}
        <Card>
          <CardHeader>
            <CardTitle>Education Program Participation</CardTitle>
            <CardDescription>
              Financial and entrepreneurship education program outcomes
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={educationData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="program" type="category" width={120} />
                <Tooltip />
                <Bar name="Participants" dataKey="participants" fill="#8b5cf6" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Geographic Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Geographic Impact Distribution</CardTitle>
            <CardDescription>
              Investment and business creation across major metropolitan areas
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={geoData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="region" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar name="Businesses" dataKey="businesses" fill="#f59e0b" />
                <Bar name="Investment ($M)" dataKey="investment" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Long-term Outcomes */}
      <Card>
        <CardHeader>
          <CardTitle>Long-term Community Outcomes</CardTitle>
          <CardDescription>
            Measuring sustainable change in Black communities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Economic Indicators</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Homeownership Rate</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: "78%" }}></div>
                    </div>
                    <span className="text-sm font-medium">47.1%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Business Ownership</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: "65%" }}></div>
                    </div>
                    <span className="text-sm font-medium">5.3%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Financial Literacy</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{ width: "72%" }}></div>
                    </div>
                    <span className="text-sm font-medium">72%</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Social Impact</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Community Engagement</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div className="bg-orange-600 h-2 rounded-full" style={{ width: "84%" }}></div>
                    </div>
                    <span className="text-sm font-medium">84%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Youth Programs</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div className="bg-red-600 h-2 rounded-full" style={{ width: "91%" }}></div>
                    </div>
                    <span className="text-sm font-medium">91%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">Health Access</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div className="bg-emerald-600 h-2 rounded-full" style={{ width: "76%" }}></div>
                    </div>
                    <span className="text-sm font-medium">76%</span>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Educational Outcomes</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm">High School Graduation</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div className="bg-indigo-600 h-2 rounded-full" style={{ width: "88%" }}></div>
                    </div>
                    <span className="text-sm font-medium">88%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">College Enrollment</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div className="bg-pink-600 h-2 rounded-full" style={{ width: "67%" }}></div>
                    </div>
                    <span className="text-sm font-medium">67%</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">STEM Participation</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div className="bg-cyan-600 h-2 rounded-full" style={{ width: "45%" }}></div>
                    </div>
                    <span className="text-sm font-medium">45%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CommunityImpactMetrics;
