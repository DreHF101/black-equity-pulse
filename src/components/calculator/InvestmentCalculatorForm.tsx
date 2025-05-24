
import React from 'react';
import { InvestmentFormData } from '@/hooks/useInvestmentFormData';
import QuickPreviewCard from './form/QuickPreviewCard';
import InvestmentParametersCard from './form/InvestmentParametersCard';
import InvestmentStrategyCard from './form/InvestmentStrategyCard';
import FormActionButtons from './form/FormActionButtons';

interface InvestmentCalculatorFormProps {
  formData: InvestmentFormData;
  onFormChange: (field: keyof InvestmentFormData, value: any) => void;
  onSubmit: () => void;
  onReset: () => void;
}

const InvestmentCalculatorForm = ({ formData, onFormChange, onSubmit, onReset }: InvestmentCalculatorFormProps) => {
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleCalculateClick = async () => {
    console.log('Calculate button clicked - starting calculation');
    console.log('Current form data:', formData);
    
    setIsSubmitting(true);
    
    try {
      // Add a small delay to show loading state
      await new Promise(resolve => setTimeout(resolve, 500));
      onSubmit();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetClick = () => {
    console.log('Reset button clicked');
    setIsSubmitting(false);
    onReset();
  };

  return (
    <div className="space-y-6">
      <QuickPreviewCard formData={formData} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <InvestmentParametersCard 
          formData={formData} 
          onFormChange={onFormChange} 
        />

        <div className="space-y-6">
          <InvestmentStrategyCard 
            formData={formData} 
            onFormChange={onFormChange} 
          />
          
          <FormActionButtons
            isSubmitting={isSubmitting}
            onCalculate={handleCalculateClick}
            onReset={handleResetClick}
          />
        </div>
      </div>
    </div>
  );
};

export default InvestmentCalculatorForm;
