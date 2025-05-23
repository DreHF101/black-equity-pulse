
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";
import { TrendingUp, DollarSign, Users, Target, BarChart3, BookOpen, ArrowRight, Check } from "lucide-react";
import InvestmentAssessmentForm, { AssessmentFormData } from "@/components/investment-journey/InvestmentAssessmentForm";
import FinancialHealthCheck from "@/components/investment-journey/FinancialHealthCheck";
import InvestmentRecommendations from "@/components/investment-journey/InvestmentRecommendations";
import CommunityImpactTracker from "@/components/investment-journey/CommunityImpactTracker";
import WealthBuildingPlan from "@/components/investment-journey/WealthBuildingPlan";
import AssessmentResults from "@/components/investment-journey/AssessmentResults";
import { toast } from "sonner";

const StartInvestmentJourney = () => {
  const [activeTab, setActiveTab] = useState("assessment");
  const [journeyProgress, setJourneyProgress] = useState(20);
  const [assessmentComplete, setAssessmentComplete] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [formData, setFormData] = useState<AssessmentFormData | null>(null);

  const journeySteps = [
    { id: "assessment", title: "Investment Assessment", progress: 20 },
    { id: "financial-health", title: "Financial Health Check", progress: 40 },
    { id: "recommendations", title: "Personalized Recommendations", progress: 60 },
    { id: "plan", title: "Wealth Building Plan", progress: 80 },
    { id: "community-impact", title: "Community Impact", progress: 100 }
  ];

  const updateProgress = (step: string) => {
    const currentStep = journeySteps.find(s => s.id === step);
    if (currentStep) {
      setJourneyProgress(currentStep.progress);
    }
  };

  const handleAssessmentComplete = (data: AssessmentFormData) => {
    setFormData(data);
    setAssessmentComplete(true);
    setShowResults(true);
    toast.success("Assessment completed successfully!", {
      description: "Your personalized investment profile has been created."
    });
  };

  const handleCloseResults = () => {
    setShowResults(false);
    // Move to recommendations tab
    setActiveTab("recommendations");
    updateProgress("recommendations");
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Start Your Investment Journey
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto mb-8">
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

          {/* Key Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="text-center">
              <CardContent className="pt-6">
                <DollarSign className="h-12 w-12 mx-auto mb-4 text-green-600" />
                <h3 className="text-2xl font-bold">$18.2M</h3>
                <p className="text-gray-600">Community Wealth Created</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <Users className="h-12 w-12 mx-auto mb-4 text-blue-600" />
                <h3 className="text-2xl font-bold">12,847</h3>
                <p className="text-gray-600">Active Investors</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <TrendingUp className="h-12 w-12 mx-auto mb-4 text-purple-600" />
                <h3 className="text-2xl font-bold">27%</h3>
                <p className="text-gray-600">Average Annual Return</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <Target className="h-12 w-12 mx-auto mb-4 text-orange-600" />
                <h3 className="text-2xl font-bold">2040</h3>
                <p className="text-gray-600">Wealth Gap Goal</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Journey Content */}
        {showResults && formData ? (
          <AssessmentResults formData={formData} onClose={handleCloseResults} />
        ) : (
          /* Main Journey Tabs */
          <Tabs defaultValue="assessment" value={activeTab} onValueChange={(value) => {
            setActiveTab(value);
            updateProgress(value);
          }} className="w-full">
            <TabsList className="grid w-full max-w-5xl mx-auto grid-cols-2 md:grid-cols-5 mb-8">
              <TabsTrigger value="assessment" className="relative">
                Assessment
                {assessmentComplete && (
                  <span className="absolute -right-1 -top-1">
                    <Check className="h-4 w-4 text-green-600" />
                  </span>
                )}
              </TabsTrigger>
              <TabsTrigger value="financial-health" disabled={!assessmentComplete}>Financial Health</TabsTrigger>
              <TabsTrigger value="recommendations" disabled={!assessmentComplete}>Recommendations</TabsTrigger>
              <TabsTrigger value="plan" disabled={!assessmentComplete}>Wealth Plan</TabsTrigger>
              <TabsTrigger value="community-impact" disabled={!assessmentComplete}>Community Impact</TabsTrigger>
            </TabsList>
            
            <TabsContent value="assessment" className="space-y-8">
              <InvestmentAssessmentForm onComplete={handleAssessmentComplete} />
            </TabsContent>
            
            <TabsContent value="financial-health" className="space-y-8">
              <FinancialHealthCheck />
            </TabsContent>
            
            <TabsContent value="recommendations" className="space-y-8">
              <InvestmentRecommendations />
            </TabsContent>
            
            <TabsContent value="plan" className="space-y-8">
              <WealthBuildingPlan />
            </TabsContent>
            
            <TabsContent value="community-impact" className="space-y-8">
              <CommunityImpactTracker />
            </TabsContent>
          </Tabs>
        )}

        {/* Quick Access to Resources */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-center mb-8">Essential Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <BarChart3 className="h-12 w-12 text-blue-600 mb-4" />
                <CardTitle>Statistical Analysis</CardTitle>
                <CardDescription>
                  Comprehensive data on Black community statistics across education, employment, housing, and more
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link to="/statistics">View Statistics</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <BookOpen className="h-12 w-12 text-green-600 mb-4" />
                <CardTitle>Financial Education</CardTitle>
                <CardDescription>
                  Learn investment strategies, financial literacy, and wealth-building techniques
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link to="/investments?tab=education">Start Learning</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <TrendingUp className="h-12 w-12 text-purple-600 mb-4" />
                <CardTitle>Investment Opportunities</CardTitle>
                <CardDescription>
                  Browse active investment opportunities in Black-owned businesses and community projects
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild className="w-full">
                  <Link to="/investments/all">Explore Investments</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-green-700 text-white rounded-lg p-8 mt-16 text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Make an Impact?</h3>
          <p className="text-lg mb-6">
            Join thousands of investors who are actively working to close the wealth gap and empower the Black community.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button variant="white" size="lg" asChild>
              <Link to="/invest-now">Start Investing Now</Link>
            </Button>
            <Button variant="whiteOutline" size="lg" asChild>
              <Link to="/community">Join Our Community</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StartInvestmentJourney;
