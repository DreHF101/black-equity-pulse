
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { AssessmentFormData } from "@/components/investment-journey/types";

interface ActionPlanChartsProps {
  assessmentData: AssessmentFormData;
}

const ActionPlanCharts = ({ assessmentData }: ActionPlanChartsProps) => {
  const investmentAmount = assessmentData.investmentAmount[0] || 1000;
  const monthlyInvestment = investmentAmount / 12;
  
  // Generate wealth building projection
  const generateWealthProjection = () => {
    const data = [];
    let currentValue = investmentAmount;
    const annualReturn = 0.08;
    
    for (let year = 0; year <= 20; year++) {
      if (year > 0) {
        currentValue = currentValue * (1 + annualReturn) + (monthlyInvestment * 12);
      }
      
      data.push({
        year: 2025 + year,
        personalWealth: Math.round(currentValue),
        communityImpact: Math.round(currentValue * 0.4),
        blackBusinessInvestment: Math.round(currentValue * 0.25)
      });
    }
    
    return data;
  };

  // Investment allocation breakdown
  const allocationData = [
    { name: 'Black Businesses', value: 40, amount: investmentAmount * 0.4, color: '#10b981' },
    { name: 'Community Development', value: 25, amount: investmentAmount * 0.25, color: '#3b82f6' },
    { name: 'Education Funding', value: 20, amount: investmentAmount * 0.2, color: '#8b5cf6' },
    { name: 'Housing Initiatives', value: 15, amount: investmentAmount * 0.15, color: '#f59e0b' }
  ];

  // Monthly progress tracking
  const monthlyProgressData = [
    { month: 'Month 1', emergencyFund: 25, investing: 10, education: 0, community: 0 },
    { month: 'Month 2', emergencyFund: 60, investing: 30, education: 20, community: 10 },
    { month: 'Month 3', emergencyFund: 100, investing: 50, education: 40, community: 25 },
    { month: 'Month 4', emergencyFund: 100, investing: 70, education: 60, community: 40 },
    { month: 'Month 5', emergencyFund: 100, investing: 85, education: 75, community: 60 },
    { month: 'Month 6', emergencyFund: 100, investing: 100, education: 90, community: 80 }
  ];

  const wealthProjectionData = generateWealthProjection();

  return (
    <div className="space-y-8">
      {/* Wealth Building Projection */}
      <Card>
        <CardHeader>
          <CardTitle>20-Year Wealth Building Projection</CardTitle>
          <CardDescription>
            How your ${investmentAmount.toLocaleString()} investment grows over time with consistent contributions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={wealthProjectionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
                <Tooltip 
                  formatter={(value) => [`$${Number(value).toLocaleString()}`, '']}
                  labelFormatter={(label) => `Year: ${label}`}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="personalWealth"
                  stackId="1"
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.6}
                  name="Total Wealth"
                />
                <Area
                  type="monotone"
                  dataKey="communityImpact"
                  stackId="2"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.4}
                  name="Community Impact"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Investment Allocation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Investment Allocation Breakdown</CardTitle>
            <CardDescription>
              How your ${investmentAmount.toLocaleString()} investment is distributed across community initiatives
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={allocationData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {allocationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value, name) => [
                    `${value}% ($${allocationData.find(d => d.name === name)?.amount.toLocaleString()})`, 
                    name
                  ]} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>6-Month Action Plan Progress</CardTitle>
            <CardDescription>
              Expected progress timeline for completing your action plan steps
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyProgressData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip formatter={(value) => [`${value}%`, '']} />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="emergencyFund" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    name="Emergency Fund"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="investing" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    name="Investment Setup"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="education" 
                    stroke="#8b5cf6" 
                    strokeWidth={2}
                    name="Financial Education"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="community" 
                    stroke="#f59e0b" 
                    strokeWidth={2}
                    name="Community Involvement"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Community Impact Metrics */}
      <Card>
        <CardHeader>
          <CardTitle>Expected Community Impact Metrics</CardTitle>
          <CardDescription>
            Projected community benefits from your investment over the next 5 years
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {Math.floor(investmentAmount / 5000)}
              </div>
              <div className="text-sm text-green-700">Jobs Created</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">
                {Math.floor(investmentAmount / 2000)}
              </div>
              <div className="text-sm text-blue-700">Families Helped</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {Math.floor(investmentAmount / 10000)}
              </div>
              <div className="text-sm text-purple-700">Businesses Supported</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">
                {Math.floor(investmentAmount / 1000)}
              </div>
              <div className="text-sm text-orange-700">Educational Scholarships</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ActionPlanCharts;
