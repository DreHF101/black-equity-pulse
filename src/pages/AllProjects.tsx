
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ProjectsTable from "@/components/projects/ProjectsTable";
import ProjectCards from "@/components/projects/ProjectCards";
import ProjectStats from "@/components/projects/ProjectStats";
import ProjectFilters from "@/components/projects/ProjectFilters";

const AllProjects = () => {
  const [view, setView] = useState<"grid" | "table">("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");

  return (
    <div className="container mx-auto py-8 px-4">
      <Link to="/investments" className="flex items-center text-gray-600 hover:text-black mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Investments
      </Link>

      <div className="max-w-4xl mx-auto mb-8 text-center">
        <h1 className="text-4xl font-bold mb-4">All Investment Projects</h1>
        <p className="text-lg text-gray-600">
          Browse investment opportunities designed to build wealth and strengthen the Black community.
          Together, we can close the wealth gap by 2040.
        </p>
      </div>

      <ProjectStats />

      <Card className="mb-8">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search projects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            
            <ProjectFilters 
              categoryFilter={categoryFilter} 
              onCategoryChange={setCategoryFilter}
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
              sortOrder={sortOrder}
              onSortOrderChange={setSortOrder}
            />
            
            <div className="flex items-center">
              <Tabs defaultValue="grid" className="w-[160px]" onValueChange={(v) => setView(v as "grid" | "table")}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="grid">Grid</TabsTrigger>
                  <TabsTrigger value="table">Table</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
          </div>
        </CardHeader>
        
        <CardContent>
          {view === "grid" ? (
            <ProjectCards 
              searchTerm={searchTerm}
              categoryFilter={categoryFilter}
              statusFilter={statusFilter}
              sortOrder={sortOrder}
            />
          ) : (
            <ProjectsTable
              searchTerm={searchTerm}
              categoryFilter={categoryFilter}
              statusFilter={statusFilter}
              sortOrder={sortOrder}
            />
          )}
        </CardContent>
      </Card>
      
      <div className="text-center mt-12">
        <h2 className="text-2xl font-bold mb-4">Ready to Support Black Community Investment?</h2>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Join thousands of investors who are building wealth and making a difference in the Black community.
          Start with as little as $100.
        </p>
        <Button className="bg-green-700 hover:bg-green-800" asChild>
          <Link to="/investments/invest-now">Start Investing Now</Link>
        </Button>
      </div>
    </div>
  );
};

export default AllProjects;
