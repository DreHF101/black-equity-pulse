
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

interface HealthChartsProps {
  healthScore: number;
}

const HealthCharts = ({ healthScore }: HealthChartsProps) => {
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

  return (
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
  );
};

export default HealthCharts;
