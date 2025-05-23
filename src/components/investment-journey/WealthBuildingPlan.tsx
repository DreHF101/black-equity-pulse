
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, ArrowRight } from "lucide-react";
import { AssessmentFormData } from "./types";
import WealthPlanOverview from "./wealth-plan/WealthPlanOverview";
import WealthPlanChart from "./wealth-plan/WealthPlanChart";
import InvestmentAllocationTable from "./wealth-plan/InvestmentAllocationTable";
import ActionPlan from "./wealth-plan/ActionPlan";

interface WealthBuildingPlanProps {
  assessmentData: AssessmentFormData | null;
  onComplete?: () => void;
}

const WealthBuildingPlan = ({ assessmentData, onComplete }: WealthBuildingPlanProps) => {
  const [showCompletePlan, setShowCompletePlan] = useState(false);

  useEffect(() => {
    // Auto-complete this tab when component mounts with assessment data
    if (assessmentData && onComplete) {
      onComplete();
    }
  }, [assessmentData, onComplete]);

  const handleViewCompletePlan = () => {
    setShowCompletePlan(true);
  };

  if (!assessmentData) {
    return (
      <div className="text-center py-8">
        <p className="text-lg text-gray-500">Please complete your assessment first to view your wealth building plan</p>
      </div>
    );
  }

  if (showCompletePlan) {
    return (
      <div className="space-y-8">
        {/* Investment Profile Summary */}
        <Card className="border-green-200 bg-green-50/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5 text-green-600" />
              Your Investment Profile
            </CardTitle>
            <CardDescription>
              Age: {assessmentData.age} | Income: {assessmentData.income} | Experience: {assessmentData.investmentExperience} | Risk: {assessmentData.riskTolerance}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <strong>Investment Goals:</strong> {assessmentData.investmentGoals.join(", ") || "Not specified"}
              </div>
              <div>
                <strong>Investment Amount:</strong> ${assessmentData.investmentAmount[0]?.toLocaleString() || "1,000"}
              </div>
              <div>
                <strong>Time Horizon:</strong> {assessmentData.timeHorizon}
              </div>
              <div>
                <strong>Community Focus:</strong> {assessmentData.communityFocus.join(", ") || "General"}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Complete Wealth Plan */}
        <div className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold mb-2">Your Complete Wealth Building Plan</h2>
            <p className="text-gray-600">Personalized strategy to build wealth within the Black community by 2040</p>
          </div>

          <WealthPlanOverview assessmentData={assessmentData} />
          <WealthPlanChart assessmentData={assessmentData} />
          <InvestmentAllocationTable assessmentData={assessmentData} />
          <ActionPlan assessmentData={assessmentData} />
        </div>

        <div className="text-center">
          <Button 
            onClick={() => setShowCompletePlan(false)}
            variant="outline"
          >
            Back to Summary
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Investment Profile Summary */}
      <Card className="border-green-200 bg-green-50/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="h-5 w-5 text-green-600" />
            Your Investment Profile
          </CardTitle>
          <CardDescription>
            Age: {assessmentData.age} | Income: {assessmentData.income} | Experience: {assessmentData.investmentExperience} | Risk: {assessmentData.riskTolerance}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <strong>Investment Goals:</strong> {assessmentData.investmentGoals.join(", ") || "Not specified"}
            </div>
            <div>
              <strong>Investment Amount:</strong> ${assessmentData.investmentAmount[0]?.toLocaleString() || "1,000"}
            </div>
            <div>
              <strong>Time Horizon:</strong> {assessmentData.timeHorizon}
            </div>
            <div>
              <strong>Community Focus:</strong> {assessmentData.communityFocus.join(", ") || "General"}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Wealth Building Plan</CardTitle>
          <CardDescription>Your personalized path to financial freedom</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center py-8">
            <p className="text-lg text-gray-600 mb-6">
              Your wealth building plan is being prepared based on your assessment
            </p>
            <Button 
              onClick={handleViewCompletePlan}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg"
            >
              View Complete Plan
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WealthBuildingPlan;
