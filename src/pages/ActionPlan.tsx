
import { useState } from "react";
import { useLocation, Navigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, User, Target, TrendingUp, Calendar, DollarSign, CheckCircle } from "lucide-react";
import { AssessmentFormData } from "@/components/investment-journey/types";
import ActionPlanSteps from "@/components/action-plan/ActionPlanSteps";
import ActionPlanProgress from "@/components/action-plan/ActionPlanProgress";
import ActionPlanCharts from "@/components/action-plan/ActionPlanCharts";
import CommunityStatistics from "@/components/action-plan/CommunityStatistics";
import PoliceDiscriminationData from "@/components/action-plan/PoliceDiscriminationData";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const ActionPlan = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const assessmentData = location.state?.assessmentData as AssessmentFormData | null;
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [currentStep, setCurrentStep] = useState(0);

  if (!assessmentData) {
    return <Navigate to="/start-investment-journey" replace />;
  }

  const handleStepComplete = (stepId: string) => {
    if (!completedSteps.includes(stepId)) {
      setCompletedSteps([...completedSteps, stepId]);
      toast.success("Step completed successfully!", {
        description: "You're making great progress on your wealth building journey."
      });
    }
  };

  const calculateProgress = () => {
    return (completedSteps.length / 8) * 100; // 8 total steps
  };

  const handleGetStarted = () => {
    // Navigate to first uncompleted step or investment page
    if (completedSteps.length === 0) {
      navigate('/start-investment-journey');
    } else {
      navigate('/investments/invest-now');
    }
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" onClick={() => window.history.back()} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Wealth Building Plan
          </Button>
          
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-green-800">Your Action Plan</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Step-by-step roadmap to achieve your wealth building goals and contribute to closing the Black-White wealth gap by 2040
            </p>
          </div>
        </div>

        {/* Progress Overview */}
        <Card className="mb-8 border-green-200 bg-green-50/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-6 w-6 text-green-600" />
              Your Investment Profile & Progress
            </CardTitle>
            <CardDescription>
              Age: {assessmentData.age} | Income: {assessmentData.income} | Experience: {assessmentData.investmentExperience} | Risk: {assessmentData.riskTolerance}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">
                  ${assessmentData.investmentAmount[0]?.toLocaleString() || "1,000"}
                </div>
                <div className="text-sm text-gray-600">Investment Amount</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">{completedSteps.length}/8</div>
                <div className="text-sm text-gray-600">Steps Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">{Math.round(calculateProgress())}%</div>
                <div className="text-sm text-gray-600">Progress Complete</div>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Action Plan Progress</span>
                <span>{Math.round(calculateProgress())}% Complete</span>
              </div>
              <Progress value={calculateProgress()} className="h-3" />
            </div>

            {/* Get Started Button */}
            <div className="mt-6">
              <Button 
                className="w-full bg-gray-800 hover:bg-gray-900 text-white py-3 text-lg font-semibold"
                onClick={handleGetStarted}
              >
                Get Started
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Action Plan Steps */}
        <ActionPlanSteps 
          assessmentData={assessmentData}
          completedSteps={completedSteps}
          onStepComplete={handleStepComplete}
        />

        {/* Progress Tracking */}
        <ActionPlanProgress 
          assessmentData={assessmentData}
          completedSteps={completedSteps}
        />

        {/* Charts and Analytics */}
        <ActionPlanCharts assessmentData={assessmentData} />

        {/* Community Statistics */}
        <CommunityStatistics />

        {/* Police Discrimination Analysis */}
        <PoliceDiscriminationData />

        {/* Call to Action */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Ready to Transform Your Financial Future?</CardTitle>
            <CardDescription>
              Take action today and join thousands of others building wealth within the Black community
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4 mb-4">
              <Button className="flex-1 bg-green-600 hover:bg-green-700" size="lg">
                <Target className="h-5 w-5 mr-2" />
                Start First Step
              </Button>
              <Button variant="outline" className="flex-1" size="lg">
                <Calendar className="h-5 w-5 mr-2" />
                Schedule Consultation
              </Button>
            </div>
            
            {/* Additional Get Started Button */}
            <Button 
              className="w-full bg-gray-800 hover:bg-gray-900 text-white py-3 text-lg font-semibold mt-4"
              onClick={handleGetStarted}
            >
              Get Started
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ActionPlan;
