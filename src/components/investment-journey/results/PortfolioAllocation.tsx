
import { Progress } from "@/components/ui/progress";
import { CalculatedResults } from "../utils/assessmentCalculations";

interface PortfolioAllocationProps {
  results: CalculatedResults;
}

const PortfolioAllocation = ({ results }: PortfolioAllocationProps) => {
  return (
    <div>
      <h3 className="font-medium mb-3">Recommended Portfolio Allocation</h3>
      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Conservative</span>
            <span>{results.recommendedAllocation.conservative}%</span>
          </div>
          <Progress value={results.recommendedAllocation.conservative} className="h-2 bg-green-100" />
        </div>
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Moderate</span>
            <span>{results.recommendedAllocation.moderate}%</span>
          </div>
          <Progress value={results.recommendedAllocation.moderate} className="h-2 bg-yellow-100" />
        </div>
        <div>
          <div className="flex justify-between text-sm mb-1">
            <span>Aggressive</span>
            <span>{results.recommendedAllocation.aggressive}%</span>
          </div>
          <Progress value={results.recommendedAllocation.aggressive} className="h-2 bg-red-100" />
        </div>
      </div>
    </div>
  );
};

export default PortfolioAllocation;
