
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, Clock } from "lucide-react";
import { Startup } from "@/types/investments";

interface InvestmentSidebarProps {
  startup: Startup;
}

const InvestmentSidebar = ({ startup }: InvestmentSidebarProps) => {
  const progress = (startup.fundingRaised / startup.fundingGoal) * 100;

  return (
    <Card className="sticky top-4">
      <CardHeader>
        <CardTitle>Investment Details</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <div className="flex justify-between mb-1 text-sm">
            <span>Raised: ${startup.fundingRaised.toLocaleString()}</span>
            <span>Goal: ${startup.fundingGoal.toLocaleString()}</span>
          </div>
          <Progress value={progress} className="h-2 mb-2" />
          <div className="flex justify-between text-xs text-gray-500">
            <div className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              <span>{startup.investors} investors</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{startup.daysLeft} days left</span>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs text-gray-500">Min Investment</p>
            <p className="font-semibold">${startup.minInvestment}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Share Price</p>
            <p className="font-semibold">${startup.sharePrice}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Valuation</p>
            <p className="font-semibold">${startup.valuation.toLocaleString()}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Investment Type</p>
            <p className="font-semibold">Equity</p>
          </div>
        </div>
        
        <div className="pt-2">
          <Button 
            className="w-full bg-purple-600 hover:bg-purple-700" 
            size="lg"
            onClick={() => window.location.href = `/invest-now?projectId=${startup.id}&projectName=${encodeURIComponent(startup.name)}`}
          >
            Invest Now
          </Button>
          
          <div className="flex items-center justify-center gap-2 mt-4">
            <Button variant="outline" size="sm" className="w-full">
              Share
            </Button>
            <Button variant="outline" size="sm" className="w-full">
              Save
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default InvestmentSidebar;
