
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const CommunityEngagementSection = () => {
  return (
    <div className="mb-16">
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 md:p-8">
        <div className="md:flex md:justify-between md:items-center">
          <div className="md:max-w-2xl">
            <h2 className="text-2xl md:text-3xl font-bold text-green-800 mb-4">
              Host Your Own Community Event
            </h2>
            <p className="text-gray-700 mb-6">
              Are you passionate about economic empowerment in the Black community? Propose an event or workshop 
              to share your expertise in finance, investing, entrepreneurship, or community building. We provide 
              support with promotion, registration, and facilitation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-green-700 hover:bg-green-800" asChild>
                <Link to="/host-event">
                  Submit Your Event Proposal
                </Link>
              </Button>
              <Button variant="outline" className="border-green-700 text-green-700 hover:bg-green-50" asChild>
                <Link to="/host-event">
                  Learn More
                </Link>
              </Button>
            </div>
          </div>
          <div className="hidden md:block bg-white p-6 rounded-lg shadow-md mt-6 md:mt-0">
            <h3 className="font-semibold text-gray-900 mb-2">Popular Event Types:</h3>
            <ul className="space-y-2">
              <li className="flex items-center">
                <div className="h-2 w-2 rounded-full bg-green-600 mr-2"></div>
                <span>Financial Literacy Workshops</span>
              </li>
              <li className="flex items-center">
                <div className="h-2 w-2 rounded-full bg-green-600 mr-2"></div>
                <span>Investment Strategy Sessions</span>
              </li>
              <li className="flex items-center">
                <div className="h-2 w-2 rounded-full bg-green-600 mr-2"></div>
                <span>Entrepreneurship Panels</span>
              </li>
              <li className="flex items-center">
                <div className="h-2 w-2 rounded-full bg-green-600 mr-2"></div>
                <span>Community Forum Discussions</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityEngagementSection;
