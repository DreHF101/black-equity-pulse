
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ArrowRight, Building, Briefcase, GraduationCap, Heart, TrendingUp, DollarSign } from "lucide-react";
import { projectsData } from "./ProjectsData";

interface ProjectCardsProps {
  searchTerm: string;
  categoryFilter: string;
  statusFilter: string;
  sortOrder: string;
}

const ProjectCards = ({ searchTerm, categoryFilter, statusFilter, sortOrder }: ProjectCardsProps) => {
  // Filter projects based on search and filters
  const filteredProjects = projectsData.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || project.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || project.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Sort projects
  const sortedProjects = [...filteredProjects].sort((a, b) => {
    switch (sortOrder) {
      case "newest":
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case "funded":
        return (b.raised / b.goal) - (a.raised / a.goal);
      case "backers":
        return b.backers - a.backers;
      case "endingSoon":
        return a.daysLeft - b.daysLeft;
      default:
        return 0;
    }
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Tech":
        return <TrendingUp className="h-10 w-10 text-green-600" />;
      case "Real Estate":
        return <Building className="h-10 w-10 text-green-600" />;
      case "Business":
        return <Briefcase className="h-10 w-10 text-green-600" />;
      case "Education":
        return <GraduationCap className="h-10 w-10 text-green-600" />;
      case "Health":
        return <Heart className="h-10 w-10 text-green-600" />;
      case "Finance":
        return <DollarSign className="h-10 w-10 text-green-600" />;
      default:
        return <Briefcase className="h-10 w-10 text-green-600" />;
    }
  };

  const getStatusClass = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800";
      case "funded":
        return "bg-blue-100 text-blue-800";
      case "completed":
        return "bg-purple-100 text-purple-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  if (sortedProjects.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-xl text-gray-500">No projects found matching your criteria.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {sortedProjects.map((project) => {
        const percentComplete = Math.round((project.raised / project.goal) * 100);
        
        return (
          <Card key={project.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="flex flex-col gap-2">
                  <span className={`text-xs font-medium px-2 py-1 rounded inline-flex items-center w-fit ${getStatusClass(project.status)}`}>
                    {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                  </span>
                  <CardTitle className="text-xl">{project.title}</CardTitle>
                </div>
                <div>{getCategoryIcon(project.category)}</div>
              </div>
              <CardDescription>{project.category}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">{project.description}</p>
              
              <div className="space-y-4">
                <Progress value={percentComplete} className="h-2" />
                
                <div className="flex justify-between text-sm">
                  <span className="font-bold">${project.raised.toLocaleString()}</span>
                  <span className="text-gray-500">raised of ${project.goal.toLocaleString()}</span>
                </div>
                
                <div className="flex justify-between text-sm">
                  <div>
                    <span className="font-bold">{project.backers}</span>
                    <span className="text-gray-500 ml-1">backers</span>
                  </div>
                  <div>
                    <span className="font-bold">{project.daysLeft}</span>
                    <span className="text-gray-500 ml-1">days left</span>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full flex justify-between items-center" asChild>
                <Link to={`/investments/${project.id}`}>
                  <span>View Details</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
};

export default ProjectCards;
