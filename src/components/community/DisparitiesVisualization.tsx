
import StatisticChart from "@/components/charts/StatisticChart";
import { getMockCrimeData, getMockDataForCategory } from "@/utils/statistics";
import { ChartData } from "@/types/charts";

const DisparitiesVisualization = () => {
  // Use getMockDataForCategory to get the crime data
  const crimeData = getMockDataForCategory("crime");
  // Find the police stops chart in the flattened charts array from getMockCrimeData
  const policeStopsChart = getMockCrimeData().charts?.find(chart => chart.title?.includes("Police Stops")) as ChartData | undefined;
  
  return (
    <div className="mb-16">
      <h3 className="text-2xl font-bold mb-4">Addressing Systemic Disparities</h3>
      <p className="mb-6 text-gray-600">
        Our community works to highlight and address disparities like those evident in policing practices.
        By understanding these inequities, we can advocate for meaningful reform and build community-based solutions.
      </p>
      
      {policeStopsChart && (
        <div className="mb-6">
          <StatisticChart chartData={policeStopsChart} />
        </div>
      )}
      
      <div className="bg-amber-50 border-l-4 border-amber-500 p-6 text-amber-800">
        <h4 className="font-bold mb-2">Taking Action Together</h4>
        <p>
          As a community, we're identifying solutions through collective action, policy advocacy, 
          education, and economic empowerment. Join our forums and events to get involved.
        </p>
      </div>
    </div>
  );
};

export default DisparitiesVisualization;
