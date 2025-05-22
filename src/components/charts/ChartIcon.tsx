
import { BarChart, LineChart as LineChartIcon, PieChart } from "lucide-react";

interface ChartIconProps {
  type: "bar" | "line" | "pie";
  className?: string;
}

const ChartIcon = ({ type, className = "h-5 w-5" }: ChartIconProps) => {
  switch (type) {
    case "bar":
      return <BarChart className={className} />;
    case "line":
      return <LineChartIcon className={className} />;
    case "pie":
      return <PieChart className={className} />;
    default:
      return <BarChart className={className} />;
  }
};

export default ChartIcon;
