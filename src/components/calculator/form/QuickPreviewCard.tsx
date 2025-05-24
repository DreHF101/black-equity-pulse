
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { DollarSign } from 'lucide-react';
import { InvestmentFormData } from '@/hooks/useInvestmentFormData';

interface QuickPreviewCardProps {
  formData: InvestmentFormData;
}

const QuickPreviewCard = ({ formData }: QuickPreviewCardProps) => {
  const estimatedMonthlyReturn = (formData.initialAmount + (formData.monthlyContribution * 12)) * (formData.annualReturn / 100);

  return (
    <Card className="bg-gradient-to-r from-blue-50 to-green-50 border-blue-200">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Quick Preview</h3>
            <p className="text-sm text-gray-600">
              Based on your current inputs, you could potentially earn{' '}
              <span className="font-bold text-green-700">
                ${Math.round(estimatedMonthlyReturn).toLocaleString()}
              </span>{' '}
              annually
            </p>
          </div>
          <div className="text-right">
            <DollarSign className="h-8 w-8 text-green-600 mb-2" />
            <p className="text-xs text-gray-500">Estimated Return</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default QuickPreviewCard;
