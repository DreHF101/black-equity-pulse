
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { User } from "lucide-react";
import { AssessmentFormData } from "../types";

interface AssessmentSummaryProps {
  assessmentData: AssessmentFormData;
}

const AssessmentSummary = ({ assessmentData }: AssessmentSummaryProps) => {
  return (
    <Card className="border-green-200 bg-green-50/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="h-5 w-5 text-green-600" />
          Your Investment Profile Summary
        </CardTitle>
        <CardDescription>
          Based on your assessment: {assessmentData.age} years old, {assessmentData.income} income, {assessmentData.investmentExperience} experience
        </CardDescription>
      </CardHeader>
    </Card>
  );
};

export default AssessmentSummary;
