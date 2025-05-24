import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, BarChart3, TrendingUp, Building, DollarSign, Users, Target, PiggyBank, Briefcase } from "lucide-react";
import { Link } from "react-router-dom";

const AllInvestmentOpportunities = () => {
  const [selectedSector, setSelectedSector] = useState("all");

  const investmentOpportunities = [
    {
      id: 1,
      title: "Black-Owned Tech Startup Fund",
      description: "Supporting innovative technology companies founded by Black entrepreneurs",
      sector: "technology",
      minimumInvestment: 1000,
      expectedReturn: "12-18%",
      riskLevel: "Medium",
      fundingGoal: 500000,
      currentFunding: 340000,
      investorCount: 87,
      timeframe: "3-5 years"
    },
    {
      id: 2,
      title: "Community Real Estate Development",
      description: "Affordable housing development in underserved Black communities",
      sector: "real-estate",
      minimumInvestment: 2500,
      expectedReturn: "8-12%", 
      riskLevel: "Low",
      fundingGoal: 1200000,
      currentFunding: 950000,
      investorCount: 156,
      timeframe: "5-7 years"
    },
    {
      id: 3,
      title: "Black Business Accelerator",
      description: "Supporting early-stage Black-owned businesses across multiple industries",
      sector: "business",
      minimumInvestment: 500,
      expectedReturn: "15-25%",
      riskLevel: "High",
      fundingGoal: 300000,
      currentFunding: 185000,
      investorCount: 203,
      timeframe: "2-4 years"
    },
    {
      id: 4,
      title: "Educational Technology Platform",
      description: "EdTech platform focused on improving educational outcomes in Black communities",
      sector: "education",
      minimumInvestment: 750,
      expectedReturn: "10-16%",
      riskLevel: "Medium",
      fundingGoal: 800000,
      currentFunding: 620000,
      investorCount: 142,
      timeframe: "3-5 years"
    },
    {
      id: 5,
      title: "Healthcare Access Initiative",
      description: "Improving healthcare accessibility and quality in Black communities",
      sector: "healthcare",
      minimumInvestment: 1500,
      expectedReturn: "7-11%",
      riskLevel: "Low",
      fundingGoal: 600000,
      currentFunding: 420000,
      investorCount: 98,
      timeframe: "4-6 years"
    },
    {
      id: 6,
      title: "Financial Services Innovation",
      description: "FinTech solutions addressing banking gaps in Black communities",
      sector: "fintech",
      minimumInvestment: 1200,
      expectedReturn: "14-20%",
      riskLevel: "Medium-High",
      fundingGoal: 450000,
      currentFunding: 280000,
      investorCount: 67,
      timeframe: "3-5 years"
    }
  ];

  const sectors = [
    { id: "all", label: "All Sectors", icon: Target },
    { id: "technology", label: "Technology", icon: BarChart3 },
    { id: "real-estate", label: "Real Estate", icon: Building },
    { id: "business", label: "Business", icon: Briefcase },
    { id: "education", label: "Education", icon: Users },
    { id: "healthcare", label: "Healthcare", icon: TrendingUp },
    { id: "fintech", label: "FinTech", icon: DollarSign }
  ];

  const filteredOpportunities = selectedSector === "all" 
    ? investmentOpportunities 
    : investmentOpportunities.filter(opp => opp.sector === selectedSector);

  const getRiskColor = (risk: string) => {
    switch(risk) {
      case "Low": return "bg-green-100 text-green-800";
      case "Medium": return "bg-yellow-100 text-yellow-800";
      case "Medium-High": return "bg-orange-100 text-orange-800";
      case "High": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-green-700 text-white py-16 px-6 md:px-8">
        <div className="container mx-auto max-w-6xl">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            All Investment Opportunities
          </h1>
          <p className="text-lg mb-8 text-gray-100 md:w-3/4">
            Explore our complete portfolio of investment opportunities designed to build wealth 
            within the Black community while generating competitive returns.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/comprehensive-analytics">
              <Button className="bg-white text-green-800 hover:bg-gray-100 flex items-center gap-2 font-medium px-6 py-3 min-h-[48px]">
                <BarChart3 className="h-4 w-4" />
                <span className="text-green-800">View Comprehensive Analytics & Statistics</span>
              </Button>
            </Link>
            <Link to="/start-investment-journey">
              <Button 
                variant="outline" 
                className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-green-800 font-medium px-6 py-3 min-h-[48px]"
              >
                <span className="text-white hover:text-green-800">Start Your Journey</span>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Filters */}
      <div className="container mx-auto max-w-6xl py-8 px-6 md:px-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Filter by Sector</h2>
          <div className="flex flex-wrap gap-2">
            {sectors.map(sector => {
              const Icon = sector.icon;
              return (
                <Button
                  key={sector.id}
                  variant={selectedSector === sector.id ? "default" : "outline"}
                  onClick={() => setSelectedSector(sector.id)}
                  className="flex items-center gap-2"
                >
                  <Icon className="h-4 w-4" />
                  {sector.label}
                </Button>
              );
            })}
          </div>
        </div>

        {/* Investment Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredOpportunities.map((opportunity) => (
            <Card key={opportunity.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl mb-2">{opportunity.title}</CardTitle>
                    <CardDescription>{opportunity.description}</CardDescription>
                  </div>
                  <Badge className={getRiskColor(opportunity.riskLevel)}>
                    {opportunity.riskLevel} Risk
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Minimum Investment</p>
                    <p className="font-semibold">${opportunity.minimumInvestment.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Expected Return</p>
                    <p className="font-semibold text-green-600">{opportunity.expectedReturn}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Timeframe</p>
                    <p className="font-semibold">{opportunity.timeframe}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Investors</p>
                    <p className="font-semibold">{opportunity.investorCount}</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Funding Progress</span>
                    <span>{Math.round((opportunity.currentFunding / opportunity.fundingGoal) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full transition-all"
                      style={{ width: `${(opportunity.currentFunding / opportunity.fundingGoal) * 100}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>${opportunity.currentFunding.toLocaleString()} raised</span>
                    <span>${opportunity.fundingGoal.toLocaleString()} goal</span>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <Link to={`/investments/${opportunity.id}`} className="flex-1">
                    <Button className="w-full">
                      View Details
                    </Button>
                  </Link>
                  <Link to="/invest-now" className="flex-1">
                    <Button variant="outline" className="w-full">
                      Invest Now
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Impact Statistics */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="text-center">
            <CardContent className="p-6">
              <DollarSign className="h-8 w-8 text-green-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">$4.2M</div>
              <p className="text-sm text-gray-600">Total Capital Raised</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <Users className="h-8 w-8 text-blue-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">753</div>
              <p className="text-sm text-gray-600">Active Investors</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <Building className="h-8 w-8 text-purple-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">42</div>
              <p className="text-sm text-gray-600">Funded Projects</p>
            </CardContent>
          </Card>
          <Card className="text-center">
            <CardContent className="p-6">
              <TrendingUp className="h-8 w-8 text-orange-600 mx-auto mb-2" />
              <div className="text-2xl font-bold">13.4%</div>
              <p className="text-sm text-gray-600">Average Return</p>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <Card className="mt-16 bg-green-700 text-white">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4 text-white">Ready to Start Investing?</h3>
            <p className="text-lg mb-6 text-green-100">
              Join hundreds of investors building wealth within the Black community
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/start-investment-journey">
                <Button className="bg-white text-green-800 hover:bg-gray-100 font-medium px-6 py-3 min-h-[48px]">
                  <span className="text-green-800">Start Assessment</span>
                </Button>
              </Link>
              <Link to="/comprehensive-analytics">
                <Button 
                  variant="outline" 
                  className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-green-800 font-medium px-6 py-3 min-h-[48px]"
                >
                  <span className="text-white hover:text-green-800">View Analytics</span>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AllInvestmentOpportunities;
