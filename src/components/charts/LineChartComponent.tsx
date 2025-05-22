
import {
  LineChart as RechartsLineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Line
} from "recharts";
import { ChartData } from "@/types/charts";

interface LineChartComponentProps {
  data: any[];
  colors: string[];
  chartData: ChartData;
}

const LineChartComponent = ({ data, colors, chartData }: LineChartComponentProps) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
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
    </ResponsiveContainer>
  );
};

export default LineChartComponent;
