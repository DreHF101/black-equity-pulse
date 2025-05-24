
import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calculator, BarChart, Target, BookOpen, Users } from 'lucide-react';
import InvestmentCalculatorForm from '../InvestmentCalculatorForm';
import CalculatorResults from '../CalculatorResults';
import WealthGapImpactAnalysis from '../WealthGapImpactAnalysis';
import EducationalResources from '../EducationalResources';
import CommunityImpactProjections from '../CommunityImpactProjections';
import { CalculationResults, InvestmentFormData } from '@/hooks/useInvestmentCalculator';

interface CalculatorTabsProps {
  activeTab: string;
  onTabChange: (value: string) => void;
  isCalculated: boolean;
  formData: InvestmentFormData;
  results: CalculationResults | null;
  onFormChange: (field: keyof InvestmentFormData, value: any) => void;
  onCalculation: () => void;
  onReset: () => void;
  downloadResults: () => void;
}

const calculatorSteps = [
  { id: 'calculator', title: 'Input Parameters', icon: Calculator },
  { id: 'results', title: 'View Results', icon: BarChart },
  { id: 'impact', title: 'Wealth Gap Impact', icon: Target },
  { id: 'education', title: 'Learn More', icon: BookOpen },
  { id: 'community', title: 'Community Impact', icon: Users }
];

const CalculatorTabs = ({
  activeTab,
  onTabChange,
  isCalculated,
  formData,
  results,
  onFormChange,
  onCalculation,
  onReset,
  downloadResults
}: CalculatorTabsProps) => {
  return (
    <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
      <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-8 h-auto p-1 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl">
        {calculatorSteps.map((step) => (
          <TabsTrigger 
            key={step.id}
            value={step.id} 
            className="flex flex-col items-center gap-1 px-3 py-3 data-[state=active]:bg-white data-[state=active]:shadow-md data-[state=active]:text-green-700 transition-all duration-200"
            disabled={step.id !== 'calculator' && !isCalculated && activeTab !== step.id}
          >
            <step.icon className="h-4 w-4" />
            <span className="text-xs font-medium hidden sm:block">{step.title}</span>
          </TabsTrigger>
        ))}
      </TabsList>

      <TabsContent value="calculator" className="mt-0">
        <InvestmentCalculatorForm 
          formData={formData}
          onFormChange={onFormChange}
          onSubmit={onCalculation}
          onReset={onReset}
        />
      </TabsContent>

      <TabsContent value="results" className="mt-0">
        <CalculatorResults 
          results={results}
          isCalculated={isCalculated}
          formData={formData}
          onDownload={downloadResults}
        />
      </TabsContent>

      <TabsContent value="impact" className="mt-0">
        <WealthGapImpactAnalysis 
          results={results}
          isCalculated={isCalculated}
        />
      </TabsContent>

      <TabsContent value="education" className="mt-0">
        <EducationalResources />
      </TabsContent>

      <TabsContent value="community" className="mt-0">
        <CommunityImpactProjections 
          results={results}
          isCalculated={isCalculated}
        />
      </TabsContent>
    </Tabs>
  );
};

export default CalculatorTabs;
