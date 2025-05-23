
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Clock } from "lucide-react";
import { AssessmentFormData } from "../types";

interface InvestmentTimelineStepProps {
  formData: AssessmentFormData;
  updateField: <K extends keyof AssessmentFormData>(
    field: K, 
    value: AssessmentFormData[K]
  ) => void;
}

const InvestmentTimelineStep = ({ formData, updateField }: InvestmentTimelineStepProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Investment Timeline
        </CardTitle>
        <CardDescription>When do you expect to need access to your investment?</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <RadioGroup 
          value={formData.timeHorizon} 
          onValueChange={(value) => updateField("timeHorizon", value)}
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="short" id="time1" />
            <Label htmlFor="time1">Short-term (1-3 years)</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="medium" id="time2" />
            <Label htmlFor="time2">Medium-term (3-7 years)</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="long" id="time3" />
            <Label htmlFor="time3">Long-term (7+ years)</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="retirement" id="time4" />
            <Label htmlFor="time4">Retirement planning (10+ years)</Label>
          </div>
        </RadioGroup>
      </CardContent>
    </Card>
  );
};

export default InvestmentTimelineStep;
