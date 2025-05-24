
import React, { useState } from 'react';
import { useInvestmentCalculator } from '@/hooks/useInvestmentCalculator';
import CalculatorHero from '@/components/calculator/hero/CalculatorHero';
import CalculatorSteps from '@/components/calculator/steps/CalculatorSteps';
import CalculatorTabs from '@/components/calculator/tabs/CalculatorTabs';

const InvestmentCalculator = () => {
  const [activeTab, setActiveTab] = useState('calculator');
  const [calculatorProgress, setCalculatorProgress] = useState(20);
  const [stepStatus, setStepStatus] = useState({
    inputData: false,
    calculation: false,
    results: false,
    analysis: false,
    education: false
  });

  const {
    formData,
    results,
    isCalculated,
    handleFormSubmit,
    handleFormChange,
    resetCalculator,
    downloadResults
  } = useInvestmentCalculator();

  const calculatorSteps = [
    { id: 'calculator', title: 'Input Parameters', progress: 20 },
    { id: 'results', title: 'View Results', progress: 40 },
    { id: 'impact', title: 'Wealth Gap Impact', progress: 60 },
    { id: 'education', title: 'Learn More', progress: 80 },
    { id: 'community', title: 'Community Impact', progress: 100 }
  ];

  const handleCalculation = () => {
    console.log('Starting calculation process...');
    handleFormSubmit();
    
    // Update progress tracking
    setStepStatus(prev => ({ 
      ...prev, 
      inputData: true, 
      calculation: true, 
      results: true 
    }));
    setCalculatorProgress(60);
    
    // Switch to results tab after calculation
    console.log('Switching to results tab...');
    setActiveTab('results');
  };

  const handleReset = () => {
    console.log('Resetting calculator...');
    resetCalculator();
    setActiveTab('calculator');
    setCalculatorProgress(20);
    setStepStatus({
      inputData: false,
      calculation: false,
      results: false,
      analysis: false,
      education: false
    });
  };

  const handleTabChange = (value: string) => {
    setActiveTab(value);
    const step = calculatorSteps.find(s => s.id === value);
    if (step) {
      setCalculatorProgress(step.progress);
    }
    
    // Update step status based on tab
    if (value === 'impact') {
      setStepStatus(prev => ({ ...prev, analysis: true }));
    } else if (value === 'education') {
      setStepStatus(prev => ({ ...prev, education: true }));
    }
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <CalculatorHero calculatorProgress={calculatorProgress} />
        
        <CalculatorSteps 
          activeTab={activeTab}
          stepStatus={stepStatus}
          onTabChange={handleTabChange}
          isCalculated={isCalculated}
        />

        <CalculatorTabs
          activeTab={activeTab}
          onTabChange={handleTabChange}
          isCalculated={isCalculated}
          formData={formData}
          results={results}
          onFormChange={handleFormChange}
          onCalculation={handleCalculation}
          onReset={handleReset}
          downloadResults={downloadResults}
        />
      </div>
    </div>
  );
};

export default InvestmentCalculator;
