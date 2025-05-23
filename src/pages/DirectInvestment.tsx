
import { ArrowRight, DollarSign, Briefcase, BarChart2, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import InvestmentTypeCard from "@/components/investments/InvestmentTypeCard";

const DirectInvestment = () => {
  const investmentTypes = [
    {
      id: "direct",
      title: "Direct Investment",
      description: "Directly invest in community projects and Black-owned businesses",
      icon: <DollarSign className="h-10 w-10 text-green-600" />,
      backgroundColor: "bg-green-50",
      features: [
        "Minimum investment: $100",
        "Choose specific projects",
        "Potential returns on investment"
      ],
      buttonText: "Invest Now",
      buttonLink: "/invest-now"
    },
    {
      id: "fund",
      title: "Community Fund",
      description: "Invest in a diversified portfolio of Black-owned businesses and community development",
      icon: <Briefcase className="h-10 w-10 text-blue-600" />,
      backgroundColor: "bg-blue-50",
      features: [
        "Minimum investment: $50",
        "Professionally managed portfolio",
        "Quarterly dividend payments"
      ],
      buttonText: "Explore Funds",
      buttonLink: "/explore-funds",
      buttonColor: "blue"
    },
    {
      id: "equity",
      title: "Equity Crowdfunding",
      description: "Become a shareholder in early-stage Black-owned startups with growth potential",
      icon: <BarChart2 className="h-10 w-10 text-purple-600" />,
      backgroundColor: "bg-purple-50",
      features: [
        "Minimum investment: $25",
        "Access to pre-vetted startups",
        "Potential for high returns"
      ],
      buttonText: "View Startups",
      buttonLink: "/investments/startups"
    }
  ];

  const featuredProjects = [
    {
      id: 1,
      title: "Tech Accelerator Program",
      category: "Technology",
      description: "Support a technology accelerator program focused on Black entrepreneurs in emerging markets.",
      funded: 65,
      goal: 100000,
      investors: 237,
      roi: "8-12% annually"
    },
    {
      id: 2,
      title: "Community Housing Development",
      category: "Real Estate",
      description: "Invest in affordable housing developments in historically Black neighborhoods.",
      funded: 82,
      goal: 500000,
      investors: 415,
      roi: "6-9% annually"
    },
    {
      id: 3,
      title: "Black Business Expansion Fund",
      category: "Small Business",
      description: "Support the growth of established Black-owned businesses with proven revenue models.",
      funded: 41,
      goal: 250000,
      investors: 189,
      roi: "7-11% annually"
    }
  ];

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-4xl mx-auto mb-8">
        <h1 className="text-4xl font-bold mb-4">Direct Investment Opportunities</h1>
        <p className="text-lg text-gray-600">
          Invest directly in Black-owned businesses and community projects to help close the wealth gap
          and create sustainable economic growth within the Black community.
        </p>
      </div>

      <div className="max-w-4xl mx-auto mb-12 p-6 bg-green-50 rounded-lg border border-green-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-green-800">Why Invest in the Black Community?</h2>
          <div className="bg-white rounded-full p-3 shadow-md">
            <DollarSign className="h-8 w-8 text-green-700" />
          </div>
        </div>
        <p className="mb-6 text-gray-700">
          By investing in Black-owned businesses and community projects, you're helping to address historical 
          inequities and create sustainable wealth within the Black community. Our goal is to flip the Black-White 
          wealth gap by 2040 through strategic investments and community empowerment.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-bold mb-1">7.8x</h3>
            <p className="text-sm text-gray-600">Current Black-White wealth gap ratio</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-bold mb-1">$24,100</h3>
            <p className="text-sm text-gray-600">Median Black household net worth</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-bold mb-1">$188,200</h3>
            <p className="text-sm text-gray-600">Median White household net worth</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto mb-16">
        <h2 className="text-2xl font-bold mb-6">Investment Options</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {investmentTypes.map((type) => (
            <InvestmentTypeCard 
              key={type.id}
              title={type.title}
              description={type.description}
              icon={type.icon}
              backgroundColor={type.backgroundColor}
              features={type.features}
              buttonText={type.buttonText}
              buttonLink={type.buttonLink}
              buttonColor={type.buttonColor}
            />
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto mb-16">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Featured Investment Projects</h2>
          <Button variant="outline" className="flex items-center gap-1" asChild>
            <Link to="/investments/all">
              View All Projects <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <Card key={project.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start mb-2">
                  <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
                    {project.category}
                  </Badge>
                  <Badge variant="outline" className="border-amber-400 text-amber-600">
                    {project.roi}
                  </Badge>
                </div>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent className="pb-2">
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-500">Funding Goal</span>
                      <span className="font-medium">${project.goal.toLocaleString()}</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div 
                        className="bg-green-600 h-2.5 rounded-full" 
                        style={{ width: `${project.funded}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-sm mt-1">
                      <span className="text-green-700 font-medium">{project.funded}% funded</span>
                      <span className="text-gray-500">{project.investors} investors</span>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="green" className="w-full flex justify-between items-center" asChild>
                  <Link to={`/invest-now?projectId=${project.id}&projectName=${encodeURIComponent(project.title)}`}>
                    <span>Invest Now</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>

      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Investment Guide</CardTitle>
            <CardDescription>Learn more about how investing in the Black community works</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border p-4">
              <h3 className="font-semibold mb-2">How does it work?</h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-700 pl-4">
                <li>Browse investment opportunities and choose projects that align with your values</li>
                <li>Complete the investment application and select your investment amount</li>
                <li>Review your investment details and confirm your contribution</li>
                <li>Receive quarterly updates on your investment performance</li>
                <li>Track your impact and watch your investment grow</li>
              </ol>
            </div>
            
            <div className="rounded-lg border p-4">
              <h3 className="font-semibold mb-2">Investment FAQ</h3>
              <div className="space-y-3">
                <div>
                  <p className="font-medium">What is the minimum investment amount?</p>
                  <p className="text-gray-600">Minimum investments start at $25 for crowdfunding opportunities and $100 for direct investments.</p>
                </div>
                <Separator />
                <div>
                  <p className="font-medium">How are projects vetted?</p>
                  <p className="text-gray-600">All projects undergo a rigorous vetting process including business plan analysis, financial review, and impact assessment.</p>
                </div>
                <Separator />
                <div>
                  <p className="font-medium">What returns can I expect?</p>
                  <p className="text-gray-600">Returns vary by project type, ranging from 3-12% annually depending on risk profile and industry.</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DirectInvestment;
