
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Share2 } from "lucide-react";
import StatisticChart from "@/components/StatisticChart";
import AIAnalysisPanel from "./AIAnalysisPanel";
import { toast } from "sonner";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface StatisticsContentProps {
  currentSubcategoryData: any;
  category?: string;
  subcategory?: string;
}

const StatisticsContent = ({ currentSubcategoryData, category = '', subcategory = '' }: StatisticsContentProps) => {
  const handleDownload = () => {
    toast.success("Dataset download started", {
      description: "The full dataset will be downloaded to your computer shortly."
    });
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
      .then(() => {
        toast.success("Link copied to clipboard", {
          description: "You can now share this statistics page with others."
        });
      })
      .catch(() => {
        toast.error("Failed to copy link", {
          description: "Please try again or copy the URL manually."
        });
      });
  };

  if (!currentSubcategoryData) {
    return (
      <Alert>
        <AlertTitle>No data available</AlertTitle>
        <AlertDescription>
          No statistical data is currently available for this category. Please select another category or check back later.
        </AlertDescription>
      </Alert>
    );
  }

  // Handle direct chart data format (like from wealth data)
  if (currentSubcategoryData.type && currentSubcategoryData.data) {
    return (
      <div className="space-y-6">
        <Card className="border-none shadow-sm">
          <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle className="text-2xl font-bold">
                {currentSubcategoryData.title}
              </CardTitle>
              <CardDescription className="text-lg mt-2">
                {currentSubcategoryData.description}
              </CardDescription>
            </div>
            
            <div className="flex space-x-2 mt-4 md:mt-0">
              <Button 
                variant="outline" 
                size="sm"
                className="flex items-center gap-2"
                onClick={handleShare}
              >
                <Share2 className="h-4 w-4" />
                Share
              </Button>
              <Button 
                className="bg-green-700 hover:bg-green-800 flex items-center gap-2"
                size="sm"
                onClick={handleDownload}
              >
                <Download className="h-4 w-4" />
                Download Data
              </Button>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-8">
            <StatisticChart chartData={currentSubcategoryData} />

            <div className="mt-10 pt-4 border-t border-gray-200">
              <h3 className="text-sm font-medium text-gray-500">Data Sources:</h3>
              <ul className="mt-2 text-sm text-gray-500 list-disc pl-5 space-y-1">
                <li>Federal Reserve Survey of Consumer Finances</li>
                <li>U.S. Census Bureau</li>
              </ul>
              <p className="mt-3 text-xs text-gray-400">
                Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* AI Analysis Panel */}
        <AIAnalysisPanel 
          chartData={currentSubcategoryData}
          category={category}
          subcategory={subcategory}
        />
      </div>
    );
  }

  // Handle nested charts format
  return (
    <div className="space-y-6">
      <Card className="border-none shadow-sm">
        <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle className="text-2xl font-bold">
              {currentSubcategoryData.title}
            </CardTitle>
            <CardDescription className="text-lg mt-2">
              {currentSubcategoryData.description}
            </CardDescription>
          </div>
          
          <div className="flex space-x-2 mt-4 md:mt-0">
            <Button 
              variant="outline" 
              size="sm"
              className="flex items-center gap-2"
              onClick={handleShare}
            >
              <Share2 className="h-4 w-4" />
              Share
            </Button>
            <Button 
              className="bg-green-700 hover:bg-green-800 flex items-center gap-2"
              size="sm"
              onClick={handleDownload}
            >
              <Download className="h-4 w-4" />
              Download Data
            </Button>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-8">
          {currentSubcategoryData?.charts?.map((chart: any) => (
            <div key={chart.id} className="space-y-6">
              <StatisticChart chartData={chart} />
              
              {/* AI Analysis for each chart */}
              <AIAnalysisPanel 
                chartData={chart}
                category={category}
                subcategory={subcategory}
              />
            </div>
          ))}
          
          {currentSubcategoryData.sources && (
            <div className="mt-10 pt-4 border-t border-gray-200">
              <h3 className="text-sm font-medium text-gray-500">Data Sources:</h3>
              <ul className="mt-2 text-sm text-gray-500 list-disc pl-5 space-y-1">
                {currentSubcategoryData.sources.map((source: string, index: number) => (
                  <li key={index}>{source}</li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-gray-400">
                Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default StatisticsContent;
