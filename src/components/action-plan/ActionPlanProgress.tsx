
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Target, Calendar, Award } from "lucide-react";
import { AssessmentFormData } from "@/components/investment-journey/types";

interface ActionPlanProgressProps {
  assessmentData: AssessmentFormData;
  completedSteps: string[];
}

const ActionPlanProgress = ({ assessmentData, completedSteps }: ActionPlanProgressProps) => {
  const totalSteps = 8;
  const progressPercentage = (completedSteps.length / totalSteps) * 100;
  const investmentAmount = assessmentData.investmentAmount[0] || 1000;
  
  const milestones = [
    {
      id: "foundation",
      title: "Foundation Building",
      description: "Emergency fund and investment account setup",
      requiredSteps: 2,
      icon: <Target className="h-5 w-5" />,
      completed: completedSteps.filter(step => 
        ["emergency-fund", "investment-account"].includes(step)
      ).length
    },
    {
      id: "investing",
      title: "Active Investing",
      description: "Regular investments and portfolio management",
      requiredSteps: 3,
      icon: <TrendingUp className="h-5 w-5" />,
      completed: completedSteps.filter(step => 
        ["monthly-investing", "portfolio-review", "financial-education"].includes(step)
      ).length
    },
    {
      id: "community",
      title: "Community Impact",
      description: "Supporting Black businesses and community involvement",
      requiredSteps: 2,
      icon: <Award className="h-5 w-5" />,
      completed: completedSteps.filter(step => 
        ["community-involvement", "business-support"].includes(step)
      ).length
    },
    {
      id: "legacy",
      title: "Wealth Legacy",
      description: "Long-term planning and generational wealth",
      requiredSteps: 1,
      icon: <Calendar className="h-5 w-5" />,
      completed: completedSteps.filter(step => 
        ["wealth-planning"].includes(step)
      ).length
    }
  ];

  const calculateTimeToGoal = () => {
    const monthlyInvestment = investmentAmount / 12;
    const targetWealth = 100000; // Example target
    const annualReturn = 0.08; // 8% return
    
    // Simple compound interest calculation
    let months = 0;
    let currentValue = investmentAmount;
    
    while (currentValue < targetWealth && months < 360) { // Max 30 years
      currentValue = currentValue * (1 + annualReturn/12) + monthlyInvestment;
      months++;
    }
    
    return Math.round(months / 12 * 10) / 10; // Convert to years with 1 decimal
  };

  return (
    <div className="space-y-6">
      {/* Overall Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-green-600" />
            Your Progress Overview
          </CardTitle>
          <CardDescription>
            Track your journey toward financial independence and community impact
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Action Plan Completion</span>
                <span>{completedSteps.length}/{totalSteps} steps ({Math.round(progressPercentage)}%)</span>
              </div>
              <Progress value={progressPercentage} className="h-3" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">{completedSteps.length}</div>
                <div className="text-sm text-gray-600">Steps Completed</div>
              </div>
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-600">
                  ${(investmentAmount * 0.4).toLocaleString()}
                </div>
                <div className="text-sm text-gray-600">Community Impact Investment</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-600">
                  {calculateTimeToGoal()} years
                </div>
                <div className="text-sm text-gray-600">Estimated Time to $100K</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Milestone Progress */}
      <Card>
        <CardHeader>
          <CardTitle>Milestone Progress</CardTitle>
          <CardDescription>
            Track your progress across key wealth building milestones
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {milestones.map((milestone) => (
              <div key={milestone.id} className="p-4 border rounded-lg">
                <div className="flex items-center gap-3 mb-3">
                  {milestone.icon}
                  <h3 className="font-semibold">{milestone.title}</h3>
                  <Badge variant={milestone.completed === milestone.requiredSteps ? "default" : "outline"}>
                    {milestone.completed}/{milestone.requiredSteps}
                  </Badge>
                </div>
                
                <p className="text-sm text-gray-600 mb-3">{milestone.description}</p>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span>Progress</span>
                    <span>{Math.round((milestone.completed / milestone.requiredSteps) * 100)}%</span>
                  </div>
                  <Progress 
                    value={(milestone.completed / milestone.requiredSteps) * 100} 
                    className="h-2"
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 2040 Wealth Gap Progress */}
      <Card className="bg-green-50 border-green-200">
        <CardHeader>
          <CardTitle className="text-green-800">2040 Wealth Gap Closure Progress</CardTitle>
          <CardDescription>
            Your contribution to closing the Black-White wealth gap by 2040
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                ${(investmentAmount * 0.25).toLocaleString()}
              </div>
              <div className="text-sm text-green-700">Community Development Impact</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                {Math.floor(investmentAmount / 5000)}
              </div>
              <div className="text-sm text-green-700">Jobs Created/Supported</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">
                {Math.floor(investmentAmount / 2000)}
              </div>
              <div className="text-sm text-green-700">Families Impacted</div>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-white rounded-lg border border-green-200">
            <p className="text-sm text-green-800">
              <strong>Your Collective Impact:</strong> By completing your action plan and investing 
              ${investmentAmount.toLocaleString()} in Black-owned businesses and community development, 
              you're part of a movement that could accelerate Black wealth building by 15-20% and 
              reduce the wealth gap significantly by 2040.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ActionPlanProgress;
