
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { ArrowRight } from "lucide-react";

// Resources data for the community page
const resources = [
  {
    id: 1,
    title: "Understanding Police Bias in Traffic Stops",
    type: "Research Report",
    source: "Bureau of Justice Statistics",
    description: "Analysis of racial disparities in traffic stops across major metropolitan areas."
  },
  {
    id: 2,
    title: "Building Wealth Through Real Estate",
    type: "Guide",
    source: "Black Equity Pulse",
    description: "Step-by-step guide to property investment focused on community wealth building."
  },
  {
    id: 3,
    title: "Advocacy Toolkit: Police Reform",
    type: "Toolkit",
    source: "Policy Alliance",
    description: "Resources for community organizing around police reform and accountability."
  },
  {
    id: 4,
    title: "Stock Market Fundamentals",
    type: "Course",
    source: "Financial Education Network",
    description: "Beginner's guide to understanding and participating in equity markets."
  }
];

const ResourcesTab = () => {
  return (
    <div className="grid grid-cols-1 gap-6">
      <h3 className="text-2xl font-semibold">Community Resources</h3>
      <p className="text-gray-600 mb-4">
        Access curated resources on financial literacy, investment education, and advocacy tools.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {resources.map((resource) => (
          <Card key={resource.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-xl">{resource.title}</CardTitle>
                <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-800">
                  {resource.type}
                </span>
              </div>
              <CardDescription className="mt-1">Source: {resource.source}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">{resource.description}</p>
            </CardContent>
            <CardFooter className="flex justify-end border-t pt-4">
              <Button variant="outline" className="text-green-700 border-green-700 hover:bg-green-50">
                View Resource
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      <Card className="mt-4 bg-gray-50">
        <CardHeader>
          <CardTitle>Submit a Resource</CardTitle>
          <CardDescription>Help build our community knowledge base</CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="resource-title">Resource Title</Label>
              <Input id="resource-title" placeholder="Enter the title of the resource" />
            </div>
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="resource-url">Resource URL</Label>
              <Input id="resource-url" placeholder="https://..." />
            </div>
            <div className="grid w-full items-center gap-1.5">
              <Label htmlFor="resource-description">Description</Label>
              <Input id="resource-description" placeholder="Briefly describe this resource" />
            </div>
            <Button className="bg-green-700 hover:bg-green-800">
              Submit Resource
            </Button>
          </form>
        </CardContent>
      </Card>
      
      <div className="flex justify-center mt-4">
        <Button className="bg-green-700 hover:bg-green-800">
          Browse All Resources <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default ResourcesTab;
