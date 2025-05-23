
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { AssessmentFormData } from "@/components/investment-journey/InvestmentAssessmentForm";
import AssessmentResults from "@/components/investment-journey/AssessmentResults";
import JourneyHero from "@/components/investment-journey/hero/JourneyHero";
import StatisticsCards from "@/components/investment-journey/hero/StatisticsCards";
import JourneyTabs from "@/components/investment-journey/navigation/JourneyTabs";
import ResourcesSection from "@/components/investment-journey/resources/ResourcesSection";
import CallToAction from "@/components/investment-journey/cta/CallToAction";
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
    { id: "assessment", title: "Investment Assessment", progress: 20 },
    { id: "financial-health", title: "Financial Health Check", progress: 40 },
    { id: "recommendations", title: "Personalized Recommendations", progress: 60 },
    { id: "plan", title: "Wealth Building Plan", progress: 80 },
    { id: "community-impact", title: "Community Impact", progress: 100 }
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
        <JourneyHero journeyProgress={journeyProgress} />
        <StatisticsCards />

        {/* Add a visual indicator for debugging */}
        <div className="mb-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Debug Info:</strong> Active Tab: {activeTab} | Show Results: {showResults ? 'Yes' : 'No'} | Step Param: {stepParam || 'None'}
          </p>
          <p className="text-sm text-blue-600 mt-2">
            Form Data: {formData ? 'Present' : 'None'} | Assessment Complete: {completionStatus.assessment ? 'Yes' : 'No'}
          </p>
        </div>

        {/* Clear visual indicator when the form should be showing */}
        {!showResults && activeTab === "assessment" && (
          <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm text-green-800">
              ✅ Assessment form should be visible below. If you don't see it, there may be a rendering issue.
            </p>
          </div>
        )}

        {showResults && formData ? (
          <AssessmentResults formData={formData} onClose={handleCloseResults} />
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

        <ResourcesSection />
        <CallToAction />
      </div>
    </div>
  );
};

export default StartInvestmentJourney;
