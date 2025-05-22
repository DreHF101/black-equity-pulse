
import { useState } from "react";
import CommunityHero from "@/components/community/CommunityHero";
import CommunityImpactStats from "@/components/community/CommunityImpactStats";
import DisparitiessVisualization from "@/components/community/DisparitiessVisualization";
import CommunityTabs from "@/components/community/CommunityTabs";
import CommunityGuidelines from "@/components/community/CommunityGuidelines";
import CommunityCallToAction from "@/components/community/CommunityCallToAction";

const Community = () => {
  const [activeTab, setActiveTab] = useState("forums");
  
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Banner */}
      <CommunityHero />
      
      {/* Main Content */}
      <div className="max-w-4xl mx-auto mb-12">
        <h2 className="text-3xl font-bold text-center mb-2">Our Community Impact</h2>
        <p className="text-center text-gray-600 mb-8">
          Together, we're building economic power and addressing systemic disparities.
        </p>
        
        <CommunityImpactStats />
        
        {/* Data visualization section */}
        <DisparitiessVisualization />
      </div>
      
      {/* Tabs for Community Features */}
      <div className="max-w-5xl mx-auto">
        <CommunityTabs activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
      
      {/* Community Guidelines */}
      <CommunityGuidelines />
      
      {/* Call to Action */}
      <CommunityCallToAction />
    </div>
  );
};

export default Community;
