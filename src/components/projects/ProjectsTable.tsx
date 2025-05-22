
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { ArrowRight } from "lucide-react";
import { projectsData } from "./ProjectsData";

interface ProjectsTableProps {
  searchTerm: string;
  categoryFilter: string;
  statusFilter: string;
  sortOrder: string;
}

const ProjectsTable = ({ searchTerm, categoryFilter, statusFilter, sortOrder }: ProjectsTableProps) => {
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
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Project</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Progress</TableHead>
            <TableHead className="text-right">Funding</TableHead>
            <TableHead className="text-right">Backers</TableHead>
            <TableHead className="text-right">Days Left</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedProjects.map((project) => {
            const percentComplete = Math.round((project.raised / project.goal) * 100);
            
            return (
              <TableRow key={project.id}>
                <TableCell className="font-medium">{project.title}</TableCell>
                <TableCell>{project.category}</TableCell>
                <TableCell>
                  <span className={`px-2 py-1 rounded text-xs ${getStatusClass(project.status)}`}>
                    {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Progress value={percentComplete} className="h-2 w-20" />
                    <span className="text-xs">{percentComplete}%</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">${project.raised.toLocaleString()} / ${project.goal.toLocaleString()}</TableCell>
                <TableCell className="text-right">{project.backers}</TableCell>
                <TableCell className="text-right">{project.daysLeft}</TableCell>
                <TableCell>
                  <Button variant="ghost" size="icon" asChild>
                    <Link to={`/investments/${project.id}`}>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  );
};

export default ProjectsTable;
