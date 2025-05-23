
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { Target, TrendingUp, Calendar, DollarSign, Users, CheckCircle } from "lucide-react";

const WealthBuildingPlan = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState("10years");

  const wealthProjectionData = [
    { year: 2024, conservative: 1000, moderate: 1000, aggressive: 1000 },
    { year: 2025, conservative: 1060, moderate: 1080, aggressive: 1120 },
    { year: 2026, conservative: 1124, moderate: 1166, aggressive: 1254 },
    { year: 2027, conservative: 1191, moderate: 1260, aggressive: 1405 },
    { year: 2028, conservative: 1262, moderate: 1360, aggressive: 1573 },
    { year: 2029, conservative: 1337, moderate: 1469, aggressive: 1762 },
    { year: 2030, conservative: 1417, moderate: 1586, aggressive: 1974 },
    { year: 2034, conservative: 1594, moderate: 2074, aggressive: 3105 },
    { year: 2040, conservative: 1791, moderate: 2713, aggressive: 6192 }
  ];

  const milestones = [
    { 
      id: 1, 
      title: "Emergency Fund Established", 
      description: "Build 3-6 months of expenses in savings", 
      target: 15000, 
      current: 8000, 
      timeframe: "6 months",
      status: "in-progress"
    },
    { 
      id: 2, 
      title: "First Investment Portfolio", 
      description: "Start investing in diversified Black-owned businesses", 
      target: 5000, 
      current: 1000, 
      timeframe: "1 year",
      status: "in-progress"
    },
    { 
      id: 3, 
      title: "Retirement Fund Goal", 
      description: "Build substantial retirement savings", 
      target: 100000, 
      current: 5000, 
      timeframe: "10 years",
      status: "planned"
    },
    { 
      id: 4, 
      title: "Wealth Gap Contribution", 
      description: "Contribute to closing the racial wealth gap", 
      target: 250000, 
      current: 25000, 
      timeframe: "By 2040",
      status: "planned"
    }
  ];

  const monthlyContributions = [
    { month: "Jan", amount: 500 },
    { month: "Feb", amount: 520 },
    { month: "Mar", amount: 480 },
    { month: "Apr", amount: 550 },
    { month: "May", amount: 500 },
    { month: "Jun", amount: 600 }
  ];

  const communityImpactData = [
    { category: "Black Business Investment", percentage: 45, amount: 22500 },
    { category: "Education Support", percentage: 25, amount: 12500 },
    { category: "Real Estate Development", percentage: 20, amount: 10000 },
    { category: "Healthcare Initiatives", percentage: 10, amount: 5000 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "bg-green-100 text-green-800";
      case "in-progress": return "bg-blue-100 text-blue-800";
      case "planned": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Your Personalized Wealth Building Plan
          </CardTitle>
          <CardDescription>
            A strategic roadmap to build wealth while contributing to Black community empowerment by 2040
          </CardDescription>
        </CardHeader>
      </Card>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="projections">Projections</TabsTrigger>
          <TabsTrigger value="milestones">Milestones</TabsTrigger>
          <TabsTrigger value="impact">Community Impact</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5" />
                  Current Wealth
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">$25,000</div>
                <div className="text-sm text-gray-600">Total net worth</div>
                <Progress value={15} className="mt-2" />
                <div className="text-xs text-gray-500 mt-1">15% of 2040 goal</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Monthly Growth
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">$520</div>
                <div className="text-sm text-gray-600">Average monthly investment</div>
                <div className="text-xs text-green-600 mt-1">+4% from last month</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Time to Goal
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">15 years</div>
                <div className="text-sm text-gray-600">To wealth gap closure contribution</div>
                <div className="text-xs text-blue-600 mt-1">On track for 2040</div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Monthly Investment Tracking</CardTitle>
              <CardDescription>Your consistent investment contributions over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyContributions}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`$${value}`, 'Investment']} />
                  <Bar dataKey="amount" fill="#22c55e" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="projections" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Wealth Growth Projections</CardTitle>
              <CardDescription>
                Projected wealth growth based on different investment strategies
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={wealthProjectionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis tickFormatter={(value) => `$${value.toLocaleString()}`} />
                  <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, '']} />
                  <Line type="monotone" dataKey="conservative" stroke="#22c55e" strokeWidth={2} name="Conservative" />
                  <Line type="monotone" dataKey="moderate" stroke="#3b82f6" strokeWidth={2} name="Moderate" />
                  <Line type="monotone" dataKey="aggressive" stroke="#ef4444" strokeWidth={2} name="Aggressive" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Conservative Strategy</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Expected Return:</span>
                    <span className="font-medium">6%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Risk Level:</span>
                    <Badge className="bg-green-100 text-green-800">Low</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>2040 Value:</span>
                    <span className="font-bold">$1,791</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Moderate Strategy</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Expected Return:</span>
                    <span className="font-medium">8%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Risk Level:</span>
                    <Badge className="bg-yellow-100 text-yellow-800">Medium</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>2040 Value:</span>
                    <span className="font-bold text-blue-600">$2,713</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Aggressive Strategy</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Expected Return:</span>
                    <span className="font-medium">12%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Risk Level:</span>
                    <Badge className="bg-red-100 text-red-800">High</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>2040 Value:</span>
                    <span className="font-bold text-red-600">$6,192</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="milestones" className="space-y-6">
          <div className="space-y-4">
            {milestones.map((milestone) => (
              <Card key={milestone.id}>
                <CardContent className="pt-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-semibold">{milestone.title}</h3>
                      <p className="text-sm text-gray-600">{milestone.description}</p>
                    </div>
                    <Badge className={getStatusColor(milestone.status)}>
                      {milestone.status.replace('-', ' ')}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>${milestone.current.toLocaleString()} / ${milestone.target.toLocaleString()}</span>
                    </div>
                    <Progress value={(milestone.current / milestone.target) * 100} />
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>{Math.round((milestone.current / milestone.target) * 100)}% complete</span>
                      <span>Target: {milestone.timeframe}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="impact" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Your Community Impact Allocation
              </CardTitle>
              <CardDescription>
                How your investments contribute to Black community empowerment
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {communityImpactData.map((item, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between">
                      <span className="font-medium">{item.category}</span>
                      <span className="text-sm text-gray-600">${item.amount.toLocaleString()}</span>
                    </div>
                    <Progress value={item.percentage} />
                    <div className="text-xs text-gray-500">{item.percentage}% of portfolio</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Projected Community Impact by 2040</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Jobs Created:</span>
                    <span className="font-bold">127</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Businesses Funded:</span>
                    <span className="font-bold">23</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Students Supported:</span>
                    <span className="font-bold">89</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Community Wealth Created:</span>
                    <span className="font-bold text-green-600">$1.2M</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Wealth Gap Contribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">0.003%</div>
                  <div className="text-sm text-gray-600 mb-4">
                    Your contribution to closing the wealth gap
                  </div>
                  <div className="text-xs text-gray-500">
                    Part of the collective effort to achieve wealth equality by 2040
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <div className="bg-green-50 border border-green-200 rounded-lg p-6">
        <div className="flex items-start gap-3">
          <CheckCircle className="h-6 w-6 text-green-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-green-800 mb-2">Ready to Start Your Journey?</h3>
            <p className="text-green-700 mb-4">
              Your personalized wealth building plan is ready. Take the first step towards financial freedom 
              and community empowerment.
            </p>
            <div className="flex gap-3">
              <Button className="bg-green-600 hover:bg-green-700">
                Start Investing Now
              </Button>
              <Button variant="outline">
                Download Your Plan
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WealthBuildingPlan;
