
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Link } from "react-router-dom";

const CommunityFunding = () => {
  const activeProjects = [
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

  const successStories = [
    {
      id: 1,
      name: "UrbanCore Technology",
      fundingRaised: "$420,000",
      investorReturn: "16% annually",
      impact: "Created 28 tech jobs in Black community",
      year: 2022,
    },
    {
      id: 2,
      name: "Greenlight Housing Development",
      fundingRaised: "$1.2 million",
      investorReturn: "8% annually",
      impact: "Built 45 affordable housing units",
      year: 2021,
    },
    {
      id: 3,
      name: "Heritage Foods Market",
      fundingRaised: "$250,000",
      investorReturn: "11% annually",
      impact: "Provided fresh food access to 5,000+ residents",
      year: 2023,
    },
    {
      id: 4,
      name: "Next Gen Financial Education",
      fundingRaised: "$180,000",
      investorReturn: "9% annually",
      impact: "Financial literacy training for 3,000+ youth",
      year: 2022,
    },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-2xl font-bold mb-6">Community Funding Initiatives</h2>
        <p className="text-gray-600 mb-8">
          Support and invest in community-driven projects that create economic opportunities, 
          address local needs, and build wealth within the Black community.
        </p>
      </div>

      <h3 className="text-xl font-bold mt-8 mb-4">Active Funding Projects</h3>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {activeProjects.map((project) => {
          const percentComplete = Math.round((project.raised / project.goal) * 100);
          
          return (
            <Card key={project.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-medium bg-green-100 text-green-800 px-2 py-0.5 rounded">
                    {project.category}
                  </span>
                  <span className="text-sm text-gray-500">{project.daysLeft} days left</span>
                </div>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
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
                      <span className="font-bold">{percentComplete}%</span>
                      <span className="text-gray-500 ml-1">funded</span>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Link 
                  to={`/investments/invest-now?projectId=${project.id}&projectName=${encodeURIComponent(project.title)}`}
                  className="w-full"
                >
                  <Button className="w-full bg-green-700 hover:bg-green-800">
                    Invest Now
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      <div className="text-center mt-6">
        <Button variant="outline" className="mr-4" asChild>
          <Link to="/investments/projects">
            View All Projects
          </Link>
        </Button>
      </div>

      <h3 className="text-xl font-bold mt-12 mb-6">Funding Success Stories</h3>
      <Card>
        <CardHeader>
          <CardTitle>Previous Investment Outcomes</CardTitle>
          <CardDescription>
            Successful community funding initiatives and their impacts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Project</TableHead>
                <TableHead>Funding Raised</TableHead>
                <TableHead>Investor Return</TableHead>
                <TableHead>Community Impact</TableHead>
                <TableHead>Year</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {successStories.map((story) => (
                <TableRow key={story.id}>
                  <TableCell className="font-medium">{story.name}</TableCell>
                  <TableCell>{story.fundingRaised}</TableCell>
                  <TableCell>{story.investorReturn}</TableCell>
                  <TableCell>{story.impact}</TableCell>
                  <TableCell>{story.year}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="bg-gray-50 rounded-lg p-8 mt-10 border border-gray-200">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-xl font-bold mb-4">How Community Funding Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="text-center">
              <div className="bg-green-100 h-12 w-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-green-700 font-bold text-lg">1</span>
              </div>
              <h4 className="font-bold mb-2">Project Submission</h4>
              <p className="text-sm text-gray-600">
                Community entrepreneurs submit projects for review by our investment committee
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 h-12 w-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-green-700 font-bold text-lg">2</span>
              </div>
              <h4 className="font-bold mb-2">Community Investment</h4>
              <p className="text-sm text-gray-600">
                Approved projects receive funding from community investors in exchange for equity or returns
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-green-100 h-12 w-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-green-700 font-bold text-lg">3</span>
              </div>
              <h4 className="font-bold mb-2">Growth & Returns</h4>
              <p className="text-sm text-gray-600">
                Successful projects generate community impact and financial returns for investors
              </p>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <Link to="/investments/invest-now">
              <Button className="bg-green-700 hover:bg-green-800">
                Submit Your Project
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityFunding;
