
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Download, FileText, Share2, Trophy, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { AssessmentFormData } from "./InvestmentAssessmentForm";

interface AssessmentResultsProps {
  formData: AssessmentFormData;
  onClose?: () => void;
}

interface CalculatedResults {
  riskScore: number;
  recommendedAllocation: {
    conservative: number;
    moderate: number;
    aggressive: number;
  };
  projectedReturns: {
    oneYear: number;
    fiveYears: number;
    tenYears: number;
    twentyYears: number;
  };
  communityImpact: number;
  bestInvestmentTypes: string[];
}

const AssessmentResults = ({ formData, onClose }: AssessmentResultsProps) => {
  const [results, setResults] = useState<CalculatedResults | null>(null);
  const [loading, setLoading] = useState(true);

  // Calculate assessment results based on form data
  useEffect(() => {
    setLoading(true);
    
    // Simulate calculation delay
    setTimeout(() => {
      // Calculate risk score based on inputs
      let riskScore = 0;
      
      // Age factor
      if (formData.age === "18-25") riskScore += 10;
      else if (formData.age === "26-35") riskScore += 8;
      else if (formData.age === "36-45") riskScore += 6;
      else if (formData.age === "46-55") riskScore += 4;
      else riskScore += 2; // 56+
      
      // Risk tolerance
      if (formData.riskTolerance === "conservative") riskScore += 2;
      else if (formData.riskTolerance === "moderate") riskScore += 5;
      else if (formData.riskTolerance === "aggressive") riskScore += 10;
      
      // Investment experience
      if (formData.investmentExperience === "beginner") riskScore += 3;
      else if (formData.investmentExperience === "intermediate") riskScore += 5;
      else if (formData.investmentExperience === "advanced") riskScore += 8;
      else if (formData.investmentExperience === "expert") riskScore += 10;
      
      // Time horizon
      if (formData.timeHorizon === "short") riskScore += 2;
      else if (formData.timeHorizon === "medium") riskScore += 5;
      else if (formData.timeHorizon === "long") riskScore += 8;
      else if (formData.timeHorizon === "retirement") riskScore += 10;
      
      // Normalize to 0-100
      riskScore = Math.min(100, Math.max(0, riskScore * 2.5));
      
      // Calculate allocation based on risk score
      let conservative, moderate, aggressive;
      if (riskScore < 30) {
        conservative = 70;
        moderate = 25;
        aggressive = 5;
      } else if (riskScore < 50) {
        conservative = 50;
        moderate = 40;
        aggressive = 10;
      } else if (riskScore < 70) {
        conservative = 30;
        moderate = 50;
        aggressive = 20;
      } else {
        conservative = 10;
        moderate = 40;
        aggressive = 50;
      }
      
      // Calculate projected returns
      const initialAmount = formData.investmentAmount[0];
      const avgReturn = 0.02 + (riskScore / 1000); // Higher risk score = higher return potential
      
      const oneYear = initialAmount * (1 + avgReturn);
      const fiveYears = initialAmount * Math.pow(1 + avgReturn, 5);
      const tenYears = initialAmount * Math.pow(1 + avgReturn, 10);
      const twentyYears = initialAmount * Math.pow(1 + avgReturn, 20);
      
      // Calculate community impact score
      let communityImpact = formData.communityFocus.length * 10;
      if (formData.investmentGoals.includes("Support Black-owned businesses")) communityImpact += 20;
      if (formData.investmentGoals.includes("Create community impact")) communityImpact += 20;
      if (formData.investmentGoals.includes("Support economic empowerment")) communityImpact += 20;
      communityImpact = Math.min(100, communityImpact);
      
      // Determine best investment types based on profile
      let bestInvestmentTypes = [];
      if (riskScore < 30) {
        bestInvestmentTypes = ["Community Development Funds", "Educational Scholarships", "Low-Risk Community Bonds"];
      } else if (riskScore < 60) {
        bestInvestmentTypes = ["Real Estate Development", "Black-owned Business Investments", "Community Infrastructure"];
      } else {
        bestInvestmentTypes = ["Tech Startup Equity", "Venture Capital Funds", "High-Growth Sectors"];
      }
      
      setResults({
        riskScore,
        recommendedAllocation: { conservative, moderate, aggressive },
        projectedReturns: { oneYear, fiveYears, tenYears, twentyYears },
        communityImpact,
        bestInvestmentTypes
      });
      
      setLoading(false);
    }, 1500);
  }, [formData]);

  // Handle download PDF function
  const handleDownloadPDF = () => {
    toast.success("Assessment report download started", {
      description: "Your personal investment profile is being downloaded"
    });
    
    // In a real implementation, this would generate a PDF using a library like jsPDF
    // For now we'll simulate the download process
    setTimeout(() => {
      const element = document.createElement("a");
      element.setAttribute("href", "data:text/plain;charset=utf-8,");
      element.setAttribute("download", "investment-assessment-report.pdf");
      element.style.display = "none";
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }, 1000);
  };

  // Handle sharing functionality
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'My Investment Assessment Results',
        text: 'Check out my personalized investment profile for closing the racial wealth gap',
        url: window.location.href
      })
      .then(() => toast.success("Successfully shared your assessment"))
      .catch((error) => toast.error("Error sharing assessment"));
    } else {
      // Fallback for browsers that don't support navigator.share
      navigator.clipboard.writeText(window.location.href)
        .then(() => toast.success("Link copied to clipboard"))
        .catch(() => toast.error("Failed to copy link"));
    }
  };

  if (loading) {
    return (
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-center">Processing Your Results</CardTitle>
          <CardDescription className="text-center">
            We're calculating your personalized investment profile...
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center">
          <div className="w-full max-w-md">
            <Progress value={80} className="h-2 mb-4" />
            <p className="text-center text-gray-500">Please wait while we analyze your responses</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!results) return null;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="text-2xl md:text-3xl">Your Investment Profile</CardTitle>
          <CardDescription>
            Based on your responses, we've created a personalized investment profile to help you make informed decisions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <h3 className="font-medium">Risk Profile</h3>
              <div className="h-4 bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 rounded-full" />
              <div className="relative">
                <div 
                  className="absolute top-[-8px]" 
                  style={{ left: `${results.riskScore}%`, transform: 'translateX(-50%)' }}
                >
                  <div className="w-4 h-4 bg-black rounded-full" />
                  <p className="text-sm font-medium mt-2">{results.riskScore}/100</p>
                </div>
              </div>
              <div className="flex justify-between text-sm mt-4">
                <span>Conservative</span>
                <span>Balanced</span>
                <span>Aggressive</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <h3 className="font-medium">Community Impact</h3>
              <Progress value={results.communityImpact} className="h-4" />
              <div className="flex justify-between text-sm">
                <span>Low</span>
                <span className="font-medium">{results.communityImpact}%</span>
                <span>High</span>
              </div>
            </div>
            
            <div className="space-y-2">
              <h3 className="font-medium">Best For You</h3>
              <ul className="space-y-1">
                {results.bestInvestmentTypes.map((type, i) => (
                  <li key={i} className="flex items-center text-sm">
                    <Trophy className="h-4 w-4 mr-2 text-green-600" />
                    {type}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <Separator className="my-6" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium mb-3">Recommended Portfolio Allocation</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Conservative</span>
                    <span>{results.recommendedAllocation.conservative}%</span>
                  </div>
                  <Progress value={results.recommendedAllocation.conservative} className="h-2 bg-green-100" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Moderate</span>
                    <span>{results.recommendedAllocation.moderate}%</span>
                  </div>
                  <Progress value={results.recommendedAllocation.moderate} className="h-2 bg-yellow-100" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span>Aggressive</span>
                    <span>{results.recommendedAllocation.aggressive}%</span>
                  </div>
                  <Progress value={results.recommendedAllocation.aggressive} className="h-2 bg-red-100" />
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="font-medium mb-3">Projected Growth (${formData.investmentAmount[0]} initial)</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">1 Year</span>
                  <span className="font-medium">${results.projectedReturns.oneYear.toFixed(0)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">5 Years</span>
                  <span className="font-medium">${results.projectedReturns.fiveYears.toFixed(0)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">10 Years</span>
                  <span className="font-medium">${results.projectedReturns.tenYears.toFixed(0)}</span>
                </div>
                <div className="flex justify-between border-t pt-2 mt-2">
                  <span className="text-sm">20 Years</span>
                  <span className="font-medium text-green-700">${results.projectedReturns.twentyYears.toFixed(0)}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-green-50 p-4 rounded-md mt-6">
            <div className="flex items-start gap-3">
              <TrendingUp className="h-5 w-5 text-green-700 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-medium text-green-800">Next Steps</h3>
                <p className="text-sm text-green-700 mt-1">
                  Based on your profile, we recommend exploring our curated investment opportunities in 
                  {results.riskScore < 40 ? " educational programs and community development." : 
                   results.riskScore < 70 ? " real estate development and established businesses." : 
                   " high-growth startups and technology companies."}
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Button onClick={handleDownloadPDF} className="bg-green-700 hover:bg-green-800">
          <Download className="mr-2 h-4 w-4" />
          Download Full Report (PDF)
        </Button>
        <Button variant="outline" onClick={handleShare}>
          <Share2 className="mr-2 h-4 w-4" />
          Share Results
        </Button>
        {onClose && (
          <Button variant="outline" onClick={onClose}>
            <FileText className="mr-2 h-4 w-4" />
            View Recommendations
          </Button>
        )}
      </div>
    </div>
  );
};

export default AssessmentResults;
