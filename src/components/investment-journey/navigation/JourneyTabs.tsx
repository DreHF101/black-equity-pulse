
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check } from "lucide-react";
import InvestmentAssessmentForm, { AssessmentFormData } from "../InvestmentAssessmentForm";
import FinancialHealthCheck from "../FinancialHealthCheck";
import InvestmentRecommendations from "../InvestmentRecommendations";
import CommunityImpactTracker from "../CommunityImpactTracker";
import WealthBuildingPlan from "../WealthBuildingPlan";

interface CompletionStatus {
  assessment: boolean;
  financialHealth: boolean;
  recommendations: boolean;
  plan: boolean;
  communityImpact: boolean;
}

interface JourneyTabsProps {
  activeTab: string;
  completionStatus: CompletionStatus;
  assessmentData: AssessmentFormData | null;
  onTabChange: (value: string) => void;
  onAssessmentComplete: (data: AssessmentFormData) => void;
  onTabComplete: (tabName: string) => void;
}

const JourneyTabs = ({ 
  activeTab, 
  completionStatus, 
  assessmentData,
  onTabChange, 
  onAssessmentComplete,
  onTabComplete
}: JourneyTabsProps) => {
  console.log("JourneyTabs rendering with activeTab:", activeTab);
  
  return (
    <div className="w-full">
      <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded">
        <p className="text-sm text-yellow-800">
          <strong>Tabs Debug:</strong> Active Tab: {activeTab} | Assessment Complete: {completionStatus.assessment ? 'Yes' : 'No'}
        </p>
      </div>
      
      <Tabs defaultValue="assessment" value={activeTab} onValueChange={onTabChange} className="w-full">
        <TabsList className="grid w-full max-w-5xl mx-auto grid-cols-2 md:grid-cols-5 mb-8">
          <TabsTrigger value="assessment" className="relative">
            Assessment
            {completionStatus.assessment && (
              <span className="absolute -right-1 -top-1">
                <Check className="h-4 w-4 text-green-600" />
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="financial-health" disabled={!completionStatus.assessment} className="relative">
            Financial Health
            {completionStatus.financialHealth && (
              <span className="absolute -right-1 -top-1">
                <Check className="h-4 w-4 text-green-600" />
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="recommendations" disabled={!completionStatus.assessment} className="relative">
            Recommendations
            {completionStatus.recommendations && (
              <span className="absolute -right-1 -top-1">
                <Check className="h-4 w-4 text-green-600" />
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="plan" disabled={!completionStatus.assessment} className="relative">
            Wealth Plan
            {completionStatus.plan && (
              <span className="absolute -right-1 -top-1">
                <Check className="h-4 w-4 text-green-600" />
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="community-impact" disabled={!completionStatus.assessment} className="relative">
            Community Impact
            {completionStatus.communityImpact && (
              <span className="absolute -right-1 -top-1">
                <Check className="h-4 w-4 text-green-600" />
              </span>
            )}
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="assessment" className="space-y-8">
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded">
            <p className="text-sm text-green-800">
              ✅ Assessment tab content is rendering. Form should be visible below:
            </p>
          </div>
          <InvestmentAssessmentForm onComplete={onAssessmentComplete} />
        </TabsContent>
        
        <TabsContent value="financial-health" className="space-y-8">
          <FinancialHealthCheck 
            assessmentData={assessmentData}
            onComplete={() => onTabComplete('financialHealth')}
          />
        </TabsContent>
        
        <TabsContent value="recommendations" className="space-y-8">
          <InvestmentRecommendations 
            assessmentData={assessmentData}
            onComplete={() => onTabComplete('recommendations')}
          />
        </TabsContent>
        
        <TabsContent value="plan" className="space-y-8">
          <WealthBuildingPlan 
            assessmentData={assessmentData}
            onComplete={() => onTabComplete('plan')}
          />
        </TabsContent>
        
        <TabsContent value="community-impact" className="space-y-8">
          <CommunityImpactTracker 
            assessmentData={assessmentData}
            onComplete={() => onTabComplete('communityImpact')}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default JourneyTabs;
