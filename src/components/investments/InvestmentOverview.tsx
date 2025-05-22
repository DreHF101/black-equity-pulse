
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreditCard, TrendingUp, Users, Clock } from "lucide-react";

interface InvestmentOverviewProps {
  description: string;
  minInvestment: string;
  projectedReturn: string;
  teamSize?: string;
  duration?: string;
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
      </CardHeader>
      <CardContent>
        <p className="text-gray-700 mb-6">{description}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start">
            <div className="bg-gray-100 p-2 rounded-full mr-3">
              <CreditCard className="h-5 w-5 text-gray-600" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-900">Minimum Investment</h3>
              <p className="text-gray-600">{minInvestment}</p>
            </div>
          </div>
          
          <div className="flex items-start">
            <div className="bg-gray-100 p-2 rounded-full mr-3">
              <TrendingUp className="h-5 w-5 text-gray-600" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-900">Projected Return</h3>
              <p className="text-gray-600">{projectedReturn}</p>
            </div>
          </div>
          
          {teamSize && (
            <div className="flex items-start">
              <div className="bg-gray-100 p-2 rounded-full mr-3">
                <Users className="h-5 w-5 text-gray-600" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-900">Team Size</h3>
                <p className="text-gray-600">{teamSize}</p>
              </div>
            </div>
          )}
          
          {duration && (
            <div className="flex items-start">
              <div className="bg-gray-100 p-2 rounded-full mr-3">
                <Clock className="h-5 w-5 text-gray-600" />
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-900">Investment Duration</h3>
                <p className="text-gray-600">{duration}</p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default InvestmentOverview;
