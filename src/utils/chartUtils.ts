
// Format data for recharts from our chart data structure
export const formatDataForRecharts = (chartData: any) => {
  if (!chartData || !chartData.data || !chartData.data.labels || !chartData.data.datasets) {
    console.error("Invalid chart data structure:", chartData);
    return [];
  }
  
  const { labels, datasets } = chartData.data;
  
  if (chartData.type === "pie") {
    // For pie charts, format data as expected by recharts
    return labels.map((label: string, index: number) => {
      // Handle possible undefined dataset
      if (!datasets[0] || !datasets[0].data) {
        console.warn("Invalid dataset structure for pie chart");
        return { name: label, value: 0 };
      }
      
      // Handle the case where the data property might be a MaxDepthReached object
      const dataValue = datasets[0].data[index];
      // Safely check for _type property
      const value = typeof dataValue === 'object' && dataValue !== null && 
                   '_type' in (dataValue as any) && (dataValue as any)._type === 'MaxDepthReached' 
        ? 0 
        : dataValue;
        
      return {
        name: label,
        value: value
      };
    });
  }
  
  // For bar and line charts
  return labels.map((label: string, i: number) => {
    const dataPoint: Record<string, any> = { name: label };
    datasets.forEach((dataset: any) => {
      let datasetName = dataset.name || `Series ${i}`;
      
      // Handle the case where name might be a MaxDepthReached object
      if (datasetName && typeof datasetName === 'object' && datasetName !== null && 
          '_type' in (datasetName as any) && (datasetName as any)._type === 'MaxDepthReached') {
        datasetName = `Series ${i}`;
      }
      
      // Handle the case where data might be a MaxDepthReached object
      if (dataset && datasetName && dataset.data) {
        const dataValue = dataset.data[i];
        dataPoint[datasetName] = typeof dataValue === 'object' && dataValue !== null && 
                              '_type' in (dataValue as any) && (dataValue as any)._type === 'MaxDepthReached' 
          ? 0 
          : dataValue;
      }
    });
    return dataPoint;
  });
};

// Colors for the chart
export const CHART_COLORS = [
  "#16a34a", "#2563eb", "#9333ea", "#ea580c", 
  "#f97316", "#8b5cf6", "#0891b2", "#db2777",
  "#059669", "#4f46e5", "#c026d3", "#e11d48"
];
