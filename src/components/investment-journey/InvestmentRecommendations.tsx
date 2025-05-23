
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";
import { TrendingUp, Building, GraduationCap, Heart, DollarSign, Users, Star } from "lucide-react";

const InvestmentRecommendations = () => {
  const recommendations = [
    {
      id: 1,
      title: "Black Tech Accelerator Fund",
      description: "Support emerging Black-owned technology companies with high growth potential",
      category: "Technology",
      riskLevel: "Moderate",
      expectedReturn: "8-12%",
      minInvestment: "$500",
      impact: "High",
      matchScore: 92,
      icon: <TrendingUp className="h-6 w-6 text-blue-600" />,
      reasons: [
        "Matches your technology sector interest",
        "Aligns with moderate risk tolerance",
        "Strong historical performance"
      ]
    },
    {
      id: 2,
      title: "Community Real Estate Development",
      description: "Invest in affordable housing and commercial real estate in Black communities",
      category: "Real Estate",
      riskLevel: "Conservative",
      expectedReturn: "6-9%",
      minInvestment: "$1,000",
      impact: "Very High",
      matchScore: 88,
      icon: <Building className="h-6 w-6 text-green-600" />,
      reasons: [
        "Conservative risk profile fits your preference",
        "Strong community impact alignment",
        "Stable asset class for long-term growth"
      ]
    },
    {
      id: 3,
      title: "Educational Excellence Fund",
      description: "Support Black educational institutions and scholarship programs",
      category: "Education",
      riskLevel: "Low",
      expectedReturn: "5-8%",
      minInvestment: "$250",
      impact: "Very High",
      matchScore: 85,
      icon: <GraduationCap className="h-6 w-6 text-purple-600" />,
      reasons: [
        "Low risk matches conservative approach",
        "High social impact on education",
        "Accessible minimum investment"
      ]
    },
    {
      id: 4,
      title: "Healthcare Innovation Portfolio",
      description: "Invest in Black-owned healthcare and wellness companies",
      category: "Healthcare",
      riskLevel: "Moderate",
      expectedReturn: "7-11%",
      minInvestment: "$750",
      impact: "High",
      matchScore: 82,
      icon: <Heart className="h-6 w-6 text-red-600" />,
      reasons: [
        "Growing healthcare sector",
        "Addresses health disparities",
        "Moderate risk-return profile"
      ]
    }
  ];

  const portfolioSuggestion = {
    conservative: 40,
    moderate: 45,
    aggressive: 15
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Low": return "bg-green-100 text-green-800";
      case "Conservative": return "bg-green-100 text-green-800";
      case "Moderate": return "bg-yellow-100 text-yellow-800";
      case "High": return "bg-orange-100 text-orange-800";
      case "Aggressive": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="h-5 w-5" />
            Personalized Investment Recommendations
          </CardTitle>
          <CardDescription>
            Based on your assessment, here are the investment opportunities that best match your profile and goals
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {recommendations.map((rec) => (
            <Card key={rec.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex items-start gap-3">
                    {rec.icon}
                    <div>
                      <CardTitle className="text-lg">{rec.title}</CardTitle>
                      <CardDescription>{rec.description}</CardDescription>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">{rec.matchScore}%</div>
                    <div className="text-sm text-gray-600">Match</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <div className="text-sm text-gray-600">Category</div>
                    <div className="font-medium">{rec.category}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Risk Level</div>
                    <Badge className={getRiskColor(rec.riskLevel)}>{rec.riskLevel}</Badge>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Expected Return</div>
                    <div className="font-medium">{rec.expectedReturn}</div>
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Min Investment</div>
                    <div className="font-medium">{rec.minInvestment}</div>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-sm text-gray-600 mb-2">Why this matches you:</div>
                  <ul className="list-disc list-inside space-y-1">
                    {rec.reasons.map((reason, index) => (
                      <li key={index} className="text-sm">{reason}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-gray-600" />
                    <span className="text-sm text-gray-600">Impact: {rec.impact}</span>
                  </div>
                  <Button asChild>
                    <Link to={`/investments/${rec.id}`}>Learn More</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Suggested Portfolio Allocation</CardTitle>
              <CardDescription>Recommended distribution based on your risk profile</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Conservative ({portfolioSuggestion.conservative}%)</span>
                  <span className="text-green-600">${(portfolioSuggestion.conservative * 10).toFixed(0)}</span>
                </div>
                <Progress value={portfolioSuggestion.conservative} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Moderate ({portfolioSuggestion.moderate}%)</span>
                  <span className="text-yellow-600">${(portfolioSuggestion.moderate * 10).toFixed(0)}</span>
                </div>
                <Progress value={portfolioSuggestion.moderate} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Aggressive ({portfolioSuggestion.aggressive}%)</span>
                  <span className="text-red-600">${(portfolioSuggestion.aggressive * 10).toFixed(0)}</span>
                </div>
                <Progress value={portfolioSuggestion.aggressive} className="h-2" />
              </div>
              <div className="pt-4 border-t">
                <div className="flex justify-between font-medium">
                  <span>Total Investment</span>
                  <span>$1,000</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Next Steps</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full" asChild>
                <Link to="/investments">Start Investing</Link>
              </Button>
              <Button variant="outline" className="w-full" asChild>
                <Link to="/investments?tab=education">Learn More</Link>
              </Button>
              <Button variant="outline" className="w-full" asChild>
                <Link to="/community">Join Community</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Impact Projection
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm">1 Year</span>
                  <span className="font-medium">$1,080</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">5 Years</span>
                  <span className="font-medium">$1,469</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">10 Years</span>
                  <span className="font-medium">$2,159</span>
                </div>
                <div className="pt-3 border-t text-center">
                  <div className="text-sm text-gray-600">Community wealth created</div>
                  <div className="text-lg font-bold text-green-600">$159,000</div>
                  <div className="text-xs text-gray-500">by 2040 goal</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default InvestmentRecommendations;
