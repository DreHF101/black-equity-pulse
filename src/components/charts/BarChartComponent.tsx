
import {
  BarChart as RechartsBarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Bar
} from "recharts";
import { ChartData } from "@/types/charts";

interface BarChartComponentProps {
  data: any[];
  colors: string[];
  chartData: ChartData;
}

const BarChartComponent = ({ data, colors, chartData }: BarChartComponentProps) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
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
    </ResponsiveContainer>
  );
};

export default BarChartComponent;
