import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { User, DollarSign, Target, Clock, TrendingUp } from "lucide-react";
import { toast } from "sonner";

// Define the assessment form data structure
export interface AssessmentFormData {
  age: string;
  income: string;
  investmentExperience: string;
  riskTolerance: string;
  investmentGoals: string[];
  investmentAmount: number[];
  timeHorizon: string;
  communityFocus: string[];
}

interface InvestmentAssessmentFormProps {
  onComplete?: (data: AssessmentFormData) => void;
}

const InvestmentAssessmentForm = ({ onComplete }: InvestmentAssessmentFormProps) => {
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

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Personal Information
              </CardTitle>
              <CardDescription>Help us understand your background</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="age">Age Range</Label>
                <RadioGroup value={formData.age} onValueChange={(value) => setFormData(prev => ({ ...prev, age: value }))}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="18-25" id="age1" />
                    <Label htmlFor="age1">18-25</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="26-35" id="age2" />
                    <Label htmlFor="age2">26-35</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="36-45" id="age3" />
                    <Label htmlFor="age3">36-45</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="46-55" id="age4" />
                    <Label htmlFor="age4">46-55</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="56+" id="age5" />
                    <Label htmlFor="age5">56+</Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label htmlFor="income">Annual Income</Label>
                <RadioGroup value={formData.income} onValueChange={(value) => setFormData(prev => ({ ...prev, income: value }))}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="under-30k" id="income1" />
                    <Label htmlFor="income1">Under $30,000</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="30k-50k" id="income2" />
                    <Label htmlFor="income2">$30,000 - $50,000</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="50k-75k" id="income3" />
                    <Label htmlFor="income3">$50,000 - $75,000</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="75k-100k" id="income4" />
                    <Label htmlFor="income4">$75,000 - $100,000</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="100k+" id="income5" />
                    <Label htmlFor="income5">Over $100,000</Label>
                  </div>
                </RadioGroup>
              </div>
            </CardContent>
          </Card>
        );

      case 2:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Investment Experience
              </CardTitle>
              <CardDescription>Tell us about your investment background</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label>How would you describe your investment experience?</Label>
                <RadioGroup value={formData.investmentExperience} onValueChange={(value) => setFormData(prev => ({ ...prev, investmentExperience: value }))}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="beginner" id="exp1" />
                    <Label htmlFor="exp1">Beginner - I'm new to investing</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="intermediate" id="exp2" />
                    <Label htmlFor="exp2">Intermediate - I have some experience</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="advanced" id="exp3" />
                    <Label htmlFor="exp3">Advanced - I'm experienced with various investments</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="expert" id="exp4" />
                    <Label htmlFor="exp4">Expert - I have extensive investment knowledge</Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label>What's your risk tolerance?</Label>
                <RadioGroup value={formData.riskTolerance} onValueChange={(value) => setFormData(prev => ({ ...prev, riskTolerance: value }))}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="conservative" id="risk1" />
                    <Label htmlFor="risk1">Conservative - I prefer stable, lower-risk investments</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="moderate" id="risk2" />
                    <Label htmlFor="risk2">Moderate - I can handle some volatility for better returns</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="aggressive" id="risk3" />
                    <Label htmlFor="risk3">Aggressive - I'm comfortable with high-risk, high-reward investments</Label>
                  </div>
                </RadioGroup>
              </div>
            </CardContent>
          </Card>
        );

      case 3:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Investment Goals
              </CardTitle>
              <CardDescription>What are you hoping to achieve? (Select all that apply)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                "Build long-term wealth",
                "Generate passive income",
                "Support Black-owned businesses",
                "Create community impact",
                "Save for retirement",
                "Fund education expenses",
                "Build emergency fund",
                "Support economic empowerment"
              ].map((goal) => (
                <div key={goal} className="flex items-center space-x-2">
                  <Checkbox
                    id={goal}
                    checked={formData.investmentGoals.includes(goal)}
                    onCheckedChange={(checked) => handleGoalChange(goal, checked as boolean)}
                  />
                  <Label htmlFor={goal}>{goal}</Label>
                </div>
              ))}
            </CardContent>
          </Card>
        );

      case 4:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Investment Amount
              </CardTitle>
              <CardDescription>How much are you looking to invest initially?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <Label>Initial Investment Amount</Label>
                  <span className="font-medium">${formData.investmentAmount[0]}</span>
                </div>
                <Slider
                  value={formData.investmentAmount}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, investmentAmount: value }))}
                  max={10000}
                  min={100}
                  step={100}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>$100</span>
                  <span>$10,000+</span>
                </div>
              </div>
            </CardContent>
          </Card>
        );

      case 5:
        return (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Investment Timeline
              </CardTitle>
              <CardDescription>When do you expect to need access to your investment?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <RadioGroup value={formData.timeHorizon} onValueChange={(value) => setFormData(prev => ({ ...prev, timeHorizon: value }))}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="short" id="time1" />
                  <Label htmlFor="time1">Short-term (1-3 years)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="medium" id="time2" />
                  <Label htmlFor="time2">Medium-term (3-7 years)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="long" id="time3" />
                  <Label htmlFor="time3">Long-term (7+ years)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="retirement" id="time4" />
                  <Label htmlFor="time4">Retirement planning (10+ years)</Label>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>
        );

      case 6:
        return (
          <Card>
            <CardHeader>
              <CardTitle>Community Focus Areas</CardTitle>
              <CardDescription>Which areas of community development interest you most? (Select all that apply)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                "Black-owned technology companies",
                "Community real estate development",
                "Educational institutions and programs",
                "Healthcare and wellness businesses",
                "Financial services and banking",
                "Retail and consumer goods",
                "Professional services",
                "Arts and entertainment"
              ].map((focus) => (
                <div key={focus} className="flex items-center space-x-2">
                  <Checkbox
                    id={focus}
                    checked={formData.communityFocus.includes(focus)}
                    onCheckedChange={(checked) => handleCommunityFocusChange(focus, checked as boolean)}
                  />
                  <Label htmlFor={focus}>{focus}</Label>
                </div>
              ))}
            </CardContent>
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Step {currentStep} of {totalSteps}</span>
          <span>{Math.round(progress)}% Complete</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {renderStep()}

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
