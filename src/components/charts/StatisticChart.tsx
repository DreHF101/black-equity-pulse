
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
  
  if (!chartData || !chartData.data) {
    console.error("Invalid chart data provided to StatisticChart");
    return (
      <div className="p-8 border rounded-md bg-gray-50 text-center text-gray-500">
        Chart data is missing or invalid
      </div>
    );
  }
  
  // Format data for the specific chart type
  const data = formatDataForRecharts(chartData);
  console.log("StatisticChart - Formatted data:", data);

  const renderChart = () => {
    if (data.length === 0) {
      return (
        <div className="h-full flex items-center justify-center text-gray-500">
          No data available for this chart
        </div>
      );
    }
    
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
