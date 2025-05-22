
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const HowItWorks = () => {
  return (
    <div className="bg-gray-50 rounded-lg p-8 mt-10 border border-gray-200">
      <div className="max-w-3xl mx-auto">
        <h3 className="text-xl font-bold mb-4">How Community Funding Works</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="text-center">
            <div className="bg-green-100 h-12 w-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-green-700 font-bold text-lg">1</span>
            </div>
            <h4 className="font-bold mb-2">Project Submission</h4>
            <p className="text-sm text-gray-600">
              Community entrepreneurs submit projects for review by our investment committee
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-green-100 h-12 w-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-green-700 font-bold text-lg">2</span>
            </div>
            <h4 className="font-bold mb-2">Community Investment</h4>
            <p className="text-sm text-gray-600">
              Approved projects receive funding from community investors in exchange for equity or returns
            </p>
          </div>
          
          <div className="text-center">
            <div className="bg-green-100 h-12 w-12 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-green-700 font-bold text-lg">3</span>
            </div>
            <h4 className="font-bold mb-2">Growth & Returns</h4>
            <p className="text-sm text-gray-600">
              Successful projects generate community impact and financial returns for investors
            </p>
          </div>
        </div>
        
        <div className="mt-8 text-center">
          <Link to="/investments/submit-project">
            <Button className="bg-green-700 hover:bg-green-800">
              Submit Your Project
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;
