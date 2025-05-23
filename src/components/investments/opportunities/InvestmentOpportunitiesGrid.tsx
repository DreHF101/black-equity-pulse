
import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";
import { 
  TrendingUp, 
  Building, 
  Briefcase, 
  GraduationCap, 
  Heart, 
  DollarSign,
  Clock,
  Users,
  ArrowRight
} from "lucide-react";

interface InvestmentOpportunitiesGridProps {
  searchQuery: string;
  selectedCategory: string;
  minInvestment: number;
  sortBy: string;
}

const allOpportunities = [
  {
    id: "tech-accelerator-1",
    title: "Black Tech Accelerator Fund",
    description: "Supporting early-stage Black tech entrepreneurs with mentorship and capital.",
    category: "Technology",
    minInvestment: 500,
    targetAmount: 2000000,
    raisedAmount: 1350000,
    projectedReturn: "12-18%",
    riskLevel: "Medium",
    timeline: "3-5 years",
    investors: 234,
    daysLeft: 45,
    icon: <TrendingUp className="h-8 w-8 text-blue-600" />,
    tags: ["Tech", "Startups", "Mentorship"],
    featured: true
  },
  {
    id: "real-estate-fund-1",
    title: "Community Housing Development",
    description: "Affordable housing projects in historically Black neighborhoods.",
    category: "Real Estate",
    minInvestment: 1000,
    targetAmount: 5000000,
    raisedAmount: 3200000,
    projectedReturn: "8-12%",
    riskLevel: "Low",
    timeline: "5-7 years",
    investors: 156,
    daysLeft: 60,
    icon: <Building className="h-8 w-8 text-green-600" />,
    tags: ["Housing", "Community", "Development"],
    featured: true
  },
  {
    id: "small-business-fund-1",
    title: "Black Business Growth Fund",
    description: "Providing capital to established Black-owned businesses for expansion.",
    category: "Business",
    minInvestment: 250,
    targetAmount: 1500000,
    raisedAmount: 950000,
    projectedReturn: "10-15%",
    riskLevel: "Medium",
    timeline: "2-4 years",
    investors: 342,
    daysLeft: 30,
    icon: <Briefcase className="h-8 w-8 text-purple-600" />,
    tags: ["SMB", "Growth", "Expansion"],
    featured: false
  },
  {
    id: "education-fund-1",
    title: "Educational Technology Initiative",
    description: "Technology solutions addressing education gaps in Black communities.",
    category: "Education",
    minInvestment: 100,
    targetAmount: 800000,
    raisedAmount: 425000,
    projectedReturn: "7-11%",
    riskLevel: "Medium",
    timeline: "3-5 years",
    investors: 189,
    daysLeft: 75,
    icon: <GraduationCap className="h-8 w-8 text-orange-600" />,
    tags: ["EdTech", "Innovation", "Youth"],
    featured: false
  },
  {
    id: "health-fund-1",
    title: "Health Equity Ventures",
    description: "Healthcare startups focused on eliminating health disparities.",
    category: "Healthcare",
    minInvestment: 750,
    targetAmount: 3000000,
    raisedAmount: 1800000,
    projectedReturn: "9-14%",
    riskLevel: "Medium-High",
    timeline: "4-6 years",
    investors: 98,
    daysLeft: 90,
    icon: <Heart className="h-8 w-8 text-red-600" />,
    tags: ["Healthcare", "Innovation", "Equity"],
    featured: true
  },
  {
    id: "fintech-fund-1",
    title: "Financial Inclusion Platform",
    description: "Banking and financial services for underbanked communities.",
    category: "Finance",
    minInvestment: 300,
    targetAmount: 2500000,
    raisedAmount: 1650000,
    projectedReturn: "11-16%",
    riskLevel: "Medium",
    timeline: "3-5 years",
    investors: 267,
    daysLeft: 40,
    icon: <DollarSign className="h-8 w-8 text-emerald-600" />,
    tags: ["FinTech", "Banking", "Inclusion"],
    featured: false
  }
];

const InvestmentOpportunitiesGrid = ({ 
  searchQuery, 
  selectedCategory, 
  minInvestment, 
  sortBy 
}: InvestmentOpportunitiesGridProps) => {
  const filteredOpportunities = useMemo(() => {
    let filtered = allOpportunities.filter(opportunity => {
      const matchesSearch = opportunity.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           opportunity.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === "all" || opportunity.category === selectedCategory;
      const matchesInvestment = opportunity.minInvestment >= minInvestment;
      
      return matchesSearch && matchesCategory && matchesInvestment;
    });

    // Sort opportunities
    switch (sortBy) {
      case "amount-high":
        filtered.sort((a, b) => b.targetAmount - a.targetAmount);
        break;
      case "amount-low":
        filtered.sort((a, b) => a.targetAmount - b.targetAmount);
        break;
      case "return-high":
        filtered.sort((a, b) => parseFloat(b.projectedReturn.split("-")[1]) - parseFloat(a.projectedReturn.split("-")[1]));
        break;
      case "deadline":
        filtered.sort((a, b) => a.daysLeft - b.daysLeft);
        break;
      case "featured":
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
      default: // newest
        break;
    }

    return filtered;
  }, [searchQuery, selectedCategory, minInvestment, sortBy]);

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Low": return "bg-green-100 text-green-800";
      case "Medium": return "bg-yellow-100 text-yellow-800";
      case "Medium-High": return "bg-orange-100 text-orange-800";
      case "High": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">
          {filteredOpportunities.length} Investment Opportunities
        </h2>
        <div className="text-sm text-gray-600">
          Total Target: ${filteredOpportunities.reduce((sum, opp) => sum + opp.targetAmount, 0).toLocaleString()}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredOpportunities.map((opportunity) => {
          const progressPercentage = (opportunity.raisedAmount / opportunity.targetAmount) * 100;
          
          return (
            <Card key={opportunity.id} className={`hover:shadow-lg transition-shadow ${opportunity.featured ? 'ring-2 ring-green-200' : ''}`}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    {opportunity.icon}
                    <div>
                      <CardTitle className="text-lg">{opportunity.title}</CardTitle>
                      <CardDescription className="text-sm">{opportunity.category}</CardDescription>
                    </div>
                  </div>
                  {opportunity.featured && (
                    <Badge className="bg-green-100 text-green-800">Featured</Badge>
                  )}
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <p className="text-gray-600 text-sm">{opportunity.description}</p>
                
                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{progressPercentage.toFixed(1)}%</span>
                  </div>
                  <Progress value={progressPercentage} className="h-2" />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>${opportunity.raisedAmount.toLocaleString()} raised</span>
                    <span>${opportunity.targetAmount.toLocaleString()} goal</span>
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Min Investment:</span>
                    <div className="font-medium">${opportunity.minInvestment}</div>
                  </div>
                  <div>
                    <span className="text-gray-500">Projected Return:</span>
                    <div className="font-medium">{opportunity.projectedReturn}</div>
                  </div>
                  <div>
                    <span className="text-gray-500">Timeline:</span>
                    <div className="font-medium">{opportunity.timeline}</div>
                  </div>
                  <div>
                    <span className="text-gray-500">Risk Level:</span>
                    <Badge className={`text-xs ${getRiskColor(opportunity.riskLevel)}`}>
                      {opportunity.riskLevel}
                    </Badge>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4 text-gray-400" />
                    <span>{opportunity.investors} investors</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <span>{opportunity.daysLeft} days left</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {opportunity.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              
              <CardFooter className="flex gap-2">
                <Button className="flex-1" asChild>
                  <Link to={`/investments/${opportunity.id}`}>
                    <span>View Details</span>
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
                <Button variant="outline" size="sm">
                  Save
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      {filteredOpportunities.length === 0 && (
        <div className="text-center py-12">
          <p className="text-xl text-gray-500 mb-4">No investment opportunities found</p>
          <p className="text-gray-400">Try adjusting your filters to see more results</p>
        </div>
      )}
    </div>
  );
};

export default InvestmentOpportunitiesGrid;
