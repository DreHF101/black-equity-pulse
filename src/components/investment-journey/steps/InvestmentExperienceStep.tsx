
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { TrendingUp } from "lucide-react";
import { AssessmentFormData } from "../types";

interface InvestmentExperienceStepProps {
  formData: AssessmentFormData;
  updateField: <K extends keyof AssessmentFormData>(
    field: K, 
    value: AssessmentFormData[K]
  ) => void;
}

const InvestmentExperienceStep = ({ formData, updateField }: InvestmentExperienceStepProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Investment Experience
        </CardTitle>
        <CardDescription>Tell us about your investment background</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <Label>How would you describe your investment experience?</Label>
          <RadioGroup 
            value={formData.investmentExperience} 
            onValueChange={(value) => updateField("investmentExperience", value)}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="beginner" id="exp1" />
              <Label htmlFor="exp1">Beginner - I'm new to investing</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="intermediate" id="exp2" />
              <Label htmlFor="exp2">Intermediate - I have some experience</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="advanced" id="exp3" />
              <Label htmlFor="exp3">Advanced - I'm experienced with various investments</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="expert" id="exp4" />
              <Label htmlFor="exp4">Expert - I have extensive investment knowledge</Label>
            </div>
          </RadioGroup>
        </div>

        <div>
          <Label>What's your risk tolerance?</Label>
          <RadioGroup 
            value={formData.riskTolerance} 
            onValueChange={(value) => updateField("riskTolerance", value)}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="conservative" id="risk1" />
              <Label htmlFor="risk1">Conservative - I prefer stable, lower-risk investments</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="moderate" id="risk2" />
              <Label htmlFor="risk2">Moderate - I can handle some volatility for better returns</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="aggressive" id="risk3" />
              <Label htmlFor="risk3">Aggressive - I'm comfortable with high-risk, high-reward investments</Label>
            </div>
          </RadioGroup>
        </div>
      </CardContent>
    </Card>
  );
};

export default InvestmentExperienceStep;
