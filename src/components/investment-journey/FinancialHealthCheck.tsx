
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PiggyBank, RefreshCw } from "lucide-react";
import { AssessmentFormData } from "./types";
import { useFinancialHealth } from "./hooks/useFinancialHealth";
import AssessmentSummary from "./financial-health/AssessmentSummary";
import FinancialDataForm from "./financial-health/FinancialDataForm";
import ScoreDisplay from "./financial-health/ScoreDisplay";
import HealthCharts from "./financial-health/HealthCharts";

interface FinancialHealthCheckProps {
  assessmentData: AssessmentFormData | null;
  onComplete?: () => void;
}

const FinancialHealthCheck = ({ assessmentData, onComplete }: FinancialHealthCheckProps) => {
  const {
    financialData,
    setFinancialData,
    healthScore,
    isCalculated,
    handleRefreshData,
    handleRecalculate,
    calculateHealthScore
  } = useFinancialHealth(assessmentData, onComplete);

  return (
    <div className="space-y-8">
      {assessmentData && (
        <AssessmentSummary assessmentData={assessmentData} />
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PiggyBank className="h-5 w-5" />
            Financial Health Assessment
            {assessmentData && (
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefreshData}
                className="ml-auto"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh Mock Data
              </Button>
            )}
          </CardTitle>
          <CardDescription>
            {assessmentData 
              ? "Pre-populated with mock data based on your assessment. You can modify values or refresh for new mock data."
              : "Let's evaluate your current financial situation to provide personalized investment recommendations"
            }
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FinancialDataForm
            financialData={financialData}
            setFinancialData={setFinancialData}
            isCalculated={isCalculated}
            onCalculate={calculateHealthScore}
            onRecalculate={handleRecalculate}
          />
        </CardContent>
      </Card>

      {isCalculated && healthScore > 0 && (
        <>
          <ScoreDisplay healthScore={healthScore} financialData={financialData} />
          <HealthCharts healthScore={healthScore} />
        </>
      )}
    </div>
  );
};

export default FinancialHealthCheck;
