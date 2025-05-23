
import { useState } from "react";
import { AssessmentFormData } from "../types";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

interface UseAssessmentFormProps {
  onComplete?: (data: AssessmentFormData) => void;
}

export const useAssessmentForm = ({ onComplete }: UseAssessmentFormProps = {}) => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<AssessmentFormData>({
    age: "",
    income: "",
    investmentExperience: "",
    riskTolerance: "",
    investmentGoals: [] as string[],
    investmentAmount: [1000],
    timeHorizon: "",
    communityFocus: [] as string[]
  });

  const totalSteps = 6;
  const progress = (currentStep / totalSteps) * 100;

  const updateField = <K extends keyof AssessmentFormData>(
    field: K, 
    value: AssessmentFormData[K]
  ) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleGoalChange = (goal: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        investmentGoals: [...prev.investmentGoals, goal]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        investmentGoals: prev.investmentGoals.filter(g => g !== goal)
      }));
    }
  };

  const handleCommunityFocusChange = (focus: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        communityFocus: [...prev.communityFocus, focus]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        communityFocus: prev.communityFocus.filter(f => f !== focus)
      }));
    }
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleCompleteAssessment = () => {
    // Check if all required fields are filled
    const requiredFields = ['age', 'income', 'investmentExperience', 'riskTolerance', 'timeHorizon'];
    const missingFields = requiredFields.filter(field => !formData[field as keyof AssessmentFormData]);
    
    if (missingFields.length > 0) {
      toast.error("Please complete all required fields before submitting", {
        description: "Some information is missing or incomplete"
      });
      return;
    }
    
    // If onComplete prop exists, call it with the form data
    if (onComplete) {
      onComplete(formData);
    } else {
      toast.success("Assessment completed!", {
        description: "Your investment profile has been generated."
      });
      
      // Default behavior if no onComplete handler is provided
      navigate("/recommendations");
    }
  };

  return {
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
  };
};
