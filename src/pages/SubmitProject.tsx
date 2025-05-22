
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SubmitProjectForm } from "@/components/projects/SubmitProjectForm";

const SubmitProject = () => {
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center mb-6">
          <Link to="/investments" className="mr-4">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-1 h-4 w-4" /> Back to Investments
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">Submit Your Project</h1>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <h2 className="text-xl font-semibold mb-2">Help Close the Wealth Gap</h2>
          <p className="text-gray-600 mb-6">
            Submit your community-focused project for funding consideration. We're looking for 
            ventures that create economic opportunities, address local needs, and build wealth 
            within the Black community. All projects undergo a thorough review process to ensure 
            alignment with our mission.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-medium text-green-800 mb-1">Funding Range</h3>
              <p className="text-sm">$5,000 - $1,000,000</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-medium text-green-800 mb-1">Review Timeline</h3>
              <p className="text-sm">3-5 business days</p>
            </div>
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-medium text-green-800 mb-1">Success Fee</h3>
              <p className="text-sm">5% of funds raised</p>
            </div>
          </div>
        </div>
        
        <SubmitProjectForm />
      </div>
    </div>
  );
};

export default SubmitProject;
