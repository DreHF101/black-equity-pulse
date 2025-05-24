
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users } from "lucide-react";
import { AssessmentFormData } from "../types";

interface InvestmentProfileSummaryProps {
  assessmentData: AssessmentFormData;
  impactMetrics: {
    totalInvestment: number;
    communityImpact: number;
    jobsCreated: number;
    familiesHelped: number;
    businessesSupported: number;
    educationImpact: number;
  };
}

const InvestmentProfileSummary = ({ assessmentData, impactMetrics }: InvestmentProfileSummaryProps) => {
  return (
    <Card className="border-green-200 bg-green-50/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-green-800">
          <Users className="h-6 w-6" />
          Your Investment Impact Profile
        </CardTitle>
        <CardDescription className="text-lg">
          Based on your ${assessmentData.investmentAmount[0]?.toLocaleString() || "1,000"} investment with {assessmentData.riskTolerance} risk tolerance
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600">${impactMetrics.communityImpact.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Direct Community Impact</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600">{impactMetrics.jobsCreated}</div>
            <div className="text-sm text-gray-600">Jobs Created/Supported</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600">{impactMetrics.familiesHelped}</div>
            <div className="text-sm text-gray-600">Families Helped</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600">{impactMetrics.businessesSupported}</div>
            <div className="text-sm text-gray-600">Black Businesses Supported</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default InvestmentProfileSummary;
