
import { Progress } from "@/components/ui/progress";
import { Trophy } from "lucide-react";
import { CalculatedResults } from "../utils/assessmentCalculations";

interface RiskProfileDisplayProps {
  results: CalculatedResults;
}

const RiskProfileDisplay = ({ results }: RiskProfileDisplayProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="space-y-2">
        <h3 className="font-medium">Risk Profile</h3>
        <div className="h-4 bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 rounded-full" />
        <div className="relative">
          <div 
            className="absolute top-[-8px]" 
            style={{ left: `${results.riskScore}%`, transform: 'translateX(-50%)' }}
          >
            <div className="w-4 h-4 bg-black rounded-full" />
            <p className="text-sm font-medium mt-2">{results.riskScore}/100</p>
          </div>
        </div>
        <div className="flex justify-between text-sm mt-4">
          <span>Conservative</span>
          <span>Balanced</span>
          <span>Aggressive</span>
        </div>
      </div>
      
      <div className="space-y-2">
        <h3 className="font-medium">Community Impact</h3>
        <Progress value={results.communityImpact} className="h-4" />
        <div className="flex justify-between text-sm">
          <span>Low</span>
          <span className="font-medium">{results.communityImpact}%</span>
          <span>High</span>
        </div>
      </div>
      
      <div className="space-y-2">
        <h3 className="font-medium">Best For You</h3>
        <ul className="space-y-1">
          {results.bestInvestmentTypes.map((type, i) => (
            <li key={i} className="flex items-center text-sm">
              <Trophy className="h-4 w-4 mr-2 text-green-600" />
              {type}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default RiskProfileDisplay;
