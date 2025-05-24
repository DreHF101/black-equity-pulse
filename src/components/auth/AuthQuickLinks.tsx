
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const AuthQuickLinks = () => {
  return (
    <div className="mt-8 text-center space-y-4">
      <h4 className="font-semibold text-gray-900">Or explore without signing up:</h4>
      <div className="flex flex-wrap gap-2 justify-center">
        <Link to="/statistics">
          <Button variant="outline" size="sm" className="border-green-200 text-green-700 hover:bg-green-50">
            View Statistics
          </Button>
        </Link>
        <Link to="/investments">
          <Button variant="outline" size="sm" className="border-green-200 text-green-700 hover:bg-green-50">
            Browse Investments
          </Button>
        </Link>
        <Link to="/comprehensive-analytics">
          <Button variant="outline" size="sm" className="border-green-200 text-green-700 hover:bg-green-50">
            See Analytics
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default AuthQuickLinks;
