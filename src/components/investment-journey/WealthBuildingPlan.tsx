
import { useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User } from "lucide-react";
import { AssessmentFormData } from "./types";

interface WealthBuildingPlanProps {
  assessmentData: AssessmentFormData | null;
  onComplete?: () => void;
}

const WealthBuildingPlan = ({ assessmentData, onComplete }: WealthBuildingPlanProps) => {
  useEffect(() => {
    // Auto-complete this tab when component mounts with assessment data
    if (assessmentData && onComplete) {
      onComplete();
    }
  }, [assessmentData, onComplete]);

  return (
    <div className="space-y-8">
      {assessmentData && (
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
      )}

      <Card>
        <CardHeader>
          <CardTitle>Wealth Building Plan</CardTitle>
          <CardDescription>Your personalized path to financial freedom</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Wealth Building Content */}
          <div className="text-center py-8">
            <p className="text-lg text-gray-500">Your wealth building plan is being prepared based on your assessment</p>
            <Button className="mt-4">View Complete Plan</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WealthBuildingPlan;
