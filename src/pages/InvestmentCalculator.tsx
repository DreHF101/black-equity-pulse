
import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import InvestmentCalculatorForm from '@/components/calculator/InvestmentCalculatorForm';
import CalculatorResults from '@/components/calculator/CalculatorResults';
import WealthGapImpactAnalysis from '@/components/calculator/WealthGapImpactAnalysis';
import EducationalResources from '@/components/calculator/EducationalResources';
import CommunityImpactProjections from '@/components/calculator/CommunityImpactProjections';
import { useInvestmentCalculator } from '@/hooks/useInvestmentCalculator';
import { Calculator, BarChart, Target, BookOpen, Users, TrendingUp } from 'lucide-react';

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
    { id: 'calculator', title: 'Input Parameters', progress: 20, icon: Calculator, description: 'Enter investment details' },
    { id: 'results', title: 'View Results', progress: 40, icon: BarChart, description: 'See projections' },
    { id: 'impact', title: 'Wealth Gap Impact', progress: 60, icon: Target, description: 'Analyze community impact' },
    { id: 'education', title: 'Learn More', progress: 80, icon: BookOpen, description: 'Educational resources' },
    { id: 'community', title: 'Community Impact', progress: 100, icon: Users, description: 'Community projections' }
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

  const updateProgress = (completedSteps: string[]) => {
    const newStatus = { ...stepStatus };
    completedSteps.forEach(step => {
      newStatus[step as keyof typeof stepStatus] = true;
    });
    setStepStatus(newStatus);
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Enhanced Hero Section with Gradient Background */}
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

        {/* Journey Steps Overview */}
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
                  onClick={() => isAccessible && handleTabChange(step.id)}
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

        {/* Enhanced Tab Navigation */}
        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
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
              onFormChange={handleFormChange}
              onSubmit={handleCalculation}
              onReset={handleReset}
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
      </div>
    </div>
  );
};

export default InvestmentCalculator;
