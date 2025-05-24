
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const CommunityBanner = () => {
  return (
    <div className="bg-green-700 text-white rounded-lg p-8 mt-12">
      <div className="max-w-3xl mx-auto text-center">
        <h3 className="text-2xl font-bold mb-4 text-white">Join Our Financial Education Community</h3>
        <p className="mb-6 text-white">
          Connect with mentors, financial advisors, and fellow community members to share knowledge and support your financial journey.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button 
            variant="white" 
            asChild 
            className="bg-white text-green-800 hover:bg-gray-100 font-medium px-6 py-3 min-h-[48px] flex items-center justify-center"
          >
            <Link to="/start-investment-journey" className="text-green-800 no-underline">
              Start Your Investment Journey
            </Link>
          </Button>
          <Button 
            variant="outline" 
            asChild 
            className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-green-800 font-medium px-6 py-3 min-h-[48px] flex items-center justify-center"
          >
            <Link to="/events" className="text-white hover:text-green-800 no-underline">
              View Upcoming Events
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CommunityBanner;
