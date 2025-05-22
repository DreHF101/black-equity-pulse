
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import StatisticChart from "@/components/charts/StatisticChart";
import { getMockCrimeData } from "@/utils/statistics";
import { ChartData } from "@/types/charts";

const ForumCommunityStats = () => {
  // Get mock data for crime statistics with flattened charts structure
  const crimeData = getMockCrimeData();
  
  // Find relevant charts for police statistics using the flattened charts array
  const policeStopsChart = crimeData.charts?.find(chart => 
    chart.title?.includes("Police Stops")
  ) as ChartData | undefined;
  
  const arrestRatesChart = crimeData.charts?.find(chart => 
    chart.title?.includes("Arrest Rates")
  ) as ChartData | undefined;
  
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Police Interaction Disparities</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-6 text-gray-600">
            Statistical analysis shows significant racial disparities in police interactions, 
            with Black individuals being more likely to be stopped, searched, and arrested than 
            white individuals, even when controlling for neighborhood and offense factors.
          </p>
          
          {policeStopsChart && (
            <div className="mb-6">
              <StatisticChart chartData={policeStopsChart} />
            </div>
          )}
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Arrest Rate Disparities</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="mb-6 text-gray-600">
            Analysis of arrest data reveals significant disparities in arrest rates, 
            particularly for non-violent and drug-related offenses, despite similar rates 
            of infraction across racial groups.
          </p>
          
          {arrestRatesChart && (
            <div className="mb-6">
              <StatisticChart chartData={arrestRatesChart} />
            </div>
          )}
          
          <div className="bg-amber-50 border-l-4 border-amber-500 p-4 text-amber-800 mt-4">
            <h4 className="font-bold mb-2">Community Advocacy Impact</h4>
            <p>
              Communities that have implemented civilian oversight boards and comprehensive 
              police reform measures have seen up to 35% reduction in disparities and improved 
              community-police relations.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ForumCommunityStats;
