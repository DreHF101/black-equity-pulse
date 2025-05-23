
import { CalculatedResults } from "../utils/assessmentCalculations";

interface ProjectedGrowthProps {
  results: CalculatedResults;
  initialInvestment: number;
}

const ProjectedGrowth = ({ results, initialInvestment }: ProjectedGrowthProps) => {
  return (
    <div>
      <h3 className="font-medium mb-3">Projected Growth (${initialInvestment} initial)</h3>
      <div className="space-y-2">
        <div className="flex justify-between">
          <span className="text-sm">1 Year</span>
          <span className="font-medium">${results.projectedReturns.oneYear.toFixed(0)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm">5 Years</span>
          <span className="font-medium">${results.projectedReturns.fiveYears.toFixed(0)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm">10 Years</span>
          <span className="font-medium">${results.projectedReturns.tenYears.toFixed(0)}</span>
        </div>
        <div className="flex justify-between border-t pt-2 mt-2">
          <span className="text-sm">20 Years</span>
          <span className="font-medium text-green-700">${results.projectedReturns.twentyYears.toFixed(0)}</span>
        </div>
      </div>
    </div>
  );
};

export default ProjectedGrowth;
