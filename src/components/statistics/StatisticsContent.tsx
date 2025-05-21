
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, Share2 } from "lucide-react";
import StatisticChart from "@/components/StatisticChart";
import { toast } from "sonner";

interface StatisticsContentProps {
  currentSubcategoryData: {
    title: string;
    description: string;
    charts: any[];
  } | null;
}

const StatisticsContent = ({ currentSubcategoryData }: StatisticsContentProps) => {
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

  if (!currentSubcategoryData) return null;

  return (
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
        {currentSubcategoryData?.charts.map((chart: any) => (
          <StatisticChart 
            key={chart.id}
            chartData={chart}
          />
        ))}
      </CardContent>
    </Card>
  );
};

export default StatisticsContent;
