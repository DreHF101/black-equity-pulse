
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface PortfolioAllocationProps {
  portfolioSuggestion: {
    conservative: number;
    moderate: number;
    aggressive: number;
  };
  investmentAmount?: number;
}

const PortfolioAllocationCard = ({ portfolioSuggestion, investmentAmount = 1000 }: PortfolioAllocationProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Suggested Portfolio Allocation</CardTitle>
        <CardDescription>Recommended distribution based on your risk profile</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Conservative ({portfolioSuggestion.conservative}%)</span>
            <span className="text-green-600">${((portfolioSuggestion.conservative / 100) * investmentAmount).toFixed(0)}</span>
          </div>
          <Progress value={portfolioSuggestion.conservative} className="h-2" />
        </div>
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Moderate ({portfolioSuggestion.moderate}%)</span>
            <span className="text-yellow-600">${((portfolioSuggestion.moderate / 100) * investmentAmount).toFixed(0)}</span>
          </div>
          <Progress value={portfolioSuggestion.moderate} className="h-2" />
        </div>
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Aggressive ({portfolioSuggestion.aggressive}%)</span>
            <span className="text-red-600">${((portfolioSuggestion.aggressive / 100) * investmentAmount).toFixed(0)}</span>
          </div>
          <Progress value={portfolioSuggestion.aggressive} className="h-2" />
        </div>
        <div className="pt-4 border-t">
          <div className="flex justify-between font-medium">
            <span>Total Investment</span>
            <span>${investmentAmount.toLocaleString()}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default PortfolioAllocationCard;
