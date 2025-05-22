
import { ChartData } from "@/types/charts";
import ChartWrapper from "./ChartWrapper";
import ChartIcon from "./ChartIcon";
import BarChartComponent from "./BarChartComponent";
import LineChartComponent from "./LineChartComponent";
import PieChartComponent from "./PieChartComponent";
import { formatDataForRecharts, CHART_COLORS } from "@/utils/chartUtils";

interface StatisticChartProps {
  chartData: ChartData;
}

const StatisticChart = ({ chartData }: StatisticChartProps) => {
  // Debug logging
  console.log("StatisticChart - Rendering chart with data:", chartData);
  
  // Format data for the specific chart type
  const data = formatDataForRecharts(chartData);
  console.log("StatisticChart - Formatted data:", data);

  const renderChart = () => {
    switch (chartData.type) {
      case "bar":
        return <BarChartComponent data={data} colors={CHART_COLORS} chartData={chartData} />;
      case "line":
        return <LineChartComponent data={data} colors={CHART_COLORS} chartData={chartData} />;
      case "pie":
        return <PieChartComponent data={data} colors={CHART_COLORS} />;
      default:
        console.warn(`Unknown chart type: ${chartData.type}, defaulting to bar`);
        return <BarChartComponent data={data} colors={CHART_COLORS} chartData={chartData} />;
    }
  };

  return (
    <ChartWrapper
      title={chartData.title}
      description={chartData.description}
      chartType={chartData.type}
      icon={<ChartIcon type={chartData.type} />}
    >
      {renderChart()}
    </ChartWrapper>
  );
};

export default StatisticChart;
