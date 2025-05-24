
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { TrendingUp } from "lucide-react";
import { AssessmentFormData } from "../types";

interface ProgressTrackingProps {
  assessmentData: AssessmentFormData;
}

const ProgressTracking = ({ assessmentData }: ProgressTrackingProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-green-600" />
          2040 Wealth Gap Progress
        </CardTitle>
        <CardDescription>
          Your contribution to closing the Black-White wealth gap by 2040
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex justify-between text-sm">
            <span>Community Wealth Building</span>
            <span>15% Complete</span>
          </div>
          <Progress value={15} className="h-3" />
        </div>
        
        <div className="space-y-4">
          <div className="flex justify-between text-sm">
            <span>Black Business Investment</span>
            <span>23% Complete</span>
          </div>
          <Progress value={23} className="h-3" />
        </div>
        
        <div className="space-y-4">
          <div className="flex justify-between text-sm">
            <span>Education & Opportunity Access</span>
            <span>31% Complete</span>
          </div>
          <Progress value={31} className="h-3" />
        </div>

        <div className="mt-6 p-4 bg-green-50 rounded-lg">
          <p className="text-sm text-green-800">
            <strong>Your Impact:</strong> By investing ${assessmentData.investmentAmount[0]?.toLocaleString() || "1,000"} 
            in Black businesses and community development, you're directly contributing to wealth circulation 
            and helping build economic power within our community.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProgressTracking;
