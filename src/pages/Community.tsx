
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { MessageSquare, Users, Calendar, BookOpen, ArrowRight, TrendingUp, Shield } from "lucide-react";
import StatisticChart from "@/components/charts/StatisticChart";
import { getMockDataForCategory } from "@/utils/statistics";

const Community = () => {
  const [activeTab, setActiveTab] = useState("forums");
  const [email, setEmail] = useState("");
  
  // Mock chart data for community impact
  const crimeData = getMockDataForCategory("crime");
  const policeStopsChart = crimeData.charts?.find(chart => chart.title?.includes("Police Stops"));
  
  const upcomingEvents = [
    {
      id: 1,
      title: "Financial Literacy Workshop",
      date: "June 15, 2025",
      time: "6:00 PM - 8:00 PM",
      location: "Community Center",
      type: "In-Person"
    },
    {
      id: 2,
      title: "Investment Basics for Beginners",
      date: "June 22, 2025",
      time: "7:00 PM - 9:00 PM",
      location: "Zoom",
      type: "Virtual"
    },
    {
      id: 3,
      title: "Real Estate Investing Masterclass",
      date: "July 5, 2025",
      time: "10:00 AM - 12:00 PM",
      location: "Public Library, Room 204",
      type: "In-Person"
    },
    {
      id: 4,
      title: "Entrepreneurship Panel Discussion",
      date: "July 12, 2025",
      time: "5:30 PM - 7:30 PM",
      location: "Zoom",
      type: "Virtual"
    }
  ];
  
  const discussionForums = [
    {
      id: 1,
      title: "Investment Strategies",
      description: "Discuss effective investment strategies for building wealth in our community.",
      posts: 124,
      members: 432
    },
    {
      id: 2,
      title: "First-Time Homebuying",
      description: "Get advice and support for navigating the home buying process.",
      posts: 98,
      members: 376
    },
    {
      id: 3,
      title: "Small Business Support",
      description: "Resources and networking for Black entrepreneurs and small business owners.",
      posts: 156,
      members: 523
    },
    {
      id: 4,
      title: "Financial Education",
      description: "Share resources and discuss strategies for improving financial literacy.",
      posts: 87,
      members: 401
    },
    {
      id: 5,
      title: "Community Advocacy",
      description: "Organize and discuss initiatives to address systemic disparities in our communities.",
      posts: 112,
      members: 389
    }
  ];
  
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
  
  const handleJoinCommunity = (e) => {
    e.preventDefault();
    // This would typically connect to a backend API to register the user
    console.log("Joining community with email:", email);
    alert("Thanks for joining our community! Check your email for confirmation.");
    setEmail("");
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Banner */}
      <div className="bg-green-700 text-white rounded-lg p-8 mb-12">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-6">Join Our Financial Education Community</h1>
          <p className="text-xl mb-8">
            Connect with mentors, financial advisors, and fellow community members to share knowledge and support
            your financial journey.
          </p>
          <form onSubmit={handleJoinCommunity} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-white text-black"
              required
            />
            <Button type="submit" className="bg-white text-green-700 hover:bg-gray-100">
              Join Community
            </Button>
          </form>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="max-w-4xl mx-auto mb-12">
        <h2 className="text-3xl font-bold text-center mb-2">Our Community Impact</h2>
        <p className="text-center text-gray-600 mb-8">
          Together, we're building economic power and addressing systemic disparities.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <Card className="text-center">
            <CardHeader className="pb-2">
              <div className="mx-auto bg-green-100 w-12 h-12 flex items-center justify-center rounded-full mb-2">
                <Users className="h-6 w-6 text-green-700" />
              </div>
              <CardTitle className="text-4xl font-bold">5,280+</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Active Community Members</p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardHeader className="pb-2">
              <div className="mx-auto bg-green-100 w-12 h-12 flex items-center justify-center rounded-full mb-2">
                <TrendingUp className="h-6 w-6 text-green-700" />
              </div>
              <CardTitle className="text-4xl font-bold">$4.2M</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Community Investments Made</p>
            </CardContent>
          </Card>
          
          <Card className="text-center">
            <CardHeader className="pb-2">
              <div className="mx-auto bg-green-100 w-12 h-12 flex items-center justify-center rounded-full mb-2">
                <Shield className="h-6 w-6 text-green-700" />
              </div>
              <CardTitle className="text-4xl font-bold">73</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">Policy Advocacy Initiatives</p>
            </CardContent>
          </Card>
        </div>
        
        {/* Data visualization section */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold mb-4">Addressing Systemic Disparities</h3>
          <p className="mb-6 text-gray-600">
            Our community works to highlight and address disparities like those evident in policing practices.
            By understanding these inequities, we can advocate for meaningful reform and build community-based solutions.
          </p>
          
          {policeStopsChart && (
            <div className="mb-6">
              <StatisticChart chartData={policeStopsChart} />
            </div>
          )}
          
          <div className="bg-amber-50 border-l-4 border-amber-500 p-6 text-amber-800">
            <h4 className="font-bold mb-2">Taking Action Together</h4>
            <p>
              As a community, we're identifying solutions through collective action, policy advocacy, 
              education, and economic empowerment. Join our forums and events to get involved.
            </p>
          </div>
        </div>
      </div>
      
      {/* Tabs for Community Features */}
      <div className="max-w-5xl mx-auto">
        <Tabs defaultValue={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-1 md:grid-cols-3">
            <TabsTrigger value="forums">
              <MessageSquare className="mr-2 h-4 w-4" />
              Discussion Forums
            </TabsTrigger>
            <TabsTrigger value="events">
              <Calendar className="mr-2 h-4 w-4" />
              Upcoming Events
            </TabsTrigger>
            <TabsTrigger value="resources">
              <BookOpen className="mr-2 h-4 w-4" />
              Resources
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="forums" className="mt-6">
            <div className="grid grid-cols-1 gap-6">
              <h3 className="text-2xl font-semibold">Join the Conversation</h3>
              <p className="text-gray-600 mb-4">
                Connect with community members, share knowledge, ask questions, and collaborate on solutions.
              </p>
              {discussionForums.map((forum) => (
                <Card key={forum.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle>{forum.title}</CardTitle>
                    <CardDescription>{forum.description}</CardDescription>
                  </CardHeader>
                  <CardFooter className="flex justify-between border-t pt-4">
                    <div className="text-sm text-gray-500">
                      <span className="font-medium">{forum.posts}</span> posts • <span className="font-medium">{forum.members}</span> members
                    </div>
                    <Button variant="outline" className="text-green-700 border-green-700 hover:bg-green-50">
                      View Forum
                    </Button>
                  </CardFooter>
                </Card>
              ))}
              
              <div className="flex justify-center mt-4">
                <Button className="bg-green-700 hover:bg-green-800">
                  View All Forums <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="events" className="mt-6">
            <div className="grid grid-cols-1 gap-6">
              <h3 className="text-2xl font-semibold">Upcoming Community Events</h3>
              <p className="text-gray-600 mb-4">
                Join us for workshops, networking events, and educational sessions to build knowledge and community connections.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {upcomingEvents.map((event) => (
                  <Card key={event.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-xl">{event.title}</CardTitle>
                          <CardDescription className="mt-2">{event.date} • {event.time}</CardDescription>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${event.type === "Virtual" ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"}`}>
                          {event.type}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600">Location: {event.location}</p>
                    </CardContent>
                    <CardFooter className="flex justify-end border-t pt-4">
                      <Button variant="outline" className="text-green-700 border-green-700 hover:bg-green-50">
                        Register
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
              
              <div className="mt-4">
                <Card className="bg-green-50">
                  <CardHeader>
                    <CardTitle>Host a Community Event</CardTitle>
                    <CardDescription>Share your knowledge and expertise with our community</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">
                      If you have expertise in finance, investing, entrepreneurship, or advocacy, consider 
                      hosting a workshop or discussion for our community. We provide support with promotion,
                      registration, and facilitation.
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Button className="bg-green-700 hover:bg-green-800">
                      Propose an Event
                    </Button>
                  </CardFooter>
                </Card>
              </div>
              
              <div className="flex justify-center mt-4">
                <Button className="bg-green-700 hover:bg-green-800">
                  View Full Calendar <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="resources" className="mt-6">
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
          </TabsContent>
        </Tabs>
      </div>
      
      {/* Community Guidelines */}
      <div className="max-w-4xl mx-auto mt-16">
        <h2 className="text-2xl font-bold mb-4">Community Guidelines</h2>
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold">Respect and Inclusion</h3>
                <p className="text-gray-600">
                  Our community is committed to creating a respectful and inclusive environment for all members.
                  Treat others with dignity and recognize the diversity of experiences within our community.
                </p>
              </div>
              <div>
                <h3 className="font-semibold">Constructive Dialogue</h3>
                <p className="text-gray-600">
                  Focus on constructive dialogue that advances our collective goals. Criticism should be
                  respectful and aimed at building better solutions.
                </p>
              </div>
              <div>
                <h3 className="font-semibold">Data-Driven Discussions</h3>
                <p className="text-gray-600">
                  Support claims with credible data and research when possible. We value evidence-based approaches
                  to addressing community challenges.
                </p>
              </div>
              <div>
                <h3 className="font-semibold">Community-Focused Solutions</h3>
                <p className="text-gray-600">
                  Prioritize solutions that build community wealth and address systemic issues. We're here to
                  create sustainable, long-term change.
                </p>
              </div>
              <div className="pt-2">
                <Button variant="outline">
                  Read Full Community Guidelines
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Call to Action */}
      <div className="max-w-4xl mx-auto text-center mt-20 mb-8">
        <h2 className="text-3xl font-bold mb-6">Join Us in Building Economic Equity</h2>
        <p className="text-lg mb-8">
          Black Equity Pulse is more than a platform—it's a movement to close the wealth gap through
          collective action, education, and strategic investment in our communities.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button size="lg" className="bg-green-700 hover:bg-green-800">
            Join Our Community <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button size="lg" variant="outline" className="border-green-700 text-green-700 hover:bg-green-50">
            Learn About Investing
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Community;
