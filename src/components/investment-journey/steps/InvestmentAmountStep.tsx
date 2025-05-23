
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { DollarSign } from "lucide-react";
import { AssessmentFormData } from "../types";

interface InvestmentAmountStepProps {
  formData: AssessmentFormData;
  updateField: <K extends keyof AssessmentFormData>(
    field: K, 
    value: AssessmentFormData[K]
  ) => void;
}

const InvestmentAmountStep = ({ formData, updateField }: InvestmentAmountStepProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="h-5 w-5" />
          Investment Amount
        </CardTitle>
        <CardDescription>How much are you looking to invest initially?</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <div className="flex justify-between items-center mb-4">
            <Label>Initial Investment Amount</Label>
            <span className="font-medium">${formData.investmentAmount[0]}</span>
          </div>
          <Slider
            value={formData.investmentAmount}
            onValueChange={(value) => updateField("investmentAmount", value)}
            max={10000}
            min={100}
            step={100}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-2">
            <span>$100</span>
            <span>$10,000+</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default InvestmentAmountStep;
