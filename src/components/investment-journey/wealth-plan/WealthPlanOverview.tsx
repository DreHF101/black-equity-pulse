
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { AssessmentFormData } from "../types";

interface WealthPlanOverviewProps {
  assessmentData: AssessmentFormData;
}

const WealthPlanOverview = ({ assessmentData }: WealthPlanOverviewProps) => {
  const calculateWealthGoal = () => {
    const baseAmount = assessmentData.investmentAmount[0] || 1000;
    const timeHorizonYears = parseInt(assessmentData.timeHorizon.split('-')[0]) || 5;
    return baseAmount * Math.pow(1.07, timeHorizonYears); // 7% annual return
  };

  const wealthGoal = calculateWealthGoal();
  const currentProgress = 15; // Starting progress

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Wealth Building Goal</CardTitle>
          <CardDescription>Your projected wealth by 2040</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="text-3xl font-bold text-green-600">
              ${wealthGoal.toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">
              Initial Investment: ${assessmentData.investmentAmount[0]?.toLocaleString() || "1,000"}
            </div>
            <Progress value={currentProgress} className="h-3" />
            <div className="text-sm text-gray-500">
              {currentProgress}% progress toward goal
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Investment Strategy</CardTitle>
          <CardDescription>Based on your risk profile</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span>Risk Level:</span>
              <span className="font-medium">{assessmentData.riskTolerance}</span>
            </div>
            <div className="flex justify-between">
              <span>Time Horizon:</span>
              <span className="font-medium">{assessmentData.timeHorizon}</span>
            </div>
            <div className="flex justify-between">
              <span>Focus Areas:</span>
              <span className="font-medium">{assessmentData.communityFocus.join(", ")}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WealthPlanOverview;
