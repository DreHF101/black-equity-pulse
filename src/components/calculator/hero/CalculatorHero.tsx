
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { TrendingUp } from 'lucide-react';

interface CalculatorHeroProps {
  calculatorProgress: number;
}

const CalculatorHero = ({ calculatorProgress }: CalculatorHeroProps) => {
  return (
    <div className="text-center mb-12 bg-gradient-to-r from-green-50 via-blue-50 to-green-50 rounded-3xl p-8 shadow-lg border border-green-100">
      <div className="max-w-4xl mx-auto">
        <Badge className="mb-4 bg-green-100 text-green-800 border-green-200 px-4 py-2">
          <TrendingUp className="h-4 w-4 mr-2" />
          Investment Calculator
        </Badge>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 bg-gradient-to-r from-green-700 to-blue-700 bg-clip-text text-transparent">
          Investment Return Calculator
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
          Calculate potential returns on various investments and understand how your financial decisions 
          can contribute to closing the Black-White wealth gap by 2040.
        </p>
        
        {/* Progress Indicator */}
        <div className="max-w-2xl mx-auto mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Calculator Progress</span>
            <span>{calculatorProgress}% Complete</span>
          </div>
          <Progress value={calculatorProgress} className="h-3 bg-gray-200">
            <div 
              className="h-full bg-gradient-to-r from-green-500 to-blue-500 transition-all duration-500 rounded-full"
              style={{ width: `${calculatorProgress}%` }}
            />
          </Progress>
        </div>
      </div>
    </div>
  );
};

export default CalculatorHero;
