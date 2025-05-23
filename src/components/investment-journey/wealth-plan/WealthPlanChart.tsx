
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AssessmentFormData } from "../types";

interface WealthPlanChartProps {
  assessmentData: AssessmentFormData;
}

const WealthPlanChart = ({ assessmentData }: WealthPlanChartProps) => {
  const generateProjectionData = () => {
    const initialAmount = assessmentData.investmentAmount[0] || 1000;
    const annualReturn = assessmentData.riskTolerance === 'conservative' ? 0.05 : 
                        assessmentData.riskTolerance === 'moderate' ? 0.07 : 0.09;
    
    const data = [];
    const currentYear = new Date().getFullYear();
    
    for (let year = 0; year <= 20; year++) {
      const projectedValue = initialAmount * Math.pow(1 + annualReturn, year);
      data.push({
        year: currentYear + year,
        wealth: projectedValue,
        communityImpact: projectedValue * 0.1 // 10% community impact
      });
    }
    
    return data;
  };

  const data = generateProjectionData();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Wealth Growth Projection</CardTitle>
        <CardDescription>20-year wealth building trajectory</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
              <Tooltip formatter={(value) => [`$${Number(value).toLocaleString()}`, '']} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="wealth" 
                stroke="#10b981" 
                strokeWidth={3}
                name="Total Wealth"
              />
              <Line 
                type="monotone" 
                dataKey="communityImpact" 
                stroke="#3b82f6" 
                strokeWidth={2}
                name="Community Impact"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default WealthPlanChart;
