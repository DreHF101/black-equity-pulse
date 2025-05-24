
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calculator, Download } from 'lucide-react';
import { CalculationResults, InvestmentFormData } from '@/hooks/useInvestmentCalculator';
import ResultsSummaryCards from './results/ResultsSummaryCards';
import ResultsKeyMetrics from './results/ResultsKeyMetrics';
import ResultsGrowthChart from './results/ResultsGrowthChart';
import ResultsYearlyChart from './results/ResultsYearlyChart';
import ResultsBreakdownTable from './results/ResultsBreakdownTable';

interface CalculatorResultsProps {
  results: CalculationResults | null;
  isCalculated: boolean;
  formData: InvestmentFormData;
  onDownload?: () => void;
}

const CalculatorResults = ({ results, isCalculated, formData, onDownload }: CalculatorResultsProps) => {
  if (!isCalculated || !results) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <Calculator className="h-16 w-16 mx-auto mb-4 text-gray-400" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No Calculations Yet</h3>
          <p className="text-gray-500">Use the calculator tab to input your investment parameters and see projected returns.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header with Download Button */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Investment Projection Results</h2>
          <p className="text-gray-600">Based on your {formData.timeHorizon}-year investment plan</p>
        </div>
        {onDownload && (
          <Button onClick={onDownload} className="bg-green-700 hover:bg-green-800">
            <Download className="h-4 w-4 mr-2" />
            Download Report
          </Button>
        )}
      </div>

      {/* Enhanced Summary Cards */}
      <ResultsSummaryCards results={results} formData={formData} />

      {/* Key Metrics */}
      <ResultsKeyMetrics results={results} />

      {/* Enhanced Growth Chart */}
      <ResultsGrowthChart results={results} />

      {/* Enhanced Yearly Breakdown */}
      <ResultsYearlyChart results={results} />

      {/* Detailed Breakdown Table */}
      <ResultsBreakdownTable results={results} />
    </div>
  );
};

export default CalculatorResults;
