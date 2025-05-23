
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
    if (stepParam === "goals") {
      // Show a message about starting with assessment first
      toast.info("Start with the assessment to unlock goal setting!", {
        description: "Complete your investment assessment first to access personalized goal setting."
      });
    }
  }, [stepParam]);

  const updateProgress = (step: string) => {
    const currentStep = journeySteps.find(s => s.id === step);
    if (currentStep) {
      setJourneyProgress(currentStep.progress);
    }
  };

  const handleAssessmentComplete = (data: AssessmentFormData) => {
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
