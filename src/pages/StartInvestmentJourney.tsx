
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { AssessmentFormData } from "@/components/investment-journey/InvestmentAssessmentForm";
import InvestmentAssessmentForm from "@/components/investment-journey/InvestmentAssessmentForm";
import AssessmentResults from "@/components/investment-journey/AssessmentResults";
import JourneyHero from "@/components/investment-journey/hero/JourneyHero";
import StatisticsCards from "@/components/investment-journey/hero/StatisticsCards";
import JourneyTabs from "@/components/investment-journey/navigation/JourneyTabs";
import ResourcesSection from "@/components/investment-journey/resources/ResourcesSection";
import CallToAction from "@/components/investment-journey/cta/CallToAction";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Users, TrendingUp, Target, BookOpen, Calculator, BarChart } from "lucide-react";
import { toast } from "sonner";

const StartInvestmentJourney = () => {
  const [searchParams] = useSearchParams();
  const stepParam = searchParams.get("step");
  
  const [activeTab, setActiveTab] = useState("assessment");
  const [journeyProgress, setJourneyProgress] = useState(20);
  const [completionStatus, setCompletionStatus] = useState({
    assessment: false,
    financialHealth: false,
    recommendations: false,
    plan: false,
    communityImpact: false
  });
  const [showResults, setShowResults] = useState(false);
  const [formData, setFormData] = useState<AssessmentFormData | null>(null);

  const journeySteps = [
    { id: "assessment", title: "Investment Assessment", progress: 20, icon: Calculator },
    { id: "financial-health", title: "Financial Health Check", progress: 40, icon: BarChart },
    { id: "recommendations", title: "Personalized Recommendations", progress: 60, icon: Target },
    { id: "plan", title: "Wealth Building Plan", progress: 80, icon: TrendingUp },
    { id: "community-impact", title: "Community Impact", progress: 100, icon: Users }
  ];

  // Handle URL parameter for direct navigation to goals step
  useEffect(() => {
    console.log("StartInvestmentJourney mounted, stepParam:", stepParam);
    console.log("Current activeTab:", activeTab);
    console.log("ShowResults:", showResults);
    
    if (stepParam === "goals") {
      // Show a message about starting with assessment first
      toast.info("Start with the assessment to unlock goal setting!", {
        description: "Complete your investment assessment first to access personalized goal setting."
      });
    }
  }, [stepParam, activeTab, showResults]);

  const updateProgress = (step: string) => {
    const currentStep = journeySteps.find(s => s.id === step);
    if (currentStep) {
      setJourneyProgress(currentStep.progress);
    }
  };

  const handleAssessmentComplete = (data: AssessmentFormData) => {
    console.log("Assessment completed with data:", data);
    setFormData(data);
    setCompletionStatus(prev => ({ ...prev, assessment: true }));
    setShowResults(true);
    setJourneyProgress(40);
    toast.success("Assessment completed successfully!", {
      description: "Your personalized investment profile has been created."
    });
  };

  const handleCloseResults = () => {
    setShowResults(false);
    setActiveTab("financial-health");
    updateProgress("financial-health");
  };

  const handleTabChange = (value: string) => {
    console.log("Tab changed to:", value);
    setActiveTab(value);
    updateProgress(value);
  };

  const handleTabComplete = (tabName: string) => {
    setCompletionStatus(prev => ({ ...prev, [tabName]: true }));
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Enhanced Hero Section with Cohesive Branding */}
        <div className="text-center mb-12 bg-gradient-to-r from-green-50 to-blue-50 rounded-3xl p-8">
          <div className="max-w-4xl mx-auto">
            <Badge className="mb-4 bg-green-100 text-green-800 border-green-200">
              Investment Journey
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
              Start Your Investment Journey
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Join our mission to close the racial wealth gap by 2040. Together, we can create a more 
              equitable economic future through strategic investments in the Black community.
            </p>
            
            {/* Progress Indicator */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Your Journey Progress</span>
                <span>{journeyProgress}% Complete</span>
              </div>
              <Progress value={journeyProgress} className="h-3" />
            </div>
          </div>
        </div>

        {/* Journey Steps Overview */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          {journeySteps.map((step, index) => {
            const IconComponent = step.icon;
            const isCompleted = completionStatus[step.id as keyof typeof completionStatus];
            const isCurrent = activeTab === step.id;
            
            return (
              <Card 
                key={step.id} 
                className={`transition-all duration-200 ${
                  isCurrent ? 'ring-2 ring-green-500 bg-green-50' : 
                  isCompleted ? 'bg-green-100 border-green-200' : 
                  'hover:shadow-md'
                }`}
              >
                <CardContent className="p-4 text-center">
                  <div className={`w-12 h-12 mx-auto mb-3 rounded-full flex items-center justify-center ${
                    isCompleted ? 'bg-green-500' : 
                    isCurrent ? 'bg-green-600' : 
                    'bg-gray-200'
                  }`}>
                    <IconComponent className={`h-6 w-6 ${
                      isCompleted || isCurrent ? 'text-white' : 'text-gray-500'
                    }`} />
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{step.title}</h3>
                  <div className="text-xs text-gray-500">Step {index + 1}</div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <StatisticsCards />

        {/* Main Content Area */}
        <div className="mb-12">
          {showResults && formData ? (
            <AssessmentResults formData={formData} onClose={handleCloseResults} />
          ) : activeTab === "assessment" ? (
            <div>
              <Card className="mb-8 bg-white shadow-lg border-0">
                <CardHeader className="text-center pb-6">
                  <CardTitle className="text-2xl text-gray-900">Investment Assessment</CardTitle>
                  <CardDescription className="text-lg">
                    Let's understand your investment goals and build a personalized strategy
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <InvestmentAssessmentForm onComplete={handleAssessmentComplete} />
                </CardContent>
              </Card>
            </div>
          ) : (
            <JourneyTabs 
              activeTab={activeTab}
              completionStatus={completionStatus}
              assessmentData={formData}
              onTabChange={handleTabChange}
              onAssessmentComplete={handleAssessmentComplete}
              onTabComplete={handleTabComplete}
            />
          )}
        </div>

        <ResourcesSection />
        <CallToAction />
      </div>
    </div>
  );
};

export default StartInvestmentJourney;
