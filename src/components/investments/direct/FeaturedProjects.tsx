
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface FeaturedProject {
  id: number;
  title: string;
  category: string;
  description: string;
  funded: number;
  goal: number;
  investors: number;
  roi: string;
}

const FeaturedProjects = () => {
  const featuredProjects: FeaturedProject[] = [
    {
      id: 1,
      title: "Tech Accelerator Program",
      category: "Technology",
      description: "Support a technology accelerator program focused on Black entrepreneurs in emerging markets.",
      funded: 65,
      goal: 100000,
      investors: 237,
      roi: "8-12% annually"
    },
    {
      id: 2,
      title: "Community Housing Development",
      category: "Real Estate",
      description: "Invest in affordable housing developments in historically Black neighborhoods.",
      funded: 82,
      goal: 500000,
      investors: 415,
      roi: "6-9% annually"
    },
    {
      id: 3,
      title: "Black Business Expansion Fund",
      category: "Small Business",
      description: "Support the growth of established Black-owned businesses with proven revenue models.",
      funded: 41,
      goal: 250000,
      investors: 189,
      roi: "7-11% annually"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto mb-16">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Featured Investment Projects</h2>
        <Button variant="outline" className="flex items-center gap-1" asChild>
          <Link to="/investments/all">
            View All Projects <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featuredProjects.map((project) => (
          <Card key={project.id} className="hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex justify-between items-start mb-2">
                <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
                  {project.category}
                </Badge>
                <Badge variant="outline" className="border-amber-400 text-amber-600">
                  {project.roi}
                </Badge>
              </div>
              <CardTitle>{project.title}</CardTitle>
              <CardDescription>{project.description}</CardDescription>
            </CardHeader>
            <CardContent className="pb-2">
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-500">Funding Goal</span>
                    <span className="font-medium">${project.goal.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div 
                      className="bg-green-600 h-2.5 rounded-full" 
                      style={{ width: `${project.funded}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-sm mt-1">
                    <span className="text-green-700 font-medium">{project.funded}% funded</span>
                    <span className="text-gray-500">{project.investors} investors</span>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="green" className="w-full flex justify-between items-center" asChild>
                <Link to={`/invest-now?projectId=${project.id}&projectName=${encodeURIComponent(project.title)}`}>
                  <span>Invest Now</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProjects;
