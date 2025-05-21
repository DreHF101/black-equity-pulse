
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, LineChart as LineChartIcon, PieChart } from "lucide-react";
import { BarChart as RechartsBarChart, 
         LineChart as RechartsLineChart, 
         PieChart as RechartsPieChart,
         CartesianGrid, 
         XAxis, 
         YAxis, 
         Tooltip, 
         Legend, 
         ResponsiveContainer,
         Line,
         Bar,
         Pie,
         Cell } from "recharts";

interface ChartData {
  id: string;
  title: string;
  description: string;
  type: "bar" | "line" | "pie";
  data: {
    labels: string[];
    datasets: {
      name: string;
      data: number[];
    }[];
  };
}

interface StatisticChartProps {
  chartData: ChartData;
}

const StatisticChart = ({ chartData }: StatisticChartProps) => {
  // Transform data for recharts
  const formatDataForRecharts = () => {
    const { labels, datasets } = chartData.data;
    
    if (chartData.type === "pie") {
      // For pie charts, format data differently
      return labels.map((label, index) => ({
        name: label,
        value: datasets[0].data[index]
      }));
    }
    
    // For bar and line charts
    return labels.map((label, i) => {
      const dataPoint: Record<string, any> = { name: label };
      datasets.forEach(dataset => {
        dataPoint[dataset.name] = dataset.data[i];
      });
      return dataPoint;
    });
  };

  const data = formatDataForRecharts();
  
  // Colors for the chart
  const colors = ["#16a34a", "#2563eb", "#9333ea", "#ea580c", "#f97316", "#8b5cf6"];
  
  // Get the chart icon based on type
  const getChartIcon = () => {
    switch (chartData.type) {
      case "bar":
        return <BarChart className="h-5 w-5" />;
      case "line":
        return <LineChartIcon className="h-5 w-5" />;
      case "pie":
        return <PieChart className="h-5 w-5" />;
      default:
        return <BarChart className="h-5 w-5" />;
    }
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-row items-center justify-between bg-gray-50 border-b">
        <div>
          <CardTitle className="text-xl font-semibold">{chartData.title}</CardTitle>
          <CardDescription className="mt-1">{chartData.description}</CardDescription>
        </div>
        {getChartIcon()}
      </CardHeader>
      <CardContent className="p-6">
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            {chartData.type === "bar" ? (
              <RechartsBarChart data={data} margin={{ top: 10, right: 30, left: 20, bottom: 40 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={70} />
                <YAxis />
                <Tooltip />
                <Legend />
                {chartData.data.datasets.map((dataset, index) => (
                  <Bar 
                    key={dataset.name} 
                    dataKey={dataset.name} 
                    fill={colors[index % colors.length]} 
                  />
                ))}
              </RechartsBarChart>
            ) : chartData.type === "line" ? (
              <RechartsLineChart data={data} margin={{ top: 10, right: 30, left: 20, bottom: 40 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                {chartData.data.datasets.map((dataset, index) => (
                  <Line 
                    key={dataset.name} 
                    type="monotone" 
                    dataKey={dataset.name} 
                    stroke={colors[index % colors.length]} 
                    activeDot={{ r: 8 }} 
                  />
                ))}
              </RechartsLineChart>
            ) : (
              <RechartsPieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={120}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </RechartsPieChart>
            )}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatisticChart;
