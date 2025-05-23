
import { TrendingUp } from "lucide-react";

interface NextStepsCardProps {
  riskScore: number;
}

const NextStepsCard = ({ riskScore }: NextStepsCardProps) => {
  const getRecommendationText = () => {
    if (riskScore < 40) return " educational programs and community development.";
    if (riskScore < 70) return " real estate development and established businesses.";
    return " high-growth startups and technology companies.";
  };

  return (
    <div className="bg-green-50 p-4 rounded-md mt-6">
      <div className="flex items-start gap-3">
        <TrendingUp className="h-5 w-5 text-green-700 flex-shrink-0 mt-1" />
        <div>
          <h3 className="font-medium text-green-800">Next Steps</h3>
          <p className="text-sm text-green-700 mt-1">
            Based on your profile, we recommend exploring our curated investment opportunities in
            {getRecommendationText()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default NextStepsCard;
