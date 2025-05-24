
import { useState } from "react";
import { useParams } from "react-router-dom";
import { 
  FileText,
  Filter,
  ChartPie,
  BookOpen,
  Download
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ReportsList from "@/components/reports/ReportsList";
import ReportDetail from "@/components/reports/ReportDetail";
import ReportFilter from "@/components/reports/ReportFilter";
import StatisticChart from "@/components/StatisticChart";
import { Link } from "react-router-dom";

const Reports = () => {
  const { reportId } = useParams<{ reportId?: string }>();
  const [activeTab, setActiveTab] = useState<string>("all");
  
  // Chart data for wealth gap projection
  const wealthGapChartData = {
    id: "wealth-gap-chart",
    title: "Black-White Wealth Gap Projection",
    description: "Projected wealth gap between Black and White households through 2040",
    type: "line" as const,
    data: {
      labels: ["2000", "2005", "2010", "2015", "2020", "2025", "2030", "2035", "2040"],
      datasets: [
        {
          name: "Wealth Gap (Current Trend)",
          data: [7, 8, 10, 11, 12, 13, 14, 15, 16]
        },
        {
          name: "Wealth Gap (With Intervention)",
          data: [7, 8, 10, 11, 10, 8, 6, 3, 1]
        }
      ]
    }
  };

  // Chart data for investment distribution
  const investmentChartData = {
    id: "investment-chart",
    title: "Investment Distribution",
    description: "Distribution of investments across various sectors in the Black community",
    type: "pie" as const,
    data: {
      labels: ["Real Estate", "Business", "Education", "Stocks", "Bonds", "Other"],
      datasets: [
        {
          name: "Percentage",
          data: [35, 25, 15, 12, 8, 5]
        }
      ]
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-green-700 mb-2">Community Investment Reports</h1>
        <p className="text-gray-600 max-w-3xl">
          Data-driven reports on Black community wealth, investment opportunities, and progress toward closing the wealth gap by 2040.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        <aside className="w-full lg:w-64 space-y-6">
          <ReportFilter onFilterChange={(tab) => setActiveTab(tab)} activeFilter={activeTab} />
          
          <div className="bg-green-50 border border-green-100 rounded-lg p-4">
            <h3 className="text-green-700 font-medium flex items-center gap-2 mb-2">
              <BookOpen size={18} />
              Resource Center
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              Access educational materials on investment strategies and wealth building.
            </p>
            <Button variant="outline" className="w-full text-green-700 border-green-200 hover:bg-green-100" asChild>
              <Link to="/investments?tab=education">
                Browse Resources
              </Link>
            </Button>
          </div>
          
          <div className="bg-gray-50 border rounded-lg p-4">
            <h3 className="font-medium flex items-center gap-2 mb-2">
              <Download size={18} />
              Download Center
            </h3>
            <p className="text-sm text-gray-600 mb-3">
              Download reports in PDF format for offline reading and sharing.
            </p>
            <Button variant="outline" className="w-full">
              View Downloads
            </Button>
          </div>
        </aside>
        
        <main className="flex-1">
          <Tabs defaultValue="reports" className="w-full">
            <TabsList className="mb-6">
              <TabsTrigger value="reports" className="flex items-center gap-1">
                <FileText size={16} /> Reports
              </TabsTrigger>
              <TabsTrigger value="statistics" className="flex items-center gap-1">
                <ChartPie size={16} /> Statistics
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="reports">
              {reportId ? (
                <ReportDetail reportId={reportId} />
              ) : (
                <ReportsList activeFilter={activeTab} />
              )}
            </TabsContent>
            
            <TabsContent value="statistics">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="border rounded-lg p-6 bg-white shadow-sm">
                  <h3 className="text-xl font-semibold mb-4">Black-White Wealth Gap Projection</h3>
                  <div className="h-64">
                    <StatisticChart chartData={wealthGapChartData} />
                  </div>
                </div>
                
                <div className="border rounded-lg p-6 bg-white shadow-sm">
                  <h3 className="text-xl font-semibold mb-4">Investment Distribution</h3>
                  <div className="h-64">
                    <StatisticChart chartData={investmentChartData} />
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
};

export default Reports;
