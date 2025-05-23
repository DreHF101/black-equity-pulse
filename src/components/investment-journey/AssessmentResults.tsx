
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Trophy } from "lucide-react";
import { AssessmentFormData } from "./types";
import { 
  calculateAssessmentResults, 
  CalculatedResults 
} from "./utils/assessmentCalculations";
import { downloadAssessmentPDF, shareAssessment } from "./utils/assessmentActions";
import AssessmentLoading from "./results/AssessmentLoading";
import RiskProfileDisplay from "./results/RiskProfileDisplay";
import PortfolioAllocation from "./results/PortfolioAllocation";
import ProjectedGrowth from "./results/ProjectedGrowth";
import NextStepsCard from "./results/NextStepsCard";
import AssessmentActions from "./results/AssessmentActions";

interface AssessmentResultsProps {
  formData: AssessmentFormData;
  onClose?: () => void;
}

const AssessmentResults = ({ formData, onClose }: AssessmentResultsProps) => {
  const [results, setResults] = useState<CalculatedResults | null>(null);
  const [loading, setLoading] = useState(true);

  // Calculate assessment results based on form data
  useEffect(() => {
    setLoading(true);
    
    // Simulate calculation delay
    setTimeout(() => {
      const calculatedResults = calculateAssessmentResults(formData);
      setResults(calculatedResults);
      setLoading(false);
    }, 1500);
  }, [formData]);

  if (loading) {
    return <AssessmentLoading />;
  }

  if (!results) return null;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-2xl md:text-3xl">Your Investment Profile</CardTitle>
          <CardDescription>
            Based on your responses, we've created a personalized investment profile to help you make informed decisions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RiskProfileDisplay results={results} />
          
          <Separator className="my-6" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PortfolioAllocation results={results} />
            <ProjectedGrowth results={results} initialInvestment={formData.investmentAmount[0]} />
          </div>
          
          <NextStepsCard riskScore={results.riskScore} />
        </CardContent>
      </Card>
      
      <AssessmentActions 
        onClose={onClose} 
        handleDownloadPDF={downloadAssessmentPDF}
        handleShare={shareAssessment}
      />
    </div>
  );
};

export default AssessmentResults;
