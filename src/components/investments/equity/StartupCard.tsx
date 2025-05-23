
import { Link } from "react-router-dom";
import { 
  Card, 
  CardContent, 
  CardFooter,
  CardHeader
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Startup } from "@/types/investments";
import { ArrowRight, Users, TrendingUp } from "lucide-react";

interface StartupCardProps {
  startup: Startup;
}

const StartupCard = ({ startup }: StartupCardProps) => {
  const progress = (startup.fundingRaised / startup.fundingGoal) * 100;
  
  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-0">
        <div className="flex justify-between items-start mb-3">
          <div className="flex items-center gap-3">
            {startup.logoUrl && (
              <img 
                src={startup.logoUrl} 
                alt={`${startup.name} logo`} 
                className="w-12 h-12 rounded-md object-contain bg-gray-100"
              />
            )}
            <div>
              <h3 className="font-bold text-lg">{startup.name}</h3>
              <p className="text-sm text-gray-500">{startup.location}</p>
            </div>
          </div>
          <Badge className={`bg-${startup.industry === 'Tech' ? 'purple' : startup.industry === 'Finance' ? 'blue' : 'green'}-100 text-${startup.industry === 'Tech' ? 'purple' : startup.industry === 'Finance' ? 'blue' : 'green'}-800`}>
            {startup.industry}
          </Badge>
        </div>
        <p className="text-sm text-gray-600">{startup.shortDescription}</p>
      </CardHeader>
      
      <CardContent className="flex-grow">
        <div className="my-4 space-y-4">
          <div className="flex justify-between mb-1 text-sm">
            <span>${startup.fundingRaised.toLocaleString()}</span>
            <span>${startup.fundingGoal.toLocaleString()}</span>
          </div>
          <Progress value={progress} className="h-2" />
          <div className="flex justify-between text-xs text-gray-500">
            <div className="flex items-center">
              <Users className="h-3 w-3 mr-1" />
              <span>{startup.investors} investors</span>
            </div>
            <div className="flex items-center">
              <TrendingUp className="h-3 w-3 mr-1" />
              <span>{startup.growthRate}% growth</span>
            </div>
          </div>
        </div>
        
        <div className="space-y-2 mt-5">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-500">Min Investment</p>
              <p className="font-medium">${startup.minInvestment}</p>
            </div>
            <div>
              <p className="text-gray-500">Share Price</p>
              <p className="font-medium">${startup.sharePrice}</p>
            </div>
            <div>
              <p className="text-gray-500">Valuation</p>
              <p className="font-medium">${startup.valuation.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-gray-500">Deadline</p>
              <p className="font-medium">{startup.deadline}</p>
            </div>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="border-t pt-4">
        <Button className="w-full bg-purple-600 hover:bg-purple-700 flex justify-between" asChild>
          <Link to={`/investments/startups/${startup.id}`}>
            <span>View Opportunity</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default StartupCard;
