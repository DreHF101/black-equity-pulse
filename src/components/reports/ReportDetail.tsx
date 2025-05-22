
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Download, Share2, Calendar, FileText, ChartBar, ChartPie } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import StatisticChart from "@/components/charts/StatisticChart";
import { getReportById } from "@/utils/reports";
import { Report } from "@/types/reports";

interface ReportDetailProps {
  reportId: string;
}

const ReportDetail = ({ reportId }: ReportDetailProps) => {
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchReport = async () => {
      try {
        setLoading(true);
        const reportData = getReportById(reportId);
        setReport(reportData);
      } catch (error) {
        console.error("Error fetching report:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchReport();
  }, [reportId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-700"></div>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="text-center py-12">
        <h3 className="text-xl font-medium mb-2">Report not found</h3>
        <p className="text-gray-600 mb-4">The report you're looking for doesn't exist or has been removed.</p>
        <Button onClick={() => navigate("/reports")}>
          Back to reports
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
        <Button 
          variant="ghost" 
          onClick={() => navigate("/reports")}
          className="self-start flex items-center gap-1"
        >
          <ArrowLeft size={16} /> Back to reports
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-1">
            <Share2 size={16} /> Share
          </Button>
          <Button variant="outline" className="flex items-center gap-1">
            <Download size={16} /> Download
          </Button>
        </div>
      </div>

      <div className="bg-white border rounded-lg overflow-hidden">
        <div className="p-6 border-b">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Badge>{report.category}</Badge>
            <span className="text-gray-500 flex items-center">
              <Calendar className="mr-1 h-4 w-4" /> {report.date}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">{report.title}</h1>
          <p className="text-gray-600">{report.description}</p>
        </div>

        <Tabs defaultValue="summary" className="p-6">
          <TabsList className="mb-4">
            <TabsTrigger value="summary" className="flex items-center gap-1">
              <FileText size={16} /> Summary
            </TabsTrigger>
            <TabsTrigger value="data" className="flex items-center gap-1">
              <ChartBar size={16} /> Data & Analysis
            </TabsTrigger>
            <TabsTrigger value="recommendations" className="flex items-center gap-1">
              <ChartPie size={16} /> Recommendations
            </TabsTrigger>
          </TabsList>

          <TabsContent value="summary">
            <div className="prose max-w-none">
              <p className="mb-4">
                This report analyzes current trends in wealth distribution within the Black community, 
                highlighting key opportunities for investment growth and wealth circulation.
              </p>
              <h3 className="text-xl font-semibold mt-6 mb-3">Key Findings</h3>
              <ul className="list-disc pl-5 space-y-2 mb-6">
                <li>Black business ownership has increased by 8% since 2020, presenting new investment opportunities</li>
                <li>Community reinvestment programs show 3x greater returns than general market investments</li>
                <li>Targeted education initiatives have increased financial literacy rates by 12% in underserved communities</li>
                <li>Collective investment pools have enabled 5,000+ new homeowners in predominantly Black neighborhoods</li>
              </ul>
              
              {report.charts && report.charts.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-xl font-semibold mb-4">Key Statistics</h3>
                  <div className="mt-4">
                    <StatisticChart chartData={report.charts[0]} />
                  </div>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="data">
            <div className="space-y-6">
              {report.charts && report.charts.slice(1).map((chart, index) => (
                <div key={`chart-${index}`} className="mb-8">
                  <StatisticChart chartData={chart} />
                </div>
              ))}
              
              <div className="mt-8">
                <h3 className="text-xl font-semibold mb-4">Data Tables</h3>
                <div className="border rounded-md">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Year</TableHead>
                        <TableHead>Black Business Growth</TableHead>
                        <TableHead>Investment Return Rate</TableHead>
                        <TableHead>Wealth Gap Reduction</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>2020</TableCell>
                        <TableCell>3.2%</TableCell>
                        <TableCell>5.7%</TableCell>
                        <TableCell>1.2%</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>2021</TableCell>
                        <TableCell>4.5%</TableCell>
                        <TableCell>6.3%</TableCell>
                        <TableCell>1.8%</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>2022</TableCell>
                        <TableCell>6.1%</TableCell>
                        <TableCell>7.2%</TableCell>
                        <TableCell>2.3%</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>2023</TableCell>
                        <TableCell>8.0%</TableCell>
                        <TableCell>8.5%</TableCell>
                        <TableCell>3.1%</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="recommendations">
            <div className="prose max-w-none">
              <h3 className="text-xl font-semibold mb-4">Strategic Recommendations</h3>
              <p className="mb-4">
                Based on our analysis, we recommend the following strategies to accelerate wealth 
                building within the Black community:
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="p-4 bg-green-50 border-l-4 border-green-500 rounded">
                  <h4 className="font-semibold">Increase Community Investment Funds</h4>
                  <p className="text-sm">
                    Establish neighborhood-focused investment pools that allow for smaller minimum investments
                    while providing competitive returns. This approach has shown a 30% higher participation rate.
                  </p>
                </div>
                
                <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                  <h4 className="font-semibold">Expand Small Business Support Networks</h4>
                  <p className="text-sm">
                    Develop mentorship programs pairing established Black entrepreneurs with startups, reducing
                    first-year failure rates by up to 60% in pilot communities.
                  </p>
                </div>
                
                <div className="p-4 bg-purple-50 border-l-4 border-purple-500 rounded">
                  <h4 className="font-semibold">Create Educational Pathways</h4>
                  <p className="text-sm">
                    Invest in financial literacy programs focused on investment strategies, with a particular
                    emphasis on digital access for underserved areas.
                  </p>
                </div>
              </div>
              
              <h3 className="text-xl font-semibold mt-6 mb-3">Implementation Timeline</h3>
              <p className="mb-6">
                We recommend a phased approach to implementing these strategies over the next 24 months:
              </p>
              
              <div className="relative overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Phase</TableHead>
                      <TableHead>Focus Area</TableHead>
                      <TableHead>Timeframe</TableHead>
                      <TableHead>Expected Outcome</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>Phase 1</TableCell>
                      <TableCell>Financial Education</TableCell>
                      <TableCell>Q3 2025 - Q4 2025</TableCell>
                      <TableCell>15% increase in community financial literacy</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Phase 2</TableCell>
                      <TableCell>Investment Pool Creation</TableCell>
                      <TableCell>Q1 2026 - Q2 2026</TableCell>
                      <TableCell>$10M in community investment funds</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>Phase 3</TableCell>
                      <TableCell>Business Support Network</TableCell>
                      <TableCell>Q3 2026 - Q4 2026</TableCell>
                      <TableCell>500+ businesses receiving mentorship</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ReportDetail;
