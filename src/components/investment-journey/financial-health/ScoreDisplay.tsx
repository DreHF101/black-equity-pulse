
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, CheckCircle, AlertTriangle } from "lucide-react";
import { MockFinancialData } from "../utils/mockDataGenerator";

interface ScoreDisplayProps {
  healthScore: number;
  financialData: MockFinancialData;
}

const ScoreDisplay = ({ healthScore, financialData }: ScoreDisplayProps) => {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return "Excellent";
    if (score >= 60) return "Good";
    if (score >= 40) return "Fair";
    return "Needs Improvement";
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Overall Score
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center">
            <div className={`text-4xl font-bold ${getScoreColor(healthScore)}`}>
              {healthScore}
            </div>
            <div className="text-sm text-gray-600 mb-4">out of 100</div>
            <Badge variant={healthScore >= 80 ? "default" : healthScore >= 60 ? "secondary" : "destructive"}>
              {getScoreLabel(healthScore)}
            </Badge>
            <Progress value={healthScore} className="mt-4" />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recommended Investment Amount</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              ${Math.max(100, Math.min(2000, (parseFloat(financialData.monthlyIncome) || 0) * 0.1)).toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Monthly investment capacity</div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Investment Readiness</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              {healthScore >= 60 ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-yellow-600" />
              )}
              <span className="text-sm">
                {healthScore >= 60 ? "Ready to invest" : "Build emergency fund first"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              {(parseFloat(financialData.debt) || 0) / (parseFloat(financialData.monthlyIncome) || 1) <= 0.3 ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-red-600" />
              )}
              <span className="text-sm">
                {(parseFloat(financialData.debt) || 0) / (parseFloat(financialData.monthlyIncome) || 1) <= 0.3 
                  ? "Debt levels manageable" 
                  : "Consider debt reduction"}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ScoreDisplay;
