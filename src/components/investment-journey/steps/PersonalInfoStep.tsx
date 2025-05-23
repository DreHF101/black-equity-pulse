
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { User } from "lucide-react";
import { AssessmentFormData } from "../types";

interface PersonalInfoStepProps {
  formData: AssessmentFormData;
  updateField: <K extends keyof AssessmentFormData>(
    field: K, 
    value: AssessmentFormData[K]
  ) => void;
}

const PersonalInfoStep = ({ formData, updateField }: PersonalInfoStepProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="h-5 w-5" />
          Personal Information
        </CardTitle>
        <CardDescription>Help us understand your background</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <Label htmlFor="age">Age Range</Label>
          <RadioGroup 
            value={formData.age} 
            onValueChange={(value) => updateField("age", value)}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="18-25" id="age1" />
              <Label htmlFor="age1">18-25</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="26-35" id="age2" />
              <Label htmlFor="age2">26-35</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="36-45" id="age3" />
              <Label htmlFor="age3">36-45</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="46-55" id="age4" />
              <Label htmlFor="age4">46-55</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="56+" id="age5" />
              <Label htmlFor="age5">56+</Label>
            </div>
          </RadioGroup>
        </div>

        <div>
          <Label htmlFor="income">Annual Income</Label>
          <RadioGroup 
            value={formData.income} 
            onValueChange={(value) => updateField("income", value)}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="under-30k" id="income1" />
              <Label htmlFor="income1">Under $30,000</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="30k-50k" id="income2" />
              <Label htmlFor="income2">$30,000 - $50,000</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="50k-75k" id="income3" />
              <Label htmlFor="income3">$50,000 - $75,000</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="75k-100k" id="income4" />
              <Label htmlFor="income4">$75,000 - $100,000</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="100k+" id="income5" />
              <Label htmlFor="income5">Over $100,000</Label>
            </div>
          </RadioGroup>
        </div>
      </CardContent>
    </Card>
  );
};

export default PersonalInfoStep;
