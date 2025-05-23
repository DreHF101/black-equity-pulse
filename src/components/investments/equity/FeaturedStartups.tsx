
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import StartupCard from "@/components/investments/equity/StartupCard";
import { featuredStartups } from "@/data/startups";

const FeaturedStartups = () => {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Featured Startups</h2>
        <Link to="/investments/startups">
          <Button variant="outline" className="gap-2">
            View All Startups
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featuredStartups.slice(0, 3).map((startup) => (
          <StartupCard key={startup.id} startup={startup} />
        ))}
      </div>
    </div>
  );
};

export default FeaturedStartups;
