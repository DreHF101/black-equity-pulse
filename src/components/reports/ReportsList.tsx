
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { 
  ArrowRight, 
  Calendar, 
  Download 
} from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getMockReportsData } from "@/utils/reports";
import { Report } from "@/types/reports";

interface ReportsListProps {
  activeFilter: string;
}

const ReportsList = ({ activeFilter }: ReportsListProps) => {
  const [reports, setReports] = useState<Report[]>([]);

  useEffect(() => {
    const fetchReports = async () => {
      const reportData = getMockReportsData();
      
      if (activeFilter === "all") {
        setReports(reportData);
      } else {
        setReports(reportData.filter(report => report.category === activeFilter));
      }
    };
    
    fetchReports();
  }, [activeFilter]);

  if (reports.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-xl font-medium mb-2">No reports found</h3>
        <p className="text-gray-600">Try changing your filter settings or check back later.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {reports.map((report) => (
          <Card key={report.id} className="overflow-hidden transition-all hover:shadow-md">
            <CardHeader className="bg-black text-white pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl font-bold">{report.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <Calendar className="h-4 w-4 mr-1" /> 
                {report.date}
                <Badge className="ml-2" variant={report.category === "investment" ? "default" : "outline"}>
                  {report.category}
                </Badge>
              </div>
              <CardDescription className="text-gray-600 min-h-[60px]">
                {report.description}
              </CardDescription>
            </CardContent>
            <CardFooter className="border-t bg-gray-50 flex justify-between">
              <Link to={`/reports/${report.id}`}>
                <Button variant="ghost" className="text-sm flex items-center gap-1 text-black hover:text-black/70">
                  Read report <ArrowRight size={16} />
                </Button>
              </Link>
              <Button variant="ghost" size="icon" className="text-gray-500">
                <Download size={16} />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ReportsList;
