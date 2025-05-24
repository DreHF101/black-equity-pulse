
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";

const subscriberGrowthData = [
  { quarter: "Q1 2023", subscribers: 1200 },
  { quarter: "Q2 2023", subscribers: 2400 },
  { quarter: "Q3 2023", subscribers: 3200 },
  { quarter: "Q4 2023", subscribers: 5000 },
  { quarter: "Q1 2024", subscribers: 6800 },
  { quarter: "Q2 2024", subscribers: 8500 }
];

const topicsData = [
  { name: "Investments", value: 35, color: "#10B981" },
  { name: "Education", value: 25, color: "#3B82F6" },
  { name: "Statistics", value: 20, color: "#8B5CF6" },
  { name: "Events", value: 15, color: "#F59E0B" },
  { name: "Policy", value: 5, color: "#EF4444" }
];

const engagementData = [
  { month: "Jan", openRate: 68, clickRate: 12 },
  { month: "Feb", openRate: 72, clickRate: 15 },
  { month: "Mar", openRate: 75, clickRate: 18 },
  { month: "Apr", openRate: 73, clickRate: 16 },
  { month: "May", openRate: 78, clickRate: 20 },
  { month: "Jun", openRate: 80, clickRate: 22 }
];

const NewsletterCharts = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
      {/* Subscriber Growth Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Subscriber Growth</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={subscriberGrowthData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="quarter" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="subscribers" fill="#10B981" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Most Popular Topics */}
      <Card>
        <CardHeader>
          <CardTitle>Most Popular Topics</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={topicsData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}%`}
              >
                {topicsData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Engagement Metrics */}
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Newsletter Engagement Metrics</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={engagementData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="openRate" stroke="#10B981" strokeWidth={2} name="Open Rate %" />
              <Line type="monotone" dataKey="clickRate" stroke="#3B82F6" strokeWidth={2} name="Click Rate %" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};

export default NewsletterCharts;
