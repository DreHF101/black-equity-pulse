
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, LineChart as LineChartIcon, PieChart, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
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
import { useState } from "react";
import { toast } from "sonner";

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
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  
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

  const handleDownloadChart = () => {
    toast.success("Chart data download started", {
      description: "The chart data will be downloaded as CSV shortly."
    });
  };

  const handlePieEnter = (data: any, index: number) => {
    setActiveIndex(index);
  };

  return (
    <Card className="overflow-hidden shadow hover:shadow-md transition-shadow duration-300">
      <CardHeader className="flex flex-row items-center justify-between bg-gray-50 border-b">
        <div>
          <CardTitle className="text-xl font-semibold">{chartData.title}</CardTitle>
          <CardDescription className="mt-1">{chartData.description}</CardDescription>
        </div>
        <div className="flex items-center gap-3">
          {getChartIcon()}
          <Button 
            variant="ghost" 
            size="sm" 
            className="ml-2 p-0 h-8 w-8"
            onClick={handleDownloadChart}
          >
            <Download className="h-4 w-4" />
            <span className="sr-only">Download data</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            {chartData.type === "bar" ? (
              <RechartsBarChart data={data} margin={{ top: 10, right: 30, left: 20, bottom: 40 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis 
                  dataKey="name" 
                  angle={-45} 
                  textAnchor="end" 
                  height={70} 
                  tick={{ fill: '#666', fontSize: 12 }}
                  tickLine={{ stroke: '#ccc' }}
                />
                <YAxis 
                  tick={{ fill: '#666', fontSize: 12 }}
                  tickLine={{ stroke: '#ccc' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    borderRadius: '6px',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                    border: '1px solid #eaeaea'
                  }}
                />
                <Legend 
                  wrapperStyle={{ paddingTop: 10 }}
                  formatter={(value) => <span style={{ color: '#666', fontSize: 12 }}>{value}</span>}
                />
                {chartData.data.datasets.map((dataset, index) => (
                  <Bar 
                    key={dataset.name} 
                    name={dataset.name}
                    dataKey={dataset.name} 
                    fill={colors[index % colors.length]} 
                    radius={[4, 4, 0, 0]}
                  />
                ))}
              </RechartsBarChart>
            ) : chartData.type === "line" ? (
              <RechartsLineChart data={data} margin={{ top: 10, right: 30, left: 20, bottom: 40 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis 
                  dataKey="name" 
                  tick={{ fill: '#666', fontSize: 12 }}
                  tickLine={{ stroke: '#ccc' }}
                />
                <YAxis 
                  tick={{ fill: '#666', fontSize: 12 }}
                  tickLine={{ stroke: '#ccc' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    borderRadius: '6px',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                    border: '1px solid #eaeaea'
                  }}
                />
                <Legend 
                  wrapperStyle={{ paddingTop: 10 }}
                  formatter={(value) => <span style={{ color: '#666', fontSize: 12 }}>{value}</span>}
                />
                {chartData.data.datasets.map((dataset, index) => (
                  <Line 
                    key={dataset.name} 
                    name={dataset.name}
                    type="monotone" 
                    dataKey={dataset.name} 
                    stroke={colors[index % colors.length]} 
                    activeDot={{ r: 8 }} 
                    strokeWidth={2}
                    dot={{ stroke: colors[index % colors.length], strokeWidth: 2, fill: '#fff', r: 4 }}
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
                  onMouseEnter={handlePieEnter}
                >
                  {data.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={colors[index % colors.length]} 
                      stroke={index === activeIndex ? '#fff' : '#fff'}
                      strokeWidth={index === activeIndex ? 2 : 1}
                      style={{
                        filter: index === activeIndex ? 'drop-shadow(0px 0px 8px rgba(0, 0, 0, 0.3))' : 'none',
                        cursor: 'pointer'
                      }}
                    />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                    borderRadius: '6px',
                    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                    border: '1px solid #eaeaea'
                  }}
                />
                <Legend 
                  formatter={(value) => <span style={{ color: '#666', fontSize: 12 }}>{value}</span>}
                />
              </RechartsPieChart>
            )}
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatisticChart;
