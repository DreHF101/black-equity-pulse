
import { CheckCircle2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Startup } from "@/types/investments";

interface OverviewTabProps {
  startup: Startup;
}

const OverviewTab = ({ startup }: OverviewTabProps) => {
  return (
    <div className="py-6 space-y-6">
      <div>
        <h2 className="text-2xl font-semibold mb-4">About {startup.name}</h2>
        <p className="text-gray-700 mb-4">{startup.description || startup.shortDescription}</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
          <div className="flex items-start gap-3">
            <div className="bg-purple-100 p-2 rounded-full">
              <CheckCircle2 className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium">Problem</h3>
              <p className="text-sm text-gray-600">
                {startup.problem || "Addressing key challenges in the market with innovative solutions."}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="bg-purple-100 p-2 rounded-full">
              <CheckCircle2 className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium">Solution</h3>
              <p className="text-sm text-gray-600">
                {startup.solution || "Providing a unique approach that differentiates from competitors."}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="bg-purple-100 p-2 rounded-full">
              <CheckCircle2 className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium">Market Opportunity</h3>
              <p className="text-sm text-gray-600">
                {startup.marketOpportunity || "Targeting a growing market with significant revenue potential."}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="bg-purple-100 p-2 rounded-full">
              <CheckCircle2 className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium">Traction</h3>
              <p className="text-sm text-gray-600">
                {startup.traction || `Growing at ${startup.growthRate}% with strong customer acquisition.`}
              </p>
            </div>
          </div>
        </div>
        
        {startup.videoUrl && (
          <div className="aspect-video w-full rounded-lg overflow-hidden bg-gray-100 mb-6">
            <iframe 
              width="100%" 
              height="100%" 
              src={startup.videoUrl} 
              title={`${startup.name} pitch video`}
              allowFullScreen
              className="border-0"
            ></iframe>
          </div>
        )}
      </div>
      
      <div>
        <h2 className="text-2xl font-semibold mb-4">Community Impact</h2>
        <p className="text-gray-700 mb-4">
          {startup.communityImpact || 
           `${startup.name} is committed to creating economic opportunities within the Black community through job creation, wealth building, and addressing specific needs within underserved communities.`}
        </p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-6">
          <Card className="text-center">
            <CardHeader className="pb-2">
              <CardTitle className="text-2xl font-bold">{startup.jobsCreated || "20+"}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">Jobs Created</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardHeader className="pb-2">
              <CardTitle className="text-2xl font-bold">{startup.communityInvestment || "$250K+"}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">Community Investment</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default OverviewTab;
