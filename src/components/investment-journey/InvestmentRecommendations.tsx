
import { useEffect } from "react";
import RecommendationsHeader from "./recommendations/RecommendationsHeader";
import RecommendationCard from "./recommendations/RecommendationCard";
import PortfolioAllocationCard from "./recommendations/PortfolioAllocationCard";
import NextStepsCard from "./recommendations/NextStepsCard";
import ImpactProjectionCard from "./recommendations/ImpactProjectionCard";
import { recommendations, portfolioSuggestion } from "./recommendations/recommendationsData";
import { AssessmentFormData } from "./types";
import { calculateAssessmentResults } from "./utils/assessmentCalculations";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User } from "lucide-react";

interface InvestmentRecommendationsProps {
  assessmentData: AssessmentFormData | null;
  onComplete?: () => void;
}

const InvestmentRecommendations = ({ assessmentData, onComplete }: InvestmentRecommendationsProps) => {
  // Calculate portfolio allocation based on assessment data
  const portfolioAllocation = assessmentData 
    ? calculateAssessmentResults(assessmentData).recommendedAllocation
    : portfolioSuggestion;

  useEffect(() => {
    // Auto-complete this tab when component mounts with assessment data
    if (assessmentData && onComplete) {
      onComplete();
    }
  }, [assessmentData, onComplete]);

  return (
    <div className="space-y-8">
      {assessmentData && (
        <Card className="border-green-200 bg-green-50/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-green-600" />
              Your Investment Profile
            </CardTitle>
            <CardDescription>
              Age: {assessmentData.age} | Income: {assessmentData.income} | Experience: {assessmentData.investmentExperience} | Risk: {assessmentData.riskTolerance}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <strong>Investment Goals:</strong> {assessmentData.investmentGoals.join(", ") || "Not specified"}
              </div>
              <div>
                <strong>Investment Amount:</strong> ${assessmentData.investmentAmount[0]?.toLocaleString() || "1,000"}
              </div>
              <div>
                <strong>Time Horizon:</strong> {assessmentData.timeHorizon}
              </div>
              <div>
                <strong>Community Focus:</strong> {assessmentData.communityFocus.join(", ") || "General"}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <RecommendationsHeader />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {recommendations.map((rec) => (
            <RecommendationCard key={rec.id} recommendation={rec} />
          ))}
        </div>

        <div className="space-y-6">
          <PortfolioAllocationCard 
            portfolioSuggestion={portfolioAllocation} 
            investmentAmount={assessmentData?.investmentAmount[0] || 1000}
          />
          <NextStepsCard />
          <ImpactProjectionCard />
        </div>
      </div>
    </div>
  );
};

export default InvestmentRecommendations;
