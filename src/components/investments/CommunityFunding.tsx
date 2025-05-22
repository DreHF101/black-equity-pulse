
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import CommunityFundingHeader from "./community-funding/CommunityFundingHeader";
import ActiveProjects from "./community-funding/ActiveProjects";
import SuccessStories from "./community-funding/SuccessStories";
import HowItWorks from "./community-funding/HowItWorks";

const CommunityFunding = () => {
  return (
    <div className="space-y-10">
      <div className="flex justify-between items-center">
        <CommunityFundingHeader />
        <Button className="bg-green-700 hover:bg-green-800" asChild>
          <Link to="/investments/submit-project">
            Submit Your Project
          </Link>
        </Button>
      </div>
      <ActiveProjects />
      <SuccessStories />
      <HowItWorks />
    </div>
  );
};

export default CommunityFunding;
