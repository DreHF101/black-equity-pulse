
import WhyInvest from "@/components/investments/direct/WhyInvest";
import InvestmentOptions from "@/components/investments/direct/InvestmentOptions";
import FeaturedProjects from "@/components/investments/direct/FeaturedProjects";
import InvestmentGuide from "@/components/investments/direct/InvestmentGuide";

const DirectInvestment = () => {
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-4xl mx-auto mb-8">
        <h1 className="text-4xl font-bold mb-4">Direct Investment Opportunities</h1>
        <p className="text-lg text-gray-600">
          Invest directly in Black-owned businesses and community projects to help close the wealth gap
          and create sustainable economic growth within the Black community.
        </p>
      </div>

      <WhyInvest />
      <InvestmentOptions />
      <FeaturedProjects />
      <InvestmentGuide />
    </div>
  );
};

export default DirectInvestment;
