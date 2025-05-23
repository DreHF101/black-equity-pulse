
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface InvestmentOverviewProps {
  description: string;
  minInvestment: string;
  projectedReturn: string;
  teamSize: number;
  duration: string;
}

const InvestmentOverview = ({ 
  description, 
  minInvestment, 
  projectedReturn, 
  teamSize, 
  duration 
}: InvestmentOverviewProps) => {
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Investment Overview</CardTitle>
        <CardDescription>Key details about this investment opportunity</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-gray-700 mb-6">{description}</p>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <h3 className="text-sm text-gray-500">Min Investment</h3>
            <p className="font-medium">{minInvestment}</p>
          </div>
          <div>
            <h3 className="text-sm text-gray-500">Projected Return</h3>
            <p className="font-medium">{projectedReturn}</p>
          </div>
          <div>
            <h3 className="text-sm text-gray-500">Team Size</h3>
            <p className="font-medium">{teamSize} people</p>
          </div>
          <div>
            <h3 className="text-sm text-gray-500">Duration</h3>
            <p className="font-medium">{duration}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default InvestmentOverview;
