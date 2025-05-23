
import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";

interface Fund {
  id: string;
  name: string;
  description: string;
  icon: ReactNode;
  color: string;
  minInvestment: string;
  returnRange: string;
  holdings: number;
  investors: number;
  type: string;
  risk: string;
  featured: boolean;
  sectors: string[];
  yieldType: string;
  ytdPerformance: string;
}

interface FundCardProps {
  fund: Fund;
}

const FundCard = ({ fund }: FundCardProps) => {
  const colorMap = {
    blue: "bg-blue-50",
    green: "bg-green-50",
    amber: "bg-amber-50",
    purple: "bg-purple-50",
    cyan: "bg-cyan-50"
  };
  
  const buttonColorMap = {
    blue: "bg-blue-600 hover:bg-blue-700",
    green: "bg-green-600 hover:bg-green-700",
    amber: "bg-amber-600 hover:bg-amber-700",
    purple: "bg-purple-600 hover:bg-purple-700",
    cyan: "bg-cyan-600 hover:bg-cyan-700"
  };
  
  const bgColor = colorMap[fund.color as keyof typeof colorMap] || "bg-gray-50";
  const buttonColor = buttonColorMap[fund.color as keyof typeof buttonColorMap] || "bg-blue-600 hover:bg-blue-700";

  return (
    <Card className="overflow-hidden h-full flex flex-col">
      <div className={`${bgColor} px-6 py-6`}>
        <div className="mb-3">
          {fund.icon}
        </div>
        <h3 className="text-xl font-bold">{fund.name}</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          <Badge variant="outline">{fund.type}</Badge>
          <Badge 
            className={`
              ${fund.risk === 'Low' ? 'bg-green-100 text-green-800' : 
                fund.risk === 'Low-Moderate' ? 'bg-blue-100 text-blue-800' : 
                fund.risk === 'Moderate' ? 'bg-yellow-100 text-yellow-800' : 
                fund.risk === 'Moderate-High' ? 'bg-orange-100 text-orange-800' : 
                'bg-red-100 text-red-800'}
            `}
          >
            {fund.risk} Risk
          </Badge>
        </div>
        <p className="text-gray-600 mt-2">{fund.description}</p>
      </div>
      <CardContent className="flex-grow pt-6">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <p className="text-sm text-gray-500">Min Investment</p>
            <p className="font-medium">{fund.minInvestment}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Target Returns</p>
            <p className="font-medium">{fund.returnRange}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">YTD Performance</p>
            <p className="font-medium">{fund.ytdPerformance}</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Investors</p>
            <p className="font-medium">{fund.investors.toLocaleString()}</p>
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-0 flex flex-col gap-2">
        <Button variant="outline" className="w-full" asChild>
          <Link to={`/fund/${fund.id}`}>
            Learn More
          </Link>
        </Button>
        <Button className={`w-full ${buttonColor} text-white`} asChild>
          <Link to={`/invest-now?fund=${fund.id}`}>
            Invest Now <ArrowRight className="ml-auto h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default FundCard;
