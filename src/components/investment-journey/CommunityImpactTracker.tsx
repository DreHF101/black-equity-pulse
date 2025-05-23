
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, ArrowRight } from "lucide-react";
import { AssessmentFormData } from "./types";
import ImpactDashboard from "./community-impact/ImpactDashboard";

interface CommunityImpactTrackerProps {
  assessmentData: AssessmentFormData | null;
  onComplete?: () => void;
}

const CommunityImpactTracker = ({ assessmentData, onComplete }: CommunityImpactTrackerProps) => {
  const [showImpactDashboard, setShowImpactDashboard] = useState(false);

  useEffect(() => {
    // Auto-complete this tab when component mounts with assessment data
    if (assessmentData && onComplete) {
      onComplete();
    }
  }, [assessmentData, onComplete]);

  const handleViewImpactDashboard = () => {
    setShowImpactDashboard(true);
  };

  if (!assessmentData) {
    return (
      <div className="text-center py-8">
        <p className="text-lg text-gray-500">Please complete your assessment first to track your community impact</p>
      </div>
    );
  }

  if (showImpactDashboard) {
    return (
      <ImpactDashboard 
        assessmentData={assessmentData} 
        onBack={() => setShowImpactDashboard(false)}
      />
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
          <CardTitle>Community Impact Tracker</CardTitle>
          <CardDescription>Track how your investments are making a difference in the community</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center py-8">
            <p className="text-lg text-gray-600 mb-6">
              Complete your investment journey to track your community impact
            </p>
            <Button 
              onClick={handleViewImpactDashboard}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg"
            >
              View Impact Dashboard
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CommunityImpactTracker;
