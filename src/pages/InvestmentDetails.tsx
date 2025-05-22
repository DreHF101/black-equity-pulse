
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, ChevronRight, Users, TrendingUp, Clock, CreditCard, PieChart, FileText } from "lucide-react";
import { useState, useEffect } from "react";

// Define the investment opportunity interface
interface InvestmentOpportunity {
  id: number;
  title: string;
  description: string;
  minInvestment: string;
  projectedReturn: string;
  category: string;
  fullDescription?: string;
  teamSize?: string;
  riskLevel?: string;
  duration?: string;
  investmentType?: string;
  sectors?: string[];
  documents?: {name: string, url: string}[];
}

// Mock data for investment opportunities
const investmentOpportunities: InvestmentOpportunity[] = [
  {
    id: 1,
    title: "Black-Owned Tech Accelerator",
    description: "Investment opportunity in a tech accelerator focused on Black entrepreneurs in emerging markets.",
    fullDescription: "The Black-Owned Tech Accelerator provides capital, mentorship, and resources to early-stage tech startups led by Black entrepreneurs. This investment opportunity allows you to participate in the growth of innovative companies addressing market gaps with scalable solutions. Your investment funds operational costs, seed funding for portfolio startups, and program development that directly benefits Black tech entrepreneurs.",
    minInvestment: "$500",
    projectedReturn: "8-12% annually",
    category: "Tech",
    teamSize: "8 expert mentors",
    riskLevel: "Moderate",
    duration: "3-5 years",
    investmentType: "Equity",
    sectors: ["Software", "FinTech", "EdTech", "HealthTech"],
    documents: [
      {name: "Investment Prospectus", url: "#"},
      {name: "Past Performance Report", url: "#"},
      {name: "Term Sheet", url: "#"},
    ]
  },
  {
    id: 2,
    title: "Community Real Estate Fund",
    description: "Investment in affordable housing and commercial real estate in historically Black neighborhoods.",
    fullDescription: "The Community Real Estate Fund focuses on acquiring, developing, and managing residential and commercial properties in historically Black neighborhoods. This fund addresses housing affordability while creating economic opportunities through strategic property development. Investments support the renovation of existing properties and development of new affordable housing units, with a focus on sustainable community growth without displacement.",
    minInvestment: "$1,000",
    projectedReturn: "6-9% annually",
    category: "Real Estate",
    teamSize: "12 real estate professionals",
    riskLevel: "Low-Moderate",
    duration: "5-7 years",
    investmentType: "REIT Structure",
    sectors: ["Residential Housing", "Commercial Space", "Mixed-Use Development"],
    documents: [
      {name: "Fund Structure Document", url: "#"},
      {name: "Property Portfolio", url: "#"},
      {name: "Market Analysis Report", url: "#"},
    ]
  },
  {
    id: 3,
    title: "Black Business Expansion Fund",
    description: "Support the growth of established Black-owned businesses with proven revenue models.",
    fullDescription: "The Black Business Expansion Fund provides growth capital to established Black-owned businesses looking to scale operations, enter new markets, or develop new product lines. These businesses have already demonstrated market viability with consistent revenue streams. Your investment directly supports business expansion, job creation within Black communities, and wealth building for Black entrepreneurs and their employees.",
    minInvestment: "$250",
    projectedReturn: "7-11% annually",
    category: "Business",
    teamSize: "6 business analysts and advisors",
    riskLevel: "Moderate",
    duration: "2-4 years",
    investmentType: "Revenue Share",
    sectors: ["Retail", "Food & Beverage", "Professional Services", "Manufacturing"],
    documents: [
      {name: "Business Selection Criteria", url: "#"},
      {name: "Portfolio Companies", url: "#"},
      {name: "Investment Strategy", url: "#"},
    ]
  },
];

const InvestmentDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [investment, setInvestment] = useState<InvestmentOpportunity | null>(null);

  useEffect(() => {
    if (id) {
      // Find the investment with the matching ID
      const foundInvestment = investmentOpportunities.find(
        (item) => item.id === parseInt(id)
      );
      setInvestment(foundInvestment || null);
    }
  }, [id]);

  if (!investment) {
    return (
      <div className="container mx-auto py-10 text-center">
        <h2 className="text-2xl font-bold">Investment opportunity not found</h2>
        <Button className="mt-4" asChild>
          <Link to="/investments">Back to Investments</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <Link to="/investments" className="flex items-center text-gray-600 hover:text-black mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Investments
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h1 className="text-3xl font-bold mb-2">{investment.title}</h1>
          <div className="flex items-center mb-6">
            <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full mr-2">
              {investment.category}
            </span>
            <span className="text-gray-500 text-sm">ID: {investment.id}</span>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Investment Overview</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-6">{investment.fullDescription}</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start">
                  <div className="bg-gray-100 p-2 rounded-full mr-3">
                    <CreditCard className="h-5 w-5 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">Minimum Investment</h3>
                    <p className="text-gray-600">{investment.minInvestment}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-gray-100 p-2 rounded-full mr-3">
                    <TrendingUp className="h-5 w-5 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">Projected Return</h3>
                    <p className="text-gray-600">{investment.projectedReturn}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-gray-100 p-2 rounded-full mr-3">
                    <Users className="h-5 w-5 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">Team Size</h3>
                    <p className="text-gray-600">{investment.teamSize}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="bg-gray-100 p-2 rounded-full mr-3">
                    <Clock className="h-5 w-5 text-gray-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">Investment Duration</h3>
                    <p className="text-gray-600">{investment.duration}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Investment Sectors</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {investment.sectors?.map((sector, index) => (
                  <span key={index} className="bg-gray-100 text-gray-800 text-sm font-medium px-3 py-1 rounded">
                    {sector}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Documents</CardTitle>
              <CardDescription>Review these documents before investing</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {investment.documents?.map((doc, index) => (
                  <li key={index}>
                    <Link 
                      to={doc.url} 
                      className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-md border border-gray-100"
                    >
                      <div className="flex items-center">
                        <FileText className="h-5 w-5 text-gray-500 mr-3" />
                        <span>{doc.name}</span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-gray-400" />
                    </Link>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="sticky top-6">
            <CardHeader>
              <CardTitle>Investment Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Risk Level</h3>
                <p className="font-medium">{investment.riskLevel}</p>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Investment Type</h3>
                <p className="font-medium">{investment.investmentType}</p>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Minimum Investment</h3>
                <p className="font-medium">{investment.minInvestment}</p>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Projected Return</h3>
                <p className="font-medium">{investment.projectedReturn}</p>
              </div>
              
              <div className="pt-4">
                <Button className="w-full bg-green-700 hover:bg-green-800">
                  Invest Now
                </Button>
                
                <Button variant="outline" className="w-full mt-3">
                  Schedule a Consultation
                </Button>
              </div>
              
              <div className="text-center text-sm text-gray-500 pt-2">
                <p>Questions? Contact our investment team</p>
                <p className="font-medium">invest@blackequitypulse.org</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default InvestmentDetails;
