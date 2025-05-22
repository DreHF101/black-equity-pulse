
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import ActiveProjectCard from "./ActiveProjectCard";

interface ProjectData {
  id: number;
  title: string;
  description: string;
  goal: number;
  raised: number;
  backers: number;
  daysLeft: number;
  category: string;
}

const ActiveProjects = () => {
  const activeProjects: ProjectData[] = [
    {
      id: 1,
      title: "Black Tech Innovation Hub",
      description: "Creating a co-working and educational space for Black tech entrepreneurs in Atlanta.",
      goal: 250000,
      raised: 178500,
      backers: 743,
      daysLeft: 18,
      category: "Technology",
    },
    {
      id: 2,
      title: "Affordable Housing Initiative",
      description: "Developing affordable housing units in historically Black neighborhoods in Chicago.",
      goal: 500000,
      raised: 312000,
      backers: 1245,
      daysLeft: 45,
      category: "Real Estate",
    },
    {
      id: 3,
      title: "Black-Owned Grocery Cooperative",
      description: "Establishing a community-owned grocery store providing fresh food in a food desert area.",
      goal: 180000,
      raised: 98600,
      backers: 512,
      daysLeft: 32,
      category: "Food & Agriculture",
    },
  ];

  return (
    <>
      <h3 className="text-xl font-bold mt-8 mb-4">Active Funding Projects</h3>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {activeProjects.map((project) => (
          <ActiveProjectCard key={project.id} {...project} />
        ))}
      </div>
      
      <div className="text-center mt-6">
        <Button variant="outline" className="mr-4" asChild>
          <Link to="/investments/projects">
            View All Projects
          </Link>
        </Button>
      </div>
    </>
  );
};

export default ActiveProjects;
