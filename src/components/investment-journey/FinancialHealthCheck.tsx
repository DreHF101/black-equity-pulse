import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { DollarSign, TrendingUp, AlertTriangle, CheckCircle, PiggyBank, CreditCard, RefreshCw, User } from "lucide-react";
import { AssessmentFormData } from "./types";
import { generateMockFinancialData, MockFinancialData } from "./utils/mockDataGenerator";

interface FinancialHealthCheckProps {
  assessmentData: AssessmentFormData | null;
  onComplete?: () => void;
}

const FinancialHealthCheck = ({ assessmentData, onComplete }: FinancialHealthCheckProps) => {
  const [financialData, setFinancialData] = useState<MockFinancialData>({
    monthlyIncome: "",
    monthlyExpenses: "",
    savings: "",
    debt: "",
    emergencyFund: "",
    creditScore: ""
  });

  const [healthScore, setHealthScore] = useState(0);
  const [isCalculated, setIsCalculated] = useState(false);

  // Generate mock data when assessment data is available
  useEffect(() => {
    if (assessmentData) {
      const mockData = generateMockFinancialData(assessmentData);
      setFinancialData(mockData);
    }
  }, [assessmentData]);

  const handleRefreshData = () => {
    if (assessmentData) {
      const mockData = generateMockFinancialData(assessmentData);
      setFinancialData(mockData);
      // Keep the score visible but allow recalculation
    }
  };

  const handleRecalculate = () => {
    // Only reset the calculation state when explicitly recalculating
    setHealthScore(0);
    setIsCalculated(false);
  };

  const calculateHealthScore = () => {
    let score = 0;
    const income = parseFloat(financialData.monthlyIncome) || 0;
    const expenses = parseFloat(financialData.monthlyExpenses) || 0;
    const savings = parseFloat(financialData.savings) || 0;
    const debt = parseFloat(financialData.debt) || 0;
    const emergency = parseFloat(financialData.emergencyFund) || 0;
    const credit = parseFloat(financialData.creditScore) || 0;

    // Income vs Expenses (25 points)
    if (income > expenses) score += 25;
    else if (income * 0.9 > expenses) score += 15;
    else if (income * 0.8 > expenses) score += 10;

    // Savings rate (25 points)
    const savingsRate = savings / income;
    if (savingsRate >= 0.2) score += 25;
    else if (savingsRate >= 0.15) score += 20;
    else if (savingsRate >= 0.1) score += 15;
    else if (savingsRate >= 0.05) score += 10;

    // Debt to income ratio (25 points)
    const debtRatio = debt / income;
    if (debtRatio <= 0.1) score += 25;
    else if (debtRatio <= 0.2) score += 20;
    else if (debtRatio <= 0.3) score += 15;
    else if (debtRatio <= 0.4) score += 10;

    // Emergency fund (15 points)
    const emergencyMonths = emergency / expenses;
    if (emergencyMonths >= 6) score += 15;
    else if (emergencyMonths >= 3) score += 10;
    else if (emergencyMonths >= 1) score += 5;

    // Credit score (10 points)
    if (credit >= 750) score += 10;
    else if (credit >= 700) score += 8;
    else if (credit >= 650) score += 6;
    else if (credit >= 600) score += 4;

    setHealthScore(score);
    setIsCalculated(true);
    
    if (onComplete && score > 0) {
      onComplete();
    }
  };

  const expenseBreakdown = [
    { name: "Housing", value: 35, color: "#8884d8" },
    { name: "Transportation", value: 15, color: "#82ca9d" },
    { name: "Food", value: 12, color: "#ffc658" },
    { name: "Healthcare", value: 8, color: "#ff7300" },
    { name: "Savings", value: 20, color: "#00ff00" },
    { name: "Other", value: 10, color: "#ff0000" }
  ];

  const benchmarkData = [
    { category: "Your Score", score: healthScore },
    { category: "Average", score: 65 },
    { category: "Excellent", score: 85 }
  ];

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Good";
    if (score >= 40) return "Fair";
    return "Needs Improvement";
  };

  return (
    <div className="space-y-8">
      {assessmentData && (
        <Card className="border-green-200 bg-green-50/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-green-600" />
              Your Investment Profile Summary
            </CardTitle>
            <CardDescription>
              Based on your assessment: {assessmentData.age} years old, {assessmentData.income} income, {assessmentData.investmentExperience} experience
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PiggyBank className="h-5 w-5" />
            Financial Health Assessment
            {assessmentData && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefreshData}
                className="ml-auto"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh Mock Data
              </Button>
            )}
          </CardTitle>
          <CardDescription>
            {assessmentData 
              ? "Pre-populated with mock data based on your assessment. You can modify values or refresh for new mock data."
              : "Let's evaluate your current financial situation to provide personalized investment recommendations"
            }
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="monthlyIncome">Monthly Income</Label>
              <Input
                id="monthlyIncome"
                type="number"
                placeholder="5000"
                value={financialData.monthlyIncome}
                onChange={(e) => setFinancialData(prev => ({ ...prev, monthlyIncome: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="monthlyExpenses">Monthly Expenses</Label>
              <Input
                id="monthlyExpenses"
                type="number"
                placeholder="3500"
                value={financialData.monthlyExpenses}
                onChange={(e) => setFinancialData(prev => ({ ...prev, monthlyExpenses: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="savings">Current Savings</Label>
              <Input
                id="savings"
                type="number"
                placeholder="15000"
                value={financialData.savings}
                onChange={(e) => setFinancialData(prev => ({ ...prev, savings: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="debt">Total Debt</Label>
              <Input
                id="debt"
                type="number"
                placeholder="25000"
                value={financialData.debt}
                onChange={(e) => setFinancialData(prev => ({ ...prev, debt: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="emergencyFund">Emergency Fund</Label>
              <Input
                id="emergencyFund"
                type="number"
                placeholder="10000"
                value={financialData.emergencyFund}
                onChange={(e) => setFinancialData(prev => ({ ...prev, emergencyFund: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="creditScore">Credit Score</Label>
              <Input
                id="creditScore"
                type="number"
                placeholder="720"
                value={financialData.creditScore}
                onChange={(e) => setFinancialData(prev => ({ ...prev, creditScore: e.target.value }))}
              />
            </div>
          </div>
          
          <div className="flex gap-4">
            <Button onClick={calculateHealthScore} className="flex-1">
              {isCalculated ? 'Calculate Financial Health Score' : 'Calculate Financial Health Score'}
            </Button>
            {isCalculated && (
              <Button onClick={handleRecalculate} variant="outline" className="flex-1">
                Recalculate Financial Health Score
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {isCalculated && healthScore > 0 && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Overall Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className={`text-4xl font-bold ${getScoreColor(healthScore)}`}>
                    {healthScore}
                  </div>
                  <div className="text-sm text-gray-600 mb-4">out of 100</div>
                  <Badge variant={healthScore >= 80 ? "default" : healthScore >= 60 ? "secondary" : "destructive"}>
                    {getScoreLabel(healthScore)}
                  </Badge>
                  <Progress value={healthScore} className="mt-4" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recommended Investment Amount</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    ${Math.max(100, Math.min(2000, (parseFloat(financialData.monthlyIncome) || 0) * 0.1)).toLocaleString()}
                  </div>
                  <div className="text-sm text-gray-600">Monthly investment capacity</div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Investment Readiness</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    {healthScore >= 60 ? (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-yellow-600" />
                    )}
                    <span className="text-sm">
                      {healthScore >= 60 ? "Ready to invest" : "Build emergency fund first"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {(parseFloat(financialData.debt) || 0) / (parseFloat(financialData.monthlyIncome) || 1) <= 0.3 ? (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                    )}
                    <span className="text-sm">
                      {(parseFloat(financialData.debt) || 0) / (parseFloat(financialData.monthlyIncome) || 1) <= 0.3 
                        ? "Debt levels manageable" 
                        : "Consider debt reduction"}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Recommended Budget Allocation</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={expenseBreakdown}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, value }) => `${name} ${value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {expenseBreakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Financial Health Benchmark</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={benchmarkData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="score" fill="#8884d8" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
};

export default FinancialHealthCheck;
