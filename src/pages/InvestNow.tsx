
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InvestmentForm } from "@/components/invest/InvestmentForm";
import { NextSteps } from "@/components/invest/NextSteps";

const InvestNow = () => {
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get("projectId") || "";
  const projectName = searchParams.get("projectName") || "Community Project";

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center mb-6">
          <Link to="/investments" className="mr-4">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-1 h-4 w-4" /> Back to Investments
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">Invest Now</h1>
        </div>
        
        <InvestmentForm projectId={projectId} projectName={projectName} />
        
        <NextSteps />
      </div>
    </div>
  );
};

export default InvestNow;
