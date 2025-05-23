
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from "recharts";

const WealthGapImpact = () => {
  const fundingGapData = [
    { name: "White Founders", value: 87, color: "#94a3b8" },
    { name: "Asian Founders", value: 9, color: "#c084fc" },
    { name: "Latino Founders", value: 2.1, color: "#34d399" },
    { name: "Black Founders", value: 1.2, color: "#8b5cf6" },
  ];

  const wealthGrowthData = [
    { year: '2022', blackGrowth: 10, whiteGrowth: 15 },
    { year: '2023', blackGrowth: 15, whiteGrowth: 18 },
    { year: '2024', blackGrowth: 25, whiteGrowth: 20 },
    { year: 'Projected 2025', blackGrowth: 40, whiteGrowth: 22 },
    { year: 'Projected 2026', blackGrowth: 60, whiteGrowth: 25 },
  ];

  const equityStats = [
    { title: "Current Black-owned startup funding gap", value: "$4.5B" },
    { title: "Projected funding increase by 2030", value: "300%" },
    { title: "Number of Black entrepreneurs funded", value: "1,240+" },
    { title: "Jobs created in Black communities", value: "7,500+" },
  ];

  const COLORS = ["#8b5cf6", "#94a3b8", "#34d399", "#c084fc"];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold mb-2">Wealth Gap Impact</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          By investing in Black-owned startups, you're directly helping to close the wealth gap and 
          create sustainable economic opportunities within the Black community.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {equityStats.map((stat, index) => (
          <Card key={index} className="text-center">
            <CardHeader className="pb-2">
              <CardTitle className="text-3xl font-bold text-purple-600">{stat.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">{stat.title}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Venture Capital Funding by Founder Race</CardTitle>
          <CardDescription>
            Black founders receive just 1.2% of venture capital funding despite making up 13% of the US population
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={fundingGapData}
                  cx="50%"
                  cy="50%"
                  labelLine={true}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="value"
                  nameKey="name"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                >
                  {fundingGapData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Wealth Growth Rate Comparison</CardTitle>
          <CardDescription>
            Our platform is helping accelerate Black wealth growth to outpace the national average
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={wealthGrowthData}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis label={{ value: 'Growth %', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="blackGrowth" name="Black Wealth Growth %" fill="#8b5cf6" />
                <Bar dataKey="whiteGrowth" name="White Wealth Growth %" fill="#94a3b8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WealthGapImpact;
