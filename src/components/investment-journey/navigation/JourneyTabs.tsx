
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check } from "lucide-react";
import InvestmentAssessmentForm, { AssessmentFormData } from "../InvestmentAssessmentForm";
import FinancialHealthCheck from "../FinancialHealthCheck";
import InvestmentRecommendations from "../InvestmentRecommendations";
import CommunityImpactTracker from "../CommunityImpactTracker";
import WealthBuildingPlan from "../WealthBuildingPlan";

interface JourneyTabsProps {
  activeTab: string;
  assessmentComplete: boolean;
  onTabChange: (value: string) => void;
  onAssessmentComplete: (data: AssessmentFormData) => void;
}

const JourneyTabs = ({ 
  activeTab, 
  assessmentComplete, 
  onTabChange, 
  onAssessmentComplete 
}: JourneyTabsProps) => {
  return (
    <Tabs defaultValue="assessment" value={activeTab} onValueChange={onTabChange} className="w-full">
      <TabsList className="grid w-full max-w-5xl mx-auto grid-cols-2 md:grid-cols-5 mb-8">
        <TabsTrigger value="assessment" className="relative">
          Assessment
          {assessmentComplete && (
            <span className="absolute -right-1 -top-1">
              <Check className="h-4 w-4 text-green-600" />
            </span>
          )}
        </TabsTrigger>
        <TabsTrigger value="financial-health" disabled={!assessmentComplete}>Financial Health</TabsTrigger>
        <TabsTrigger value="recommendations" disabled={!assessmentComplete}>Recommendations</TabsTrigger>
        <TabsTrigger value="plan" disabled={!assessmentComplete}>Wealth Plan</TabsTrigger>
        <TabsTrigger value="community-impact" disabled={!assessmentComplete}>Community Impact</TabsTrigger>
      </TabsList>
      
      <TabsContent value="assessment" className="space-y-8">
        <InvestmentAssessmentForm onComplete={onAssessmentComplete} />
      </TabsContent>
      
      <TabsContent value="financial-health" className="space-y-8">
        <FinancialHealthCheck />
      </TabsContent>
      
      <TabsContent value="recommendations" className="space-y-8">
        <InvestmentRecommendations />
      </TabsContent>
      
      <TabsContent value="plan" className="space-y-8">
        <WealthBuildingPlan />
      </TabsContent>
      
      <TabsContent value="community-impact" className="space-y-8">
        <CommunityImpactTracker />
      </TabsContent>
    </Tabs>
  );
};

export default JourneyTabs;
