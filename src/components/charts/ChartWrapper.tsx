
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { toast } from "sonner";
import { ReactNode } from "react";

interface ChartWrapperProps {
  title: string;
  description: string;
  chartType: "bar" | "line" | "pie";
  icon: ReactNode;
  children: ReactNode;
}

const ChartWrapper = ({ title, description, chartType, icon, children }: ChartWrapperProps) => {
  const handleDownloadChart = () => {
    toast.success("Chart data download started", {
      description: "The chart data will be downloaded as CSV shortly."
    });
  };

  return (
    <Card className="overflow-hidden shadow hover:shadow-md transition-shadow duration-300">
      <CardHeader className="flex flex-row items-center justify-between bg-gray-50 border-b">
        <div>
          <CardTitle className="text-xl font-semibold">{title}</CardTitle>
          <CardDescription className="mt-1">{description}</CardDescription>
        </div>
        <div className="flex items-center gap-3">
          {icon}
          <Button 
            variant="ghost" 
            size="sm" 
            className="ml-2 p-0 h-8 w-8"
            onClick={handleDownloadChart}
          >
            <Download className="h-4 w-4" />
            <span className="sr-only">Download data</span>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="h-[350px] w-full">
          {children}
        </div>
      </CardContent>
    </Card>
  );
};

export default ChartWrapper;
