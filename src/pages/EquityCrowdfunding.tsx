
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import StartupList from "@/components/investments/equity/StartupList";
import WealthGapImpact from "@/components/investments/equity/WealthGapImpact";
import CrowdfundingHowItWorks from "@/components/investments/equity/CrowdfundingHowItWorks";
import InvestorResources from "@/components/investments/equity/InvestorResources";
import EquityHeader from "@/components/investments/equity/EquityHeader";
import FeaturedStartups from "@/components/investments/equity/FeaturedStartups";

const EquityCrowdfunding = () => {
  const [activeTab, setActiveTab] = useState("startups");
  
  return (
    <div className="container mx-auto py-8 px-4">
      <EquityHeader />
      <FeaturedStartups />
      
      <Tabs defaultValue="startups" onValueChange={setActiveTab} className="w-full mt-12">
        <div className="flex justify-center mb-8">
          <TabsList className="grid w-full max-w-3xl grid-cols-1 md:grid-cols-4">
            <TabsTrigger value="startups">All Startups</TabsTrigger>
            <TabsTrigger value="how-it-works">How It Works</TabsTrigger>
            <TabsTrigger value="impact">Wealth Gap Impact</TabsTrigger>
            <TabsTrigger value="resources">Investor Resources</TabsTrigger>
          </TabsList>
        </div>
        
        <TabsContent value="startups" className="w-full">
          <StartupList />
        </TabsContent>
        
        <TabsContent value="how-it-works" className="w-full">
          <CrowdfundingHowItWorks />
        </TabsContent>
        
        <TabsContent value="impact" className="w-full">
          <WealthGapImpact />
        </TabsContent>
        
        <TabsContent value="resources" className="w-full">
          <InvestorResources />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default EquityCrowdfunding;
