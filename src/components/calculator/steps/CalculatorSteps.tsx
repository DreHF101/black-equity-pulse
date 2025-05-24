
import React from 'react';
import { Calculator, BarChart, Target, BookOpen, Users } from 'lucide-react';

interface CalculatorStep {
  id: string;
  title: string;
  progress: number;
  icon: React.ComponentType<any>;
  description: string;
}

interface CalculatorStepsProps {
  activeTab: string;
  stepStatus: Record<string, boolean>;
  onTabChange: (value: string) => void;
  isCalculated: boolean;
}

const calculatorSteps: CalculatorStep[] = [
  { id: 'calculator', title: 'Input Parameters', progress: 20, icon: Calculator, description: 'Enter investment details' },
  { id: 'results', title: 'View Results', progress: 40, icon: BarChart, description: 'See projections' },
  { id: 'impact', title: 'Wealth Gap Impact', progress: 60, icon: Target, description: 'Analyze community impact' },
  { id: 'education', title: 'Learn More', progress: 80, icon: BookOpen, description: 'Educational resources' },
  { id: 'community', title: 'Community Impact', progress: 100, icon: Users, description: 'Community projections' }
];

const CalculatorSteps = ({ activeTab, stepStatus, onTabChange, isCalculated }: CalculatorStepsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
      {calculatorSteps.map((step, index) => {
        const IconComponent = step.icon;
        const isCompleted = stepStatus[step.id as keyof typeof stepStatus] || (step.id === 'calculator' && stepStatus.inputData);
        const isCurrent = activeTab === step.id;
        const isAccessible = index === 0 || isCalculated || isCurrent;
        
        return (
          <div 
            key={step.id} 
            className={`relative transition-all duration-300 ${
              isCurrent ? 'transform scale-105' : ''
            }`}
          >
            <div 
              className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                isCurrent 
                  ? 'border-green-500 bg-gradient-to-br from-green-50 to-blue-50 shadow-lg' 
                  : isCompleted 
                    ? 'border-green-200 bg-green-50 shadow-md' 
                    : isAccessible
                      ? 'border-gray-200 bg-white hover:border-green-300 hover:shadow-md cursor-pointer'
                      : 'border-gray-100 bg-gray-50 opacity-50'
              }`}
              onClick={() => isAccessible && onTabChange(step.id)}
            >
              {/* Step Number and Icon */}
              <div className="flex items-center justify-between mb-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  isCompleted 
                    ? 'bg-green-500 text-white' 
                    : isCurrent 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-200 text-gray-600'
                }`}>
                  {index + 1}
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  isCompleted 
                    ? 'bg-green-100' 
                    : isCurrent 
                      ? 'bg-blue-100' 
                      : 'bg-gray-100'
                }`}>
                  <IconComponent className={`h-4 w-4 ${
                    isCompleted 
                      ? 'text-green-600' 
                      : isCurrent 
                        ? 'text-blue-600' 
                        : 'text-gray-500'
                  }`} />
                </div>
              </div>
              
              {/* Step Title and Description */}
              <h3 className={`font-semibold text-sm mb-1 ${
                isCurrent ? 'text-green-700' : isCompleted ? 'text-green-600' : 'text-gray-700'
              }`}>
                {step.title}
              </h3>
              <p className="text-xs text-gray-500">{step.description}</p>
              
              {/* Progress Bar for Current Step */}
              {isCurrent && (
                <div className="mt-3">
                  <div className="w-full bg-gray-200 rounded-full h-1">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-blue-500 h-1 rounded-full transition-all duration-500"
                      style={{ width: `${(step.progress / 100) * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
            
            {/* Connection Line */}
            {index < calculatorSteps.length - 1 && (
              <div className="hidden md:block absolute top-1/2 -right-2 w-4 h-0.5 bg-gray-300 transform -translate-y-1/2 z-10">
                <div 
                  className={`h-full bg-gradient-to-r from-green-500 to-blue-500 transition-all duration-500 ${
                    isCompleted ? 'w-full' : 'w-0'
                  }`}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default CalculatorSteps;
