
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAssessmentForm } from "./hooks/useAssessmentForm";
import PersonalInfoStep from "./steps/PersonalInfoStep";
import InvestmentExperienceStep from "./steps/InvestmentExperienceStep";
import InvestmentGoalsStep from "./steps/InvestmentGoalsStep";
import InvestmentAmountStep from "./steps/InvestmentAmountStep";
import InvestmentTimelineStep from "./steps/InvestmentTimelineStep";
import CommunityFocusStep from "./steps/CommunityFocusStep";
import { AssessmentFormData } from "./types";

interface InvestmentAssessmentFormProps {
  onComplete?: (data: AssessmentFormData) => void;
}

const InvestmentAssessmentForm = ({ onComplete }: InvestmentAssessmentFormProps) => {
  console.log("InvestmentAssessmentForm rendering...");
  
  const {
    currentStep,
    totalSteps,
    progress,
    formData,
    updateField,
    handleGoalChange,
    handleCommunityFocusChange,
    nextStep,
    prevStep,
    handleCompleteAssessment
  } = useAssessmentForm({ onComplete });

  console.log("Form state:", { currentStep, totalSteps, progress, formData });

  const renderStep = () => {
    console.log("Rendering step:", currentStep);
    switch (currentStep) {
      case 1:
        return <PersonalInfoStep formData={formData} updateField={updateField} />;
      case 2:
        return <InvestmentExperienceStep formData={formData} updateField={updateField} />;
      case 3:
        return <InvestmentGoalsStep formData={formData} handleGoalChange={handleGoalChange} />;
      case 4:
        return <InvestmentAmountStep formData={formData} updateField={updateField} />;
      case 5:
        return <InvestmentTimelineStep formData={formData} updateField={updateField} />;
      case 6:
        return <CommunityFocusStep formData={formData} handleCommunityFocusChange={handleCommunityFocusChange} />;
      default:
        return <div className="p-4 text-red-600">Unknown step: {currentStep}</div>;
    }
  };

  return (
    <div className="max-w-2xl mx-auto border border-gray-300 rounded-lg p-6 bg-white">
      <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded">
        <p className="text-sm text-blue-800">
          <strong>Form Debug:</strong> Current Step: {currentStep}/{totalSteps} | Progress: {Math.round(progress)}%
        </p>
      </div>
      
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Step {currentStep} of {totalSteps}</span>
          <span>{Math.round(progress)}% Complete</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <div className="mb-8">
        {renderStep()}
      </div>

      <div className="flex justify-between mt-8">
        <Button
          variant="outline"
          onClick={prevStep}
          disabled={currentStep === 1}
        >
          Previous
        </Button>
        
        {currentStep === totalSteps ? (
          <Button 
            onClick={handleCompleteAssessment}
            className="bg-green-700 hover:bg-green-800"
          >
            Complete Assessment
          </Button>
        ) : (
          <Button onClick={nextStep}>
            Next
          </Button>
        )}
      </div>
    </div>
  );
};

export default InvestmentAssessmentForm;

// Make sure the component exposes the same exports as the original file
export type { AssessmentFormData } from "./types";
