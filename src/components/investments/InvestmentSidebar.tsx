
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface InvestmentSidebarProps {
  riskLevel?: string;
  investmentType?: string;
  minInvestment: string;
  projectedReturn: string;
}

const InvestmentSidebar = ({
  riskLevel,
  investmentType,
  minInvestment,
  projectedReturn
}: InvestmentSidebarProps) => {
  return (
    <Card className="sticky top-6">
      <CardHeader>
        <CardTitle>Investment Details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {riskLevel && (
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-1">Risk Level</h3>
            <p className="font-medium">{riskLevel}</p>
          </div>
        )}
        
        {investmentType && (
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-1">Investment Type</h3>
            <p className="font-medium">{investmentType}</p>
          </div>
        )}
        
        <div>
          <h3 className="text-sm font-medium text-gray-500 mb-1">Minimum Investment</h3>
          <p className="font-medium">{minInvestment}</p>
        </div>
        
        <div>
          <h3 className="text-sm font-medium text-gray-500 mb-1">Projected Return</h3>
          <p className="font-medium">{projectedReturn}</p>
        </div>
        
        <div className="pt-4">
          <Button className="w-full bg-green-700 hover:bg-green-800">
            Invest Now
          </Button>
          
          <Button variant="outline" className="w-full mt-3">
            Schedule a Consultation
          </Button>
        </div>
        
        <div className="text-center text-sm text-gray-500 pt-2">
          <p>Questions? Contact our investment team</p>
          <p className="font-medium">invest@blackequitypulse.org</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default InvestmentSidebar;
