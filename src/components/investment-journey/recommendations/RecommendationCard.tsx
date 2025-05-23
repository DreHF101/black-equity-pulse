
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Users } from "lucide-react";
import { RecommendationItem } from "./recommendationsData";

interface RecommendationCardProps {
  recommendation: RecommendationItem;
}

const RecommendationCard = ({ recommendation }: RecommendationCardProps) => {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Low": return "bg-green-100 text-green-800";
      case "Conservative": return "bg-green-100 text-green-800";
      case "Moderate": return "bg-yellow-100 text-yellow-800";
      case "High": return "bg-orange-100 text-orange-800";
      case "Aggressive": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex justify-between items-start">
          <div className="flex items-start gap-3">
            {recommendation.icon}
            <div>
              <CardTitle className="text-lg">{recommendation.title}</CardTitle>
              <CardDescription>{recommendation.description}</CardDescription>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-green-600">{recommendation.matchScore}%</div>
            <div className="text-sm text-gray-600">Match</div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div>
            <div className="text-sm text-gray-600">Category</div>
            <div className="font-medium">{recommendation.category}</div>
          </div>
          <div>
            <div className="text-sm text-gray-600">Risk Level</div>
            <Badge className={getRiskColor(recommendation.riskLevel)}>{recommendation.riskLevel}</Badge>
          </div>
          <div>
            <div className="text-sm text-gray-600">Expected Return</div>
            <div className="font-medium">{recommendation.expectedReturn}</div>
          </div>
          <div>
            <div className="text-sm text-gray-600">Min Investment</div>
            <div className="font-medium">{recommendation.minInvestment}</div>
          </div>
        </div>

        <div className="mb-4">
          <div className="text-sm text-gray-600 mb-2">Why this matches you:</div>
          <ul className="list-disc list-inside space-y-1">
            {recommendation.reasons.map((reason, index) => (
              <li key={index} className="text-sm">{reason}</li>
            ))}
          </ul>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-gray-600" />
            <span className="text-sm text-gray-600">Impact: {recommendation.impact}</span>
          </div>
          <Button asChild>
            <Link to={`/investments/${recommendation.id}`}>Learn More</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default RecommendationCard;
