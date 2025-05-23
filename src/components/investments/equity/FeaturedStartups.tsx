
import StartupCard from "@/components/investments/equity/StartupCard";
import { featuredStartups } from "@/data/startups";
import InvestmentGrid from "@/components/investments/shared/InvestmentGrid";
import SectionHeader from "@/components/investments/shared/SectionHeader";

const FeaturedStartups = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <SectionHeader
        title="Featured Startups"
        action={{
          label: "View All Startups",
          url: "/investments/startups"
        }}
      />
      
      <InvestmentGrid columns={3}>
        {featuredStartups.slice(0, 3).map((startup) => (
          <StartupCard key={startup.id} startup={startup} />
        ))}
      </InvestmentGrid>
    </div>
  );
};

export default FeaturedStartups;
