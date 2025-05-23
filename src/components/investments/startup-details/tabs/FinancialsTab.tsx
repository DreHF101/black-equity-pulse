
import { FileText, ExternalLink } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { FundAllocation, Startup } from "@/types/investments";

interface FinancialsTabProps {
  startup: Startup;
}

const FinancialsTab = ({ startup }: FinancialsTabProps) => {
  const useOfFunds = startup.useOfFunds || defaultUseOfFunds;

  return (
    <div className="py-6">
      <h2 className="text-2xl font-semibold mb-6">Financial Information</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Revenue Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600 mb-1">
              {startup.revenueGrowth || "175%"}
            </div>
            <p className="text-sm text-gray-600">Year-over-year growth</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Annual Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-purple-600 mb-1">
              {startup.annualRevenue || "$850K"}
            </div>
            <p className="text-sm text-gray-600">Current annual run rate</p>
          </CardContent>
        </Card>
      </div>
      
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Use of Funds</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {useOfFunds.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium">{item.category}</span>
                  <span className="text-sm font-medium">{item.percentage}%</span>
                </div>
                <Progress value={item.percentage} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
        <h3 className="font-medium mb-4">Financial Documents</h3>
        <div className="space-y-2">
          <a 
            href="#" 
            className="flex items-center justify-between p-3 bg-white hover:bg-gray-50 border border-gray-200 rounded-lg"
          >
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-purple-600" />
              <span>Financial Projections.pdf</span>
            </div>
            <ExternalLink className="h-4 w-4 text-gray-500" />
          </a>
          <a 
            href="#" 
            className="flex items-center justify-between p-3 bg-white hover:bg-gray-50 border border-gray-200 rounded-lg"
          >
            <div className="flex items-center gap-3">
              <FileText className="h-5 w-5 text-purple-600" />
              <span>Business Plan.pdf</span>
            </div>
            <ExternalLink className="h-4 w-4 text-gray-500" />
          </a>
        </div>
      </div>
    </div>
  );
};

const defaultUseOfFunds: FundAllocation[] = [
  { category: "Product Development", percentage: 40 },
  { category: "Marketing & Sales", percentage: 30 },
  { category: "Operations", percentage: 20 },
  { category: "Legal & Compliance", percentage: 10 }
];

export default FinancialsTab;
