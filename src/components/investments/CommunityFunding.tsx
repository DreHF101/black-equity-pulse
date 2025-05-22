
import CommunityFundingHeader from "./community-funding/CommunityFundingHeader";
import ActiveProjects from "./community-funding/ActiveProjects";
import SuccessStories from "./community-funding/SuccessStories";
import HowItWorks from "./community-funding/HowItWorks";

const CommunityFunding = () => {
  return (
    <div className="space-y-10">
      <CommunityFundingHeader />
      <ActiveProjects />
      <SuccessStories />
      <HowItWorks />
    </div>
  );
};

export default CommunityFunding;
