
import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import InvestmentOpportunities from "@/components/investments/InvestmentOpportunities";
import WealthGapStats from "@/components/investments/WealthGapStats";
import FinancialEducation from "@/components/investments/FinancialEducation";
import CommunityFunding from "@/components/investments/CommunityFunding";
import EquityInitiatives from "@/components/investments/EquityInitiatives";

const Investments = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const tabFromUrl = searchParams.get("tab") || "opportunities";
  const [activeTab, setActiveTab] = useState(tabFromUrl);

  // Update active tab when URL changes
  useEffect(() => {
    const urlTab = searchParams.get("tab") || "opportunities";
    setActiveTab(urlTab);
  }, [searchParams]);

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    // Update URL without causing page reload
    const newSearchParams = new URLSearchParams(searchParams);
    if (value === "opportunities") {
      newSearchParams.delete("tab");
    } else {
      newSearchParams.set("tab", value);
    }
    const newUrl = newSearchParams.toString() ? `?${newSearchParams.toString()}` : "";
    navigate(`/investments${newUrl}`, { replace: true });
  };
  
  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-4xl mx-auto mb-8 text-center">
        <h1 className="text-4xl font-bold mb-4">Investment Opportunities</h1>
        <p className="text-lg text-gray-600">
          Empowering the Black community through strategic investments, crowdfunding initiatives, and financial education
          to help close the wealth gap by 2040.
        </p>
      </div>
      
      <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
        <div className="flex justify-center mb-8">
          <TabsList className="grid w-full max-w-3xl grid-cols-2 md:grid-cols-5">
            <TabsTrigger value="opportunities">Opportunities</TabsTrigger>
            <TabsTrigger value="wealth-gap">Wealth Gap</TabsTrigger>
            <TabsTrigger value="education">Financial Education</TabsTrigger>
            <TabsTrigger value="funding">Community Funding</TabsTrigger>
            <TabsTrigger value="initiatives">Equity Initiatives</TabsTrigger>
          </TabsList>
        </div>
        
        <TabsContent value="opportunities" className="w-full">
          <InvestmentOpportunities />
        </TabsContent>
        
        <TabsContent value="wealth-gap" className="w-full">
          <WealthGapStats />
        </TabsContent>
        
        <TabsContent value="education" className="w-full">
          <FinancialEducation />
        </TabsContent>
        
        <TabsContent value="funding" className="w-full">
          <CommunityFunding />
        </TabsContent>
        
        <TabsContent value="initiatives" className="w-full">
          <EquityInitiatives />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Investments;
