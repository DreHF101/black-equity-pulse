
import RecommendationsHeader from "./recommendations/RecommendationsHeader";
import RecommendationCard from "./recommendations/RecommendationCard";
import PortfolioAllocationCard from "./recommendations/PortfolioAllocationCard";
import NextStepsCard from "./recommendations/NextStepsCard";
import ImpactProjectionCard from "./recommendations/ImpactProjectionCard";
import { recommendations, portfolioSuggestion } from "./recommendations/recommendationsData";

const InvestmentRecommendations = () => {
  return (
    <div className="space-y-8">
      <RecommendationsHeader />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {recommendations.map((rec) => (
            <RecommendationCard key={rec.id} recommendation={rec} />
          ))}
        </div>

        <div className="space-y-6">
          <PortfolioAllocationCard portfolioSuggestion={portfolioSuggestion} />
          <NextStepsCard />
          <ImpactProjectionCard />
        </div>
      </div>
    </div>
  );
};

export default InvestmentRecommendations;
