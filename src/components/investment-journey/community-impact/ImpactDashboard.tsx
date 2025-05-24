
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  Building2, 
  GraduationCap, 
  Shield, 
  Home,
  Briefcase,
  Heart,
  AlertTriangle,
  FileText,
  Download,
  Share2,
  BookOpen
} from "lucide-react";
import { AssessmentFormData } from "../types";
import ImpactMetricsCards from "./ImpactMetricsCards";
import CommunityStatisticsCharts from "./CommunityStatisticsCharts";
import PoliceDiscriminationAnalysis from "./PoliceDiscriminationAnalysis";
import WealthGapImpactChart from "./WealthGapImpactChart";

interface ImpactDashboardProps {
  assessmentData: AssessmentFormData;
  onBack: () => void;
}

const ImpactDashboard = ({ assessmentData, onBack }: ImpactDashboardProps) => {
  const calculateImpactMetrics = () => {
    const investmentAmount = assessmentData.investmentAmount[0] || 1000;
    const communityImpact = investmentAmount * 0.25; // 25% direct community impact
    const jobsCreated = Math.floor(investmentAmount / 5000); // 1 job per $5k invested
    const familiesHelped = Math.floor(investmentAmount / 2000); // 1 family per $2k invested
    
    return {
      totalInvestment: investmentAmount,
      communityImpact,
      jobsCreated,
      familiesHelped,
      businessesSupported: Math.floor(investmentAmount / 10000),
      educationImpact: Math.floor(investmentAmount / 1000)
    };
  };

  const impactMetrics = calculateImpactMetrics();

  const handleDownloadReport = () => {
    // Mock download functionality
    console.log("Downloading community impact report...");
  };

  return (
    <div className="space-y-8">
      {/* Dashboard Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-green-800">Community Impact Dashboard</h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Track how your investments are making a real difference in the Black community and contributing to closing the wealth gap by 2040
        </p>
      </div>

      {/* Your Investment Profile Impact Summary */}
      <Card className="border-green-200 bg-green-50/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-800">
            <Users className="h-6 w-6" />
            Your Investment Impact Profile
          </CardTitle>
          <CardDescription className="text-lg">
            Based on your ${assessmentData.investmentAmount[0]?.toLocaleString() || "1,000"} investment with {assessmentData.riskTolerance} risk tolerance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">${impactMetrics.communityImpact.toLocaleString()}</div>
              <div className="text-sm text-gray-600">Direct Community Impact</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">{impactMetrics.jobsCreated}</div>
              <div className="text-sm text-gray-600">Jobs Created/Supported</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">{impactMetrics.familiesHelped}</div>
              <div className="text-sm text-gray-600">Families Helped</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">{impactMetrics.businessesSupported}</div>
              <div className="text-sm text-gray-600">Black Businesses Supported</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Impact Metrics Cards */}
      <ImpactMetricsCards assessmentData={assessmentData} />

      {/* Wealth Gap Impact Chart */}
      <WealthGapImpactChart assessmentData={assessmentData} />

      {/* Community Statistics Dashboard */}
      <CommunityStatisticsCharts />

      {/* Police Discrimination Analysis */}
      <PoliceDiscriminationAnalysis />

      {/* Progress Tracking */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-green-600" />
            2040 Wealth Gap Progress
          </CardTitle>
          <CardDescription>
            Your contribution to closing the Black-White wealth gap by 2040
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span>Community Wealth Building</span>
              <span>15% Complete</span>
            </div>
            <Progress value={15} className="h-3" />
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span>Black Business Investment</span>
              <span>23% Complete</span>
            </div>
            <Progress value={23} className="h-3" />
          </div>
          
          <div className="space-y-4">
            <div className="flex justify-between text-sm">
              <span>Education & Opportunity Access</span>
              <span>31% Complete</span>
            </div>
            <Progress value={31} className="h-3" />
          </div>

          <div className="mt-6 p-4 bg-green-50 rounded-lg">
            <p className="text-sm text-green-800">
              <strong>Your Impact:</strong> By investing ${assessmentData.investmentAmount[0]?.toLocaleString() || "1,000"} 
              in Black businesses and community development, you're directly contributing to wealth circulation 
              and helping build economic power within our community.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Maximize Your Community Impact Section */}
      <Card>
        <CardHeader>
          <CardTitle>Maximize Your Community Impact</CardTitle>
          <CardDescription>
            Take these actions to amplify your investment's effect on the community
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-800">
                  <Share2 className="h-5 w-5" />
                  Share Your Journey
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Encourage friends and family to join the movement
                </p>
                <Button className="w-full bg-green-700 hover:bg-green-800" asChild>
                  <Link to="/forum">
                    Share Impact
                  </Link>
                </Button>
              </CardContent>
            </Card>
            
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-800">
                  <TrendingUp className="h-5 w-5" />
                  Increase Investment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Double your community impact with additional investments
                </p>
                <Button className="w-full bg-green-700 hover:bg-green-800" asChild>
                  <Link to="/investments">
                    Invest More
                  </Link>
                </Button>
              </CardContent>
            </Card>
            
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-800">
                  <Users className="h-5 w-5" />
                  Community Advocacy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Support policy changes that benefit the Black community
                </p>
                <Button className="w-full bg-green-700 hover:bg-green-800" asChild>
                  <Link to="/community">
                    Learn More
                  </Link>
                </Button>
              </CardContent>
            </Card>
            
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-800">
                  <BookOpen className="h-5 w-5" />
                  Educational Resources
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Access tools to improve financial literacy
                </p>
                <Button className="w-full bg-green-700 hover:bg-green-800" asChild>
                  <Link to="/resources">
                    Access Resources
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      {/* Footer Actions */}
      <div className="flex justify-between items-center pt-6 border-t">
        <Button variant="outline" onClick={onBack}>
          Back to Tracker
        </Button>
        <div className="flex gap-4">
          <Button variant="outline" onClick={handleDownloadReport}>
            <Download className="h-4 w-4 mr-2" />
            Download Report
          </Button>
          <Button className="bg-green-600 hover:bg-green-700" asChild>
            <Link to="/schedule-consultation">
              <FileText className="h-4 w-4 mr-2" />
              Schedule Consultation
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ImpactDashboard;
