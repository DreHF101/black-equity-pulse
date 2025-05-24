
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { BarChart3 } from 'lucide-react';
import StatisticChart from '@/components/charts/StatisticChart';
import { getMockDataForCategory } from '@/utils/statistics';

const DataDrivenInsights = () => {
  // Get sample statistics for display
  const crimeData = getMockDataForCategory("crime");
  const educationData = getMockDataForCategory("education");
  const wealthData = getMockDataForCategory("wealth");
  
  // Extract key charts for homepage display with better error handling
  const policeStopsChart = crimeData?.['policing-disparities']?.charts?.[0];
  
  // For education, try multiple data keys to find charts
  const educationChart = educationData?.['graduation-rates']?.charts?.[0] || 
                        educationData?.['educational-attainment']?.charts?.[0] ||
                        educationData?.['achievement-gap']?.charts?.[0];
  
  // For wealth, try multiple data keys to find charts  
  const wealthChart = wealthData?.['net-worth']?.charts?.[0] ||
                     wealthData?.['financial-assets']?.charts?.[0] ||
                     wealthData?.['debt-burden']?.charts?.[0];

  // Debug logging to help identify issues
  console.log("Homepage - Crime data:", crimeData);
  console.log("Homepage - Education data:", educationData);
  console.log("Homepage - Wealth data:", wealthData);
  console.log("Homepage - Police stops chart:", policeStopsChart);
  console.log("Homepage - Education chart:", educationChart);
  console.log("Homepage - Wealth chart:", wealthChart);

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Data-Driven Insights</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our platform provides comprehensive statistical analysis across key areas affecting the Black community.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-8">
          {policeStopsChart && (
            <div className="lg:col-span-1">
              <StatisticChart chartData={policeStopsChart} />
            </div>
          )}
          {educationChart && (
            <div className="lg:col-span-1">
              <StatisticChart chartData={educationChart} />
            </div>
          )}
          {wealthChart && (
            <div className="lg:col-span-1 xl:col-span-1">
              <StatisticChart chartData={wealthChart} />
            </div>
          )}
        </div>
        
        <div className="text-center">
          <Button asChild className="bg-blue-700 hover:bg-blue-800 text-white font-semibold">
            <Link to="/comprehensive-analytics">
              View Comprehensive Analytics <BarChart3 className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default DataDrivenInsights;
