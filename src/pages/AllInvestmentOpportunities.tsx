
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import InvestmentOpportunitiesGrid from "@/components/investments/opportunities/InvestmentOpportunitiesGrid";
import InvestmentStatistics from "@/components/investments/opportunities/InvestmentStatistics";
import InvestmentFilters from "@/components/investments/opportunities/InvestmentFilters";
import CommunityImpactMetrics from "@/components/investments/opportunities/CommunityImpactMetrics";
import WealthGapAnalysis from "@/components/investments/opportunities/WealthGapAnalysis";
import PoliceDiscriminationStats from "@/components/investments/opportunities/PoliceDiscriminationStats";
import { TrendingUp, DollarSign, Users, Target } from "lucide-react";

const AllInvestmentOpportunities = () => {
  const [activeTab, setActiveTab] = useState("opportunities");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [minInvestment, setMinInvestment] = useState(0);
  const [sortBy, setSortBy] = useState("newest");

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            All Investment Opportunities
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8">
            Discover comprehensive investment opportunities designed to empower the Black community, 
            close the wealth gap, and create lasting economic change by 2040.
          </p>
          
          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="text-center">
              <CardContent className="pt-6">
                <DollarSign className="h-12 w-12 mx-auto mb-4 text-green-600" />
                <h3 className="text-2xl font-bold">$12.4M</h3>
                <p className="text-gray-600">Total Invested</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <TrendingUp className="h-12 w-12 mx-auto mb-4 text-blue-600" />
                <h3 className="text-2xl font-bold">156</h3>
                <p className="text-gray-600">Active Opportunities</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <Users className="h-12 w-12 mx-auto mb-4 text-purple-600" />
                <h3 className="text-2xl font-bold">8,247</h3>
                <p className="text-gray-600">Community Investors</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <Target className="h-12 w-12 mx-auto mb-4 text-orange-600" />
                <h3 className="text-2xl font-bold">23%</h3>
                <p className="text-gray-600">Average ROI</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="opportunities" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-2 md:grid-cols-6 mb-8">
            <TabsTrigger value="opportunities">Opportunities</TabsTrigger>
            <TabsTrigger value="statistics">Statistics</TabsTrigger>
            <TabsTrigger value="impact">Community Impact</TabsTrigger>
            <TabsTrigger value="wealth-gap">Wealth Gap</TabsTrigger>
            <TabsTrigger value="discrimination">Police Data</TabsTrigger>
            <TabsTrigger value="analysis">Analysis</TabsTrigger>
          </TabsList>
          
          <TabsContent value="opportunities" className="space-y-8">
            <InvestmentFilters
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              minInvestment={minInvestment}
              setMinInvestment={setMinInvestment}
              sortBy={sortBy}
              setSortBy={setSortBy}
            />
            <InvestmentOpportunitiesGrid
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
              minInvestment={minInvestment}
              sortBy={sortBy}
            />
          </TabsContent>
          
          <TabsContent value="statistics" className="space-y-8">
            <InvestmentStatistics />
          </TabsContent>
          
          <TabsContent value="impact" className="space-y-8">
            <CommunityImpactMetrics />
          </TabsContent>
          
          <TabsContent value="wealth-gap" className="space-y-8">
            <WealthGapAnalysis />
          </TabsContent>
          
          <TabsContent value="discrimination" className="space-y-8">
            <PoliceDiscriminationStats />
          </TabsContent>
          
          <TabsContent value="analysis" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <WealthGapAnalysis />
              <CommunityImpactMetrics />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AllInvestmentOpportunities;
