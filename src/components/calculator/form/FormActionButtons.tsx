
import React from 'react';
import { Button } from '@/components/ui/button';
import { Target, RotateCcw } from 'lucide-react';

interface FormActionButtonsProps {
  isSubmitting: boolean;
  onCalculate: () => void;
  onReset: () => void;
}

const FormActionButtons = ({ isSubmitting, onCalculate, onReset }: FormActionButtonsProps) => {
  return (
    <div className="flex gap-4 pt-6">
      <Button 
        type="button"
        onClick={onCalculate}
        disabled={isSubmitting}
        className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold py-3 shadow-lg"
      >
        {isSubmitting ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
            Calculating...
          </>
        ) : (
          <>
            <Target className="h-4 w-4 mr-2" />
            Calculate Returns
          </>
        )}
      </Button>
      <Button 
        type="button"
        onClick={onReset}
        variant="outline" 
        className="flex items-center gap-2 border-gray-300 hover:border-gray-400 px-6"
        disabled={isSubmitting}
      >
        <RotateCcw className="h-4 w-4" />
        Reset
      </Button>
    </div>
  );
};

export default FormActionButtons;
