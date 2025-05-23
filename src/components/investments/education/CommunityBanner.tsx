
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const CommunityBanner = () => {
  return (
    <div className="bg-green-700 text-white rounded-lg p-8 mt-12">
      <div className="max-w-3xl mx-auto text-center">
        <h3 className="text-2xl font-bold mb-4">Join Our Financial Education Community</h3>
        <p className="mb-6">
          Connect with mentors, financial advisors, and fellow community members to share knowledge and support your financial journey.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button variant="white" asChild>
            <Link to="/start-investment-journey">
              Start Your Investment Journey
            </Link>
          </Button>
          <Button variant="whiteOutline" asChild>
            <Link to="/events">
              View Upcoming Events
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CommunityBanner;
