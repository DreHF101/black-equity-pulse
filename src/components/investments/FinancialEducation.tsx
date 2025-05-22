
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Book, Video, Users, Calculator } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";

const FinancialEducation = () => {
  const courses = [
    {
      id: 1,
      title: "Fundamentals of Investing",
      description: "Learn the basics of investing, asset classes, and building a diversified portfolio.",
      level: "Beginner",
      duration: "4 weeks",
      format: "Online, self-paced",
      icon: <Book className="h-6 w-6" />,
    },
    {
      id: 2,
      title: "Real Estate Investment Strategies",
      description: "Discover approaches to building wealth through residential and commercial real estate.",
      level: "Intermediate",
      duration: "6 weeks",
      format: "Online, weekly workshops",
      icon: <Video className="h-6 w-6" />,
    },
    {
      id: 3,
      title: "Entrepreneurship & Business Financing",
      description: "Learn how to access capital, build business credit, and scale your business.",
      level: "Intermediate",
      duration: "8 weeks",
      format: "Hybrid - online and in-person",
      icon: <Users className="h-6 w-6" />,
    },
    {
      id: 4,
      title: "Retirement Planning for Wealth Creation",
      description: "Strategies for building generational wealth through retirement accounts and estate planning.",
      level: "Advanced",
      duration: "5 weeks",
      format: "Online, monthly coaching",
      icon: <Calculator className="h-6 w-6" />,
    },
  ];

  const resources = {
    articles: [
      { title: "Building Wealth from Zero: A Guide for Black Millennials", url: "#" },
      { title: "Understanding Stock Market Basics: A Black Investor's Guide", url: "#" },
      { title: "Real Estate Investment in Black Communities: Opportunities & Challenges", url: "#" },
      { title: "How to Start and Scale a Black-Owned Business in Today's Economy", url: "#" },
      { title: "Saving Strategies: From Debt Management to Financial Freedom", url: "#" },
    ],
    videos: [
      { title: "Investment 101: Getting Started with Limited Resources", duration: "23 min", url: "#" },
      { title: "Black Wealth Creation: Historical Context & Modern Strategies", duration: "45 min", url: "#" },
      { title: "Understanding Credit: Building and Repairing Your Credit Score", duration: "37 min", url: "#" },
      { title: "Real Estate Investing for Beginners: First Steps to Property Ownership", duration: "52 min", url: "#" },
    ],
    tools: [
      { title: "Investment Return Calculator", description: "Calculate potential returns on various investments", url: "#" },
      { title: "Budget Planner", description: "Create a personalized budget plan to reach your financial goals", url: "#" },
      { title: "Debt Reduction Planner", description: "Develop a strategy to eliminate debt and build wealth", url: "#" },
      { title: "Retirement Savings Calculator", description: "Plan your path to a secure retirement", url: "#" },
    ],
  };

  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-2xl font-bold mb-6">Financial Education Resources</h2>
        <p className="text-gray-600 mb-8">
          Access educational resources designed to build financial literacy, investment knowledge, and wealth-building 
          strategies specifically tailored for the Black community.
        </p>
      </div>

      <h3 className="text-xl font-bold mt-8 mb-4">Featured Courses</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-start space-x-4">
              <div className="bg-green-100 p-2 rounded-md">
                {course.icon}
              </div>
              <div>
                <CardTitle>{course.title}</CardTitle>
                <CardDescription className="mt-2">{course.level} • {course.duration}</CardDescription>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">{course.description}</p>
              
              <div className="mt-4">
                <span className="text-sm text-gray-500">Format: {course.format}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" asChild>
                <Link to={`/investments/enroll/${course.id}`}>
                  Enroll Now
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <h3 className="text-xl font-bold mt-12 mb-6">Learning Resources</h3>
      <Tabs defaultValue="articles" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-3 mb-8">
          <TabsTrigger value="articles">Articles</TabsTrigger>
          <TabsTrigger value="videos">Videos</TabsTrigger>
          <TabsTrigger value="tools">Financial Tools</TabsTrigger>
        </TabsList>
        
        <TabsContent value="articles">
          <Card>
            <CardHeader>
              <CardTitle>Educational Articles</CardTitle>
              <CardDescription>Curated articles on financial literacy and investment education</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {resources.articles.map((article, index) => (
                  <li key={index} className="border-b border-gray-100 pb-3 last:border-0">
                    <a href={article.url} className="flex items-center justify-between hover:text-green-700">
                      <span>{article.title}</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">View All Articles</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        <TabsContent value="videos">
          <Card>
            <CardHeader>
              <CardTitle>Educational Videos</CardTitle>
              <CardDescription>Video resources for visual learners</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {resources.videos.map((video, index) => (
                  <li key={index} className="border-b border-gray-100 pb-3 last:border-0">
                    <a href={video.url} className="flex items-center justify-between hover:text-green-700">
                      <span>{video.title}</span>
                      <span className="text-sm text-gray-500">{video.duration}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">View All Videos</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        <TabsContent value="tools">
          <Card>
            <CardHeader>
              <CardTitle>Financial Tools</CardTitle>
              <CardDescription>Interactive calculators and planning tools</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {resources.tools.map((tool, index) => (
                  <li key={index} className="border-b border-gray-100 pb-3 last:border-0">
                    <a href={tool.url} className="hover:text-green-700">
                      <div className="font-medium">{tool.title}</div>
                      <div className="text-sm text-gray-500">{tool.description}</div>
                    </a>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">View All Tools</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="bg-green-700 text-white rounded-lg p-8 mt-12">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-2xl font-bold mb-4">Join Our Financial Education Community</h3>
          <p className="mb-6">
            Connect with mentors, financial advisors, and fellow community members to share knowledge and support your financial journey.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button className="bg-white text-green-700 hover:bg-gray-100">
              Join Community
            </Button>
            <Button variant="outline" className="text-white border-white hover:bg-green-800">
              View Upcoming Events
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FinancialEducation;
