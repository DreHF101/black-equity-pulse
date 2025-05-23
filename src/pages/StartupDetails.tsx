
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { allStartups } from "@/data/startups";
import StartupHeader from "@/components/investments/startup-details/StartupHeader";
import InvestmentSidebar from "@/components/investments/startup-details/InvestmentSidebar";
import StartupDetailsTabs from "@/components/investments/startup-details/StartupDetailsTabs";

const StartupDetails = () => {
  const { id } = useParams<{ id: string }>();
  
  const startup = allStartups.find(s => s.id === id);
  
  if (!startup) {
    return (
      <div className="container mx-auto py-8 px-4 text-center">
        <h1 className="text-3xl font-bold mb-4">Startup Not Found</h1>
        <p className="mb-4">The startup you're looking for doesn't exist or has been removed.</p>
        <Link to="/investments/startups">
          <Button>Back to All Startups</Button>
        </Link>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto py-8 px-4">
      <StartupHeader startup={startup} />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <StartupDetailsTabs startup={startup} />
        </div>
        
        <div>
          <InvestmentSidebar startup={startup} />
        </div>
      </div>
    </div>
  );
};

export default StartupDetails;
