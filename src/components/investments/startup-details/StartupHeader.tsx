
import { Link } from "react-router-dom";
import { ArrowLeft, Building } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Startup } from "@/types/investments";

interface StartupHeaderProps {
  startup: Startup;
}

const StartupHeader = ({ startup }: StartupHeaderProps) => {
  return (
    <div className="mb-6">
      <Link to="/investments/startups" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4">
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back to All Startups
      </Link>
      
      <div className="flex flex-wrap justify-between items-start gap-4">
        <div className="flex items-center gap-4">
          {startup.logoUrl && (
            <img 
              src={startup.logoUrl} 
              alt={`${startup.name} logo`} 
              className="w-16 h-16 rounded-md object-contain bg-gray-100"
            />
          )}
          
          <div>
            <h1 className="text-3xl font-bold">{startup.name}</h1>
            <div className="flex items-center gap-2 text-gray-500">
              <Building className="h-4 w-4" />
              <span>{startup.location}</span>
              <Badge className={`bg-${startup.industry === 'Tech' ? 'purple' : startup.industry === 'Finance' ? 'blue' : 'green'}-100 text-${startup.industry === 'Tech' ? 'purple' : startup.industry === 'Finance' ? 'blue' : 'green'}-800 ml-2`}>
                {startup.industry}
              </Badge>
            </div>
          </div>
        </div>
        
        <Button 
          className="bg-purple-600 hover:bg-purple-700" 
          size="lg"
          onClick={() => window.location.href = `/invest-now?projectId=${startup.id}&projectName=${encodeURIComponent(startup.name)}`}
        >
          Invest Now
        </Button>
      </div>
    </div>
  );
};

export default StartupHeader;
