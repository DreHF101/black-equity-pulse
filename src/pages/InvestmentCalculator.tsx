
import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import InvestmentCalculatorForm from '@/components/calculator/InvestmentCalculatorForm';
import CalculatorResults from '@/components/calculator/CalculatorResults';
import WealthGapImpactAnalysis from '@/components/calculator/WealthGapImpactAnalysis';
import EducationalResources from '@/components/calculator/EducationalResources';
import CommunityImpactProjections from '@/components/calculator/CommunityImpactProjections';
import { useInvestmentCalculator } from '@/hooks/useInvestmentCalculator';

const InvestmentCalculator = () => {
  const [activeTab, setActiveTab] = useState('calculator');
  const {
    formData,
    results,
    isCalculated,
    handleFormSubmit,
    handleFormChange,
    resetCalculator,
    downloadResults
  } = useInvestmentCalculator();

  const handleCalculation = () => {
    console.log('Starting calculation process...');
    handleFormSubmit();
    // Switch to results tab after calculation
    console.log('Switching to results tab...');
    setActiveTab('results');
  };

  const handleReset = () => {
    console.log('Resetting calculator...');
    resetCalculator();
    setActiveTab('calculator');
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Investment Return Calculator
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Calculate potential returns on various investments and understand how your financial decisions 
            can contribute to closing the Black-White wealth gap by 2040.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 mb-8">
            <TabsTrigger value="calculator">Calculator</TabsTrigger>
            <TabsTrigger value="results">Results</TabsTrigger>
            <TabsTrigger value="impact">Wealth Gap Impact</TabsTrigger>
            <TabsTrigger value="education">Education</TabsTrigger>
            <TabsTrigger value="community">Community Impact</TabsTrigger>
          </TabsList>

          <TabsContent value="calculator">
            <InvestmentCalculatorForm 
              formData={formData}
              onFormChange={handleFormChange}
              onSubmit={handleCalculation}
              onReset={handleReset}
            />
          </TabsContent>

          <TabsContent value="results">
            <CalculatorResults 
              results={results}
              isCalculated={isCalculated}
              formData={formData}
              onDownload={downloadResults}
            />
          </TabsContent>

          <TabsContent value="impact">
            <WealthGapImpactAnalysis 
              results={results}
              isCalculated={isCalculated}
            />
          </TabsContent>

          <TabsContent value="education">
            <EducationalResources />
          </TabsContent>

          <TabsContent value="community">
            <CommunityImpactProjections 
              results={results}
              isCalculated={isCalculated}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default InvestmentCalculator;
