
import { useState } from "react";
import {
  PieChart as RechartsPieChart,
  Pie,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from "recharts";

interface PieChartComponentProps {
  data: any[];
  colors: string[];
}

const PieChartComponent = ({ data, colors }: PieChartComponentProps) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  
  const handlePieEnter = (_: any, index: number) => {
    setActiveIndex(index);
  };

  // Add debug logging to check data being received
  console.log("PieChart receiving data:", data);

  return (
    <ResponsiveContainer width="100%" height="100%">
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
          formatter={(value, name) => [`${value}`, name]}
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
    </ResponsiveContainer>
  );
};

export default PieChartComponent;
