
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";

const subscriberGrowthData = [
  { quarter: "Q1 2023", subscribers: 1245 },
  { quarter: "Q2 2023", subscribers: 2356 },
  { quarter: "Q3 2023", subscribers: 3489 },
  { quarter: "Q4 2023", subscribers: 5023 },
  { quarter: "Q1 2024", subscribers: 6871 },
  { quarter: "Q2 2024", subscribers: 8952 },
];

const topicsData = [
  { name: "Investments", value: 35 },
  { name: "Education", value: 25 },
  { name: "Statistics", value: 20 },
  { name: "Events", value: 15 },
  { name: "Policy", value: 5 },
];

const COLORS = ["#2e7d32", "#43a047", "#66bb6a", "#81c784", "#a5d6a7"];

const NewsletterStats = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Newsletter Impact</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Subscriber Growth</CardTitle>
            <CardDescription>
              Our community has grown significantly over the past quarters
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={subscriberGrowthData}
                margin={{
                  top: 20,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="quarter" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="subscribers" fill="#2e7d32" name="Subscribers" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Most Popular Topics</CardTitle>
            <CardDescription>
              Distribution of subscriber interests
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={topicsData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {topicsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default NewsletterStats;
