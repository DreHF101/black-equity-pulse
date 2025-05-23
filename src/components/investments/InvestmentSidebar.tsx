
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface InvestmentSidebarProps {
  riskLevel: string;
  investmentType: string;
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
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle>Investment Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="font-medium mb-2">Key Details</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Minimum Investment:</span>
              <span>{minInvestment}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Projected Return:</span>
              <span>{projectedReturn}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Investment Type:</span>
              <span>{investmentType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Risk Level:</span>
              <span>{riskLevel}</span>
            </div>
          </div>
        </div>

        <div className="pt-4">
          <Button className="w-full mb-3 bg-green-600 hover:bg-green-700" asChild>
            <Link to="/invest-now">
              Invest Now
              <ArrowRight className="h-4 w-4 ml-2" />
            </Link>
          </Button>
          
          <div className="text-center text-sm text-gray-500">
            <p>Minimum investment: {minInvestment}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default InvestmentSidebar;
