
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar, DollarSign, Target, TrendingUp } from "lucide-react";
import { AssessmentFormData } from "../types";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface ActionPlanProps {
  assessmentData: AssessmentFormData;
}

const ActionPlan = ({ assessmentData }: ActionPlanProps) => {
  const [checkedItems, setCheckedItems] = useState<string[]>([]);
  const navigate = useNavigate();

  const handleCheckChange = (stepId: string, checked: boolean) => {
    if (checked) {
      setCheckedItems([...checkedItems, stepId]);
    } else {
      setCheckedItems(checkedItems.filter(id => id !== stepId));
    }
  };

  const handleGetStarted = () => {
    navigate('/action-plan', { state: { assessmentData } });
  };

  const actionSteps = [
    {
      id: "step1",
      icon: <Target className="h-5 w-5 text-blue-600" />,
      title: "Set Up Emergency Fund",
      description: "Build 3-6 months of expenses in a Black-owned bank",
      timeline: "Month 1-2",
      priority: "High"
    },
    {
      id: "step2",
      icon: <DollarSign className="h-5 w-5 text-green-600" />,
      title: "Open Investment Account",
      description: "Start with community development financial institutions (CDFIs)",
      timeline: "Month 1",
      priority: "High"
    },
    {
      id: "step3",
      icon: <TrendingUp className="h-5 w-5 text-purple-600" />,
      title: "Begin Monthly Investing",
      description: `Invest $${Math.round((assessmentData.investmentAmount[0] || 1000) / 12)} monthly in Black businesses`,
      timeline: "Ongoing",
      priority: "High"
    },
    {
      id: "step4",
      icon: <Calendar className="h-5 w-5 text-orange-600" />,
      title: "Review and Rebalance",
      description: "Quarterly portfolio review and community impact assessment",
      timeline: "Quarterly",
      priority: "Medium"
    }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Your Action Plan</CardTitle>
        <CardDescription>
          Step-by-step roadmap to achieve your wealth building goals
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {actionSteps.map((step) => (
            <div key={step.id} className="flex items-start space-x-4 p-4 border rounded-lg">
              <Checkbox
                id={step.id}
                checked={checkedItems.includes(step.id)}
                onCheckedChange={(checked) => handleCheckChange(step.id, !!checked)}
              />
              <div className="flex-1 space-y-2">
                <div className="flex items-center space-x-2">
                  {step.icon}
                  <h4 className="font-semibold">{step.title}</h4>
                  <span className={`px-2 py-1 text-xs rounded ${
                    step.priority === 'High' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {step.priority}
                  </span>
                </div>
                <p className="text-gray-600">{step.description}</p>
                <p className="text-sm text-gray-500">Timeline: {step.timeline}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex gap-4">
          <Button className="flex-1" onClick={handleGetStarted}>Get Started</Button>
          <Button variant="outline" className="flex-1">Schedule Consultation</Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ActionPlan;
