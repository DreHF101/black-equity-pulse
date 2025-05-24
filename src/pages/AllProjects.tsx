
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Plus, BarChart3, Users, TrendingUp, Target, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ProjectsTable from "@/components/projects/ProjectsTable";
import ProjectCards from "@/components/projects/ProjectCards";
import ProjectStats from "@/components/projects/ProjectStats";
import ProjectFilters from "@/components/projects/ProjectFilters";
import PoliceDiscriminationStats from "@/components/projects/PoliceDiscriminationStats";
import CommunityStatisticsCharts from "@/components/projects/CommunityStatisticsCharts";
import ProjectSubmissionForm from "@/components/projects/ProjectSubmissionForm";

const AllProjects = () => {
  const [view, setView] = useState<"grid" | "table">("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const [activeTab, setActiveTab] = useState("projects");

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="flex justify-between items-center mb-6">
        <Link to="/investments" className="flex items-center text-gray-600 hover:text-black">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Investments
        </Link>
        <div className="flex gap-3">
          <Button className="bg-blue-700 hover:bg-blue-800" asChild>
            <Link to="/start-investment-journey">
              <Play className="h-4 w-4 mr-2" />
              Start Assessment
            </Link>
          </Button>
          <Button className="bg-green-700 hover:bg-green-800" asChild>
            <Link to="/submit-project">
              <Plus className="h-4 w-4 mr-2" />
              Submit New Project
            </Link>
          </Button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mb-8 text-center">
        <h1 className="text-4xl font-bold mb-4">Community Projects & Statistical Analysis</h1>
        <p className="text-lg text-gray-600 mb-6">
          Empowering the Black community through data-driven insights, investment opportunities, 
          and crowdfunding initiatives. Together, we can close the wealth gap by 2040.
        </p>
        
        {/* Call to Action for Assessment */}
        <div className="bg-gradient-to-r from-blue-50 to-green-50 border border-blue-200 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-3">Ready to Start Your Investment Journey?</h2>
          <p className="text-gray-700 mb-4">
            Take our comprehensive assessment to get personalized investment recommendations 
            and join the movement to build generational wealth in the Black community.
          </p>
          <Button className="bg-blue-700 hover:bg-blue-800" size="lg" asChild>
            <Link to="/start-investment-journey">
              <Play className="h-5 w-5 mr-2" />
              Begin Investment Assessment
            </Link>
          </Button>
        </div>
        
        {/* Mission Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="text-center">
            <CardContent className="pt-6">
              <Target className="h-12 w-12 mx-auto mb-4 text-green-600" />
              <h3 className="text-2xl font-bold">2040</h3>
              <p className="text-gray-600">Wealth Gap Goal</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <TrendingUp className="h-12 w-12 mx-auto mb-4 text-blue-600" />
              <h3 className="text-2xl font-bold">$18.2M</h3>
              <p className="text-gray-600">Community Wealth Created</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <Users className="h-12 w-12 mx-auto mb-4 text-purple-600" />
              <h3 className="text-2xl font-bold">12,847</h3>
              <p className="text-gray-600">Active Community Members</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="pt-6">
              <BarChart3 className="h-12 w-12 mx-auto mb-4 text-orange-600" />
              <h3 className="text-2xl font-bold">156</h3>
              <p className="text-gray-600">Active Projects</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-2 md:grid-cols-4 mb-8">
          <TabsTrigger value="projects">Investment Projects</TabsTrigger>
          <TabsTrigger value="statistics">Community Statistics</TabsTrigger>
          <TabsTrigger value="discrimination">Police Discrimination</TabsTrigger>
          <TabsTrigger value="submit">Submit Project</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="space-y-8">
          <ProjectStats />

          <Card>
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <CardTitle>Investment Projects</CardTitle>
                  <CardDescription>
                    Browse and invest in projects designed to build wealth and strengthen the Black community
                  </CardDescription>
                </div>
                
                <ProjectFilters 
                  categoryFilter={categoryFilter} 
                  onCategoryChange={setCategoryFilter}
                  statusFilter={statusFilter}
                  onStatusChange={setStatusFilter}
                  sortOrder={sortOrder}
                  onSortOrderChange={setSortOrder}
                />
                
                <div className="flex items-center gap-2">
                  <Button 
                    variant={view === "grid" ? "default" : "outline"} 
                    size="sm"
                    onClick={() => setView("grid")}
                  >
                    Grid
                  </Button>
                  <Button 
                    variant={view === "table" ? "default" : "outline"} 
                    size="sm"
                    onClick={() => setView("table")}
                  >
                    Table
                  </Button>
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
        </TabsContent>

        <TabsContent value="statistics" className="space-y-8">
          <CommunityStatisticsCharts />
        </TabsContent>

        <TabsContent value="discrimination" className="space-y-8">
          <PoliceDiscriminationStats />
        </TabsContent>

        <TabsContent value="submit" className="space-y-8">
          <ProjectSubmissionForm />
        </TabsContent>
      </Tabs>
      
      <div className="text-center mt-16">
        <h2 className="text-3xl font-bold mb-4">Ready to Support Black Community Investment?</h2>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Join thousands of investors who are building wealth and making a difference in the Black community.
          Start with as little as $100 and help us achieve our 2040 wealth gap goal.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button className="bg-green-700 hover:bg-green-800" size="lg" asChild>
            <Link to="/investments/invest-now">Start Investing Now</Link>
          </Button>
          <Button className="bg-blue-700 hover:bg-blue-800" size="lg" asChild>
            <Link to="/start-investment-journey">Take Investment Assessment</Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <Link to="/statistics">View Full Statistics</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AllProjects;
