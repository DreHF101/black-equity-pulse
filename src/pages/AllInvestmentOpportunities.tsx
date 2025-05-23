
import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, DollarSign, TrendingUp, BriefcaseBusiness, Building, Briefcase, GraduationCap, Heart, BarChart3 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { investmentOpportunities } from "@/components/investments/InvestmentData";

const AllInvestments = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");

  const allOpportunities = investmentOpportunities;

  const filteredOpportunities = allOpportunities.filter(opportunity => {
    const matchesSearch = opportunity.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         opportunity.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === "all" || opportunity.category === filter;
    return matchesSearch && matchesFilter;
  });

  const categories = ["all", ...new Set(allOpportunities.map(item => item.category))];

  const getCategoryIcon = (category: string) => {
    switch(category) {
      case "Tech":
        return <TrendingUp className="h-10 w-10 text-green-600" />;
      case "Real Estate":
        return <Building className="h-10 w-10 text-green-600" />;
      case "Business":
        return <Briefcase className="h-10 w-10 text-green-600" />;
      case "Education":
        return <GraduationCap className="h-10 w-10 text-green-600" />;
      case "Health":
        return <Heart className="h-10 w-10 text-green-600" />;
      case "Finance":
        return <DollarSign className="h-10 w-10 text-green-600" />;
      default:
        return <Briefcase className="h-10 w-10 text-green-600" />;
    }
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <Link to="/investments" className="flex items-center text-gray-600 hover:text-black mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Investments
      </Link>

      <div className="max-w-4xl mx-auto mb-8 text-center">
        <h1 className="text-4xl font-bold mb-4">All Investment Opportunities</h1>
        <p className="text-lg text-gray-600 mb-6">
          Browse our complete collection of investment opportunities designed to build wealth and strengthen the Black community.
        </p>
        
        {/* Enhanced Analytics Button */}
        <div className="mb-6">
          <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
            <Link to="/investments/all" className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              View Comprehensive Analytics & Statistics
            </Link>
          </Button>
          <p className="text-sm text-gray-500 mt-2">
            Access detailed charts, community impact data, and wealth gap analysis
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1">
          <Input
            placeholder="Search opportunities..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
        </div>
        <div className="w-full md:w-48">
          <Select value={filter} onValueChange={setFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {filteredOpportunities.length > 0 ? (
          filteredOpportunities.map((opportunity) => (
            <Card key={opportunity.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle>{opportunity.title}</CardTitle>
                  <div>{getCategoryIcon(opportunity.category)}</div>
                </div>
                <CardDescription>{opportunity.category}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{opportunity.description}</p>
                
                <div className="mt-4 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Minimum Investment:</span>
                    <span className="font-medium">{opportunity.minInvestment}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-500">Projected Return:</span>
                    <span className="font-medium">{opportunity.projectedReturn}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col gap-2">
                <Button variant="outline" className="w-full flex justify-between items-center" asChild>
                  <Link to={`/investments/${opportunity.id}`}>
                    <span>View Details</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                
                <Button className="w-full flex justify-between items-center" asChild>
                  <Link to={`/invest-now?projectId=${opportunity.id}&projectName=${encodeURIComponent(opportunity.title)}`}>
                    <span>Invest Now</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <p className="text-xl text-gray-500">No investment opportunities found matching your criteria.</p>
            <Button 
              variant="outline" 
              className="mt-4"
              onClick={() => {
                setSearchTerm("");
                setFilter("all");
              }}
            >
              Reset Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllInvestments;
