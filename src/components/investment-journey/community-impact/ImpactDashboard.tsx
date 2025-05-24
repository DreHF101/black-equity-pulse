
import { AssessmentFormData } from "../types";
import ImpactMetricsCards from "./ImpactMetricsCards";
import CommunityStatisticsCharts from "./CommunityStatisticsCharts";
import PoliceDiscriminationAnalysis from "./PoliceDiscriminationAnalysis";
import WealthGapImpactChart from "./WealthGapImpactChart";
import InvestmentProfileSummary from "./InvestmentProfileSummary";
import ProgressTracking from "./ProgressTracking";
import MaximizeCommunityImpact from "./MaximizeCommunityImpact";
import DashboardFooterActions from "./DashboardFooterActions";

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
      <InvestmentProfileSummary 
        assessmentData={assessmentData} 
        impactMetrics={impactMetrics} 
      />

      {/* Impact Metrics Cards */}
      <ImpactMetricsCards assessmentData={assessmentData} />

      {/* Wealth Gap Impact Chart */}
      <WealthGapImpactChart assessmentData={assessmentData} />

      {/* Community Statistics Dashboard */}
      <CommunityStatisticsCharts />

      {/* Police Discrimination Analysis */}
      <PoliceDiscriminationAnalysis />

      {/* Progress Tracking */}
      <ProgressTracking assessmentData={assessmentData} />

      {/* Maximize Your Community Impact Section */}
      <MaximizeCommunityImpact />

      {/* Footer Actions */}
      <DashboardFooterActions 
        onBack={onBack} 
        onDownloadReport={handleDownloadReport} 
      />
    </div>
  );
};

export default ImpactDashboard;
