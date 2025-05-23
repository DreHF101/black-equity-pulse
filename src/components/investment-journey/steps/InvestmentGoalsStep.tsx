
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Target } from "lucide-react";
import { AssessmentFormData } from "../types";

interface InvestmentGoalsStepProps {
  formData: AssessmentFormData;
  handleGoalChange: (goal: string, checked: boolean) => void;
}

const INVESTMENT_GOALS = [
  "Build long-term wealth",
  "Generate passive income",
  "Support Black-owned businesses",
  "Create community impact",
  "Save for retirement",
  "Fund education expenses",
  "Build emergency fund",
  "Support economic empowerment"
];

const InvestmentGoalsStep = ({ formData, handleGoalChange }: InvestmentGoalsStepProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="h-5 w-5" />
          Investment Goals
        </CardTitle>
        <CardDescription>What are you hoping to achieve? (Select all that apply)</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {INVESTMENT_GOALS.map((goal) => (
          <div key={goal} className="flex items-center space-x-2">
            <Checkbox
              id={goal}
              checked={formData.investmentGoals.includes(goal)}
              onCheckedChange={(checked) => handleGoalChange(goal, checked as boolean)}
            />
            <Label htmlFor={goal}>{goal}</Label>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default InvestmentGoalsStep;
