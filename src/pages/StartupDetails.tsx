import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { 
  ArrowLeft, 
  Calendar,
  DollarSign, 
  Users,
  Building,
  LineChart,
  Clock,
  ExternalLink,
  CheckCircle2,
  FileText
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { allStartups } from "@/data/startups";

const StartupDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [activeTab, setActiveTab] = useState("overview");
  
  const startup = allStartups.find(s => s.id === id);
  
  if (!startup) {
    return (
      <div className="container mx-auto py-8 px-4 text-center">
        <h1 className="text-3xl font-bold mb-4">Startup Not Found</h1>
        <p className="mb-4">The startup you're looking for doesn't exist or has been removed.</p>
        <Link to="/investments/startups">
          <Button>Back to All Startups</Button>
        </Link>
      </div>
    );
  }
  
  const progress = (startup.fundingRaised / startup.fundingGoal) * 100;
  
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="mb-6">
        <Link to="/investments/startups" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to All Startups
        </Link>
        
        <div className="flex flex-wrap justify-between items-start gap-4">
          <div className="flex items-center gap-4">
            {startup.logoUrl && (
              <img 
                src={startup.logoUrl} 
                alt={`${startup.name} logo`} 
                className="w-16 h-16 rounded-md object-contain bg-gray-100"
              />
            )}
            
            <div>
              <h1 className="text-3xl font-bold">{startup.name}</h1>
              <div className="flex items-center gap-2 text-gray-500">
                <Building className="h-4 w-4" />
                <span>{startup.location}</span>
                <Badge className={`bg-${startup.industry === 'Tech' ? 'purple' : startup.industry === 'Finance' ? 'blue' : 'green'}-100 text-${startup.industry === 'Tech' ? 'purple' : startup.industry === 'Finance' ? 'blue' : 'green'}-800 ml-2`}>
                  {startup.industry}
                </Badge>
              </div>
            </div>
          </div>
          
          <Button 
            className="bg-purple-600 hover:bg-purple-700" 
            size="lg"
            onClick={() => window.location.href = `/invest-now?projectId=${startup.id}&projectName=${encodeURIComponent(startup.name)}`}
          >
            Invest Now
          </Button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Tabs defaultValue="overview" onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="team">Team</TabsTrigger>
              <TabsTrigger value="financials">Financials</TabsTrigger>
              <TabsTrigger value="updates">Updates</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="py-6 space-y-6">
              <div>
                <h2 className="text-2xl font-semibold mb-4">About {startup.name}</h2>
                <p className="text-gray-700 mb-4">{startup.description || startup.shortDescription}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
                  <div className="flex items-start gap-3">
                    <div className="bg-purple-100 p-2 rounded-full">
                      <CheckCircle2 className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-medium">Problem</h3>
                      <p className="text-sm text-gray-600">
                        {startup.problem || "Addressing key challenges in the market with innovative solutions."}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-purple-100 p-2 rounded-full">
                      <CheckCircle2 className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-medium">Solution</h3>
                      <p className="text-sm text-gray-600">
                        {startup.solution || "Providing a unique approach that differentiates from competitors."}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-purple-100 p-2 rounded-full">
                      <CheckCircle2 className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-medium">Market Opportunity</h3>
                      <p className="text-sm text-gray-600">
                        {startup.marketOpportunity || "Targeting a growing market with significant revenue potential."}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-purple-100 p-2 rounded-full">
                      <CheckCircle2 className="h-5 w-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-medium">Traction</h3>
                      <p className="text-sm text-gray-600">
                        {startup.traction || `Growing at ${startup.growthRate}% with strong customer acquisition.`}
                      </p>
                    </div>
                  </div>
                </div>
                
                {startup.videoUrl && (
                  <div className="aspect-video w-full rounded-lg overflow-hidden bg-gray-100 mb-6">
                    <iframe 
                      width="100%" 
                      height="100%" 
                      src={startup.videoUrl} 
                      title={`${startup.name} pitch video`}
                      allowFullScreen
                      className="border-0"
                    ></iframe>
                  </div>
                )}
              </div>
              
              <div>
                <h2 className="text-2xl font-semibold mb-4">Community Impact</h2>
                <p className="text-gray-700 mb-4">
                  {startup.communityImpact || 
                   `${startup.name} is committed to creating economic opportunities within the Black community through job creation, wealth building, and addressing specific needs within underserved communities.`}
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                  <Card className="text-center">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-2xl font-bold">{startup.jobsCreated || "20+"}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600">Jobs Created</p>
                    </CardContent>
                  </Card>
                  <Card className="text-center">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-2xl font-bold">{startup.communityInvestment || "$250K+"}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-600">Community Investment</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="team" className="py-6">
              <h2 className="text-2xl font-semibold mb-6">Leadership Team</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(startup.team || defaultTeam).map((member, index) => (
                  <Card key={index} className="overflow-hidden">
                    <div className="flex flex-col md:flex-row">
                      <div className="md:w-1/3">
                        <img 
                          src={member.photoUrl || "/placeholder.svg"} 
                          alt={member.name} 
                          className="w-full h-40 md:h-full object-cover"
                        />
                      </div>
                      <div className="md:w-2/3 p-4">
                        <h3 className="font-bold text-lg mb-1">{member.name}</h3>
                        <p className="text-purple-600 text-sm mb-2">{member.role}</p>
                        <p className="text-gray-600 text-sm">{member.bio}</p>
                        
                        {member.linkedin && (
                          <a 
                            href={member.linkedin} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-purple-600 hover:text-purple-800 mt-2 text-sm"
                          >
                            LinkedIn Profile
                            <ExternalLink className="h-3 w-3 ml-1" />
                          </a>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="financials" className="py-6">
              <h2 className="text-2xl font-semibold mb-6">Financial Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Revenue Growth</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-purple-600 mb-1">
                      {startup.revenueGrowth || "175%"}
                    </div>
                    <p className="text-sm text-gray-600">Year-over-year growth</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Annual Revenue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-purple-600 mb-1">
                      {startup.annualRevenue || "$850K"}
                    </div>
                    <p className="text-sm text-gray-600">Current annual run rate</p>
                  </CardContent>
                </Card>
              </div>
              
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>Use of Funds</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {(startup.useOfFunds || defaultUseOfFunds).map((item, index) => (
                      <div key={index}>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium">{item.category}</span>
                          <span className="text-sm font-medium">{item.percentage}%</span>
                        </div>
                        <Progress value={item.percentage} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
              
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="font-medium mb-4">Financial Documents</h3>
                <div className="space-y-2">
                  <a 
                    href="#" 
                    className="flex items-center justify-between p-3 bg-white hover:bg-gray-50 border border-gray-200 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-purple-600" />
                      <span>Financial Projections.pdf</span>
                    </div>
                    <ExternalLink className="h-4 w-4 text-gray-500" />
                  </a>
                  <a 
                    href="#" 
                    className="flex items-center justify-between p-3 bg-white hover:bg-gray-50 border border-gray-200 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-purple-600" />
                      <span>Business Plan.pdf</span>
                    </div>
                    <ExternalLink className="h-4 w-4 text-gray-500" />
                  </a>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="updates" className="py-6">
              <h2 className="text-2xl font-semibold mb-6">Company Updates</h2>
              <div className="space-y-6">
                {(startup.updates || defaultUpdates).map((update, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <CardTitle>{update.title}</CardTitle>
                        <Badge variant="outline" className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {update.date}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-700">{update.content}</p>
                      
                      {update.link && (
                        <a 
                          href={update.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center mt-4 text-purple-600 hover:text-purple-800"
                        >
                          Read more
                          <ExternalLink className="h-3 w-3 ml-1" />
                        </a>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
        
        <div>
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle>Investment Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex justify-between mb-1 text-sm">
                  <span>Raised: ${startup.fundingRaised.toLocaleString()}</span>
                  <span>Goal: ${startup.fundingGoal.toLocaleString()}</span>
                </div>
                <Progress value={progress} className="h-2 mb-2" />
                <div className="flex justify-between text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Users className="h-3 w-3" />
                    <span>{startup.investors} investors</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{startup.daysLeft} days left</span>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-gray-500">Min Investment</p>
                  <p className="font-semibold">${startup.minInvestment}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Share Price</p>
                  <p className="font-semibold">${startup.sharePrice}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Valuation</p>
                  <p className="font-semibold">${startup.valuation.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Investment Type</p>
                  <p className="font-semibold">Equity</p>
                </div>
              </div>
              
              <div className="pt-2">
                <Button 
                  className="w-full bg-purple-600 hover:bg-purple-700" 
                  size="lg"
                  onClick={() => window.location.href = `/invest-now?projectId=${startup.id}&projectName=${encodeURIComponent(startup.name)}`}
                >
                  Invest Now
                </Button>
                
                <div className="flex items-center justify-center gap-2 mt-4">
                  <Button variant="outline" size="sm" className="w-full">
                    Share
                  </Button>
                  <Button variant="outline" size="sm" className="w-full">
                    Save
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

const defaultTeam = [
  {
    name: "Jasmine Williams",
    role: "CEO & Founder",
    bio: "Serial entrepreneur with 10+ years of experience in the tech industry. Previously founded two successful startups.",
    photoUrl: "/placeholder.svg",
    linkedin: "https://linkedin.com"
  },
  {
    name: "Marcus Johnson",
    role: "CTO",
    bio: "Former senior engineer at Google with expertise in AI and machine learning. MS in Computer Science from MIT.",
    photoUrl: "/placeholder.svg",
    linkedin: "https://linkedin.com"
  },
  {
    name: "Aisha Thompson",
    role: "COO",
    bio: "Operations expert with background in scaling startups from seed to Series B. MBA from Wharton.",
    photoUrl: "/placeholder.svg",
    linkedin: "https://linkedin.com"
  }
];

const defaultUseOfFunds = [
  { category: "Product Development", percentage: 40 },
  { category: "Marketing & Sales", percentage: 30 },
  { category: "Operations", percentage: 20 },
  { category: "Legal & Compliance", percentage: 10 }
];

const defaultUpdates = [
  {
    title: "Q1 2025 Results Exceed Expectations",
    date: "April 15, 2025",
    content: "We're excited to announce that we've exceeded our Q1 2025 targets by 27%. Our customer acquisition costs have decreased by 18% while our retention rate has improved to 92%.",
    link: ""
  },
  {
    title: "New Strategic Partnership Announced",
    date: "March 8, 2025",
    content: "We've finalized a strategic partnership with IndustryLeader Inc. that will expand our market reach and provide additional distribution channels for our products.",
    link: ""
  },
  {
    title: "Product Launch Success",
    date: "February 12, 2025",
    content: "Our new product line has launched successfully with over 5,000 sign-ups in the first week, exceeding our projections by 40%.",
    link: ""
  }
];

export default StartupDetails;
