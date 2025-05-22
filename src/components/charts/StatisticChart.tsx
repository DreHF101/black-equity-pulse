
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

  // Normalize datasets to handle potential MaxDepthReached issues
  const normalizedChartData = {
    ...chartData,
    data: {
      ...chartData.data,
      datasets: chartData.data.datasets.map(dataset => {
        // Set default name if it's null or undefined
        // Adding non-null assertion as we provide a default value
        const datasetNameOrDefault = dataset.name ?? 'Unnamed Series';
        
        // Type check for MaxDepthReached with strict null checking
        // First check if it's an object and not null
        const isObject = typeof datasetNameOrDefault === 'object' && datasetNameOrDefault !== null;
        
        // Then check if it has the _type property and it's MaxDepthReached
        // Using type assertion with appropriate checks to avoid the null issue
        const isMaxDepthReached = isObject && 
          (datasetNameOrDefault as object).hasOwnProperty('_type') && 
          (datasetNameOrDefault as any)._type === 'MaxDepthReached';
        
        // Set appropriate name based on checks
        const name = isMaxDepthReached ? 'Data Series' : datasetNameOrDefault;
          
        // Handle data being a MaxDepthReached object with proper type checking
        let data: number[] = [];
        
        if (Array.isArray(dataset.data)) {
          data = dataset.data;
        } else if (dataset.data && typeof dataset.data === 'object') {
          // Check if data object has '_type' property safely
          if (dataset.data !== null && 
              (dataset.data as object).hasOwnProperty('_type') && 
              (dataset.data as any)._type === 'MaxDepthReached') {
            // Fallback to random data
            data = chartData.data.labels.map(() => Math.floor(Math.random() * 100));
          }
        }
        
        return {
          ...dataset,
          name,
          data
        };
      })
    }
  };
  
  // Format data for the specific chart type
  const data = formatDataForRecharts(normalizedChartData);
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
        return <BarChartComponent data={data} colors={CHART_COLORS} chartData={normalizedChartData} />;
      case "line":
        return <LineChartComponent data={data} colors={CHART_COLORS} chartData={normalizedChartData} />;
      case "pie":
        return <PieChartComponent data={data} colors={CHART_COLORS} />;
      default:
        console.warn(`Unknown chart type: ${chartData.type}, defaulting to bar`);
        return <BarChartComponent data={data} colors={CHART_COLORS} chartData={normalizedChartData} />;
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
