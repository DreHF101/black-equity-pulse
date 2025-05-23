
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { InvestmentOpportunity, investmentOpportunities } from "@/components/investments/InvestmentData";
import InvestmentDetailHeader from "@/components/investments/InvestmentDetailHeader";
import InvestmentOverview from "@/components/investments/InvestmentOverview";
import InvestmentSectors from "@/components/investments/InvestmentSectors";
import InvestmentDocuments from "@/components/investments/InvestmentDocuments";
import InvestmentSidebar from "@/components/investments/InvestmentSidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Users, Clock, ArrowLeft, ArrowRight } from "lucide-react";

const InvestmentDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [investment, setInvestment] = useState<InvestmentOpportunity | null>(null);

  useEffect(() => {
    if (id) {
      // Find the investment with the matching ID
      const foundInvestment = investmentOpportunities.find(
        (item) => item.id === parseInt(id)
      );
      setInvestment(foundInvestment || null);
    }
  }, [id]);

  if (!investment) {
    return (
      <div className="container mx-auto py-10 text-center">
        <h2 className="text-2xl font-bold">Investment opportunity not found</h2>
        <Button className="mt-4" asChild>
          <Link to="/investments">Back to Investments</Link>
        </Button>
      </div>
    );
  }

  // Calculate progress percentage
  const progressPercent = investment.fundingGoal && investment.fundingRaised 
    ? Math.min(100, Math.round((investment.fundingRaised / investment.fundingGoal) * 100))
    : null;

  return (
    <div className="container mx-auto py-8 px-4">
      <Link to="/investments/all" className="flex items-center text-gray-600 hover:text-black mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to All Investments
      </Link>

      <div className="flex flex-col space-y-2 mb-8">
        <h1 className="text-3xl md:text-4xl font-bold">{investment.title}</h1>
        <Badge className="w-fit">{investment.category}</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Investment Overview</CardTitle>
              <CardDescription>Key details about this investment opportunity</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 mb-6">
                {investment.fullDescription || investment.description}
              </p>
              
              {progressPercent !== null && (
                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Funding Progress</span>
                    <span className="font-medium">{progressPercent}%</span>
                  </div>
                  <Progress value={progressPercent} className="h-2 mb-2" />
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>${investment.fundingRaised?.toLocaleString()} raised</span>
                    <span>Goal: ${investment.fundingGoal?.toLocaleString()}</span>
                  </div>
                </div>
              )}
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div>
                  <h3 className="text-sm text-gray-500">Min Investment</h3>
                  <p className="font-medium">{investment.minInvestment}</p>
                </div>
                <div>
                  <h3 className="text-sm text-gray-500">Projected Return</h3>
                  <p className="font-medium">{investment.projectedReturn}</p>
                </div>
                <div>
                  <h3 className="text-sm text-gray-500">Risk Level</h3>
                  <p className="font-medium">{investment.riskLevel}</p>
                </div>
                <div>
                  <h3 className="text-sm text-gray-500">Timeline</h3>
                  <p className="font-medium">{investment.duration}</p>
                </div>
              </div>
              
              {(investment.investors || investment.daysLeft) && (
                <div className="flex flex-wrap justify-between items-center text-sm border-t pt-4">
                  {investment.investors && (
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4 text-gray-400" />
                      <span>{investment.investors} investors</span>
                    </div>
                  )}
                  {investment.daysLeft !== undefined && (
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span>
                        {investment.daysLeft > 0 
                          ? `${investment.daysLeft} days left` 
                          : 'Funding closed'}
                      </span>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
          
          {investment.sectors && investment.sectors.length > 0 && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Investment Areas</CardTitle>
                <CardDescription>Sectors this opportunity focuses on</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {investment.sectors.map((sector, index) => (
                    <div key={index} className="border-b pb-4 last:border-b-0 last:pb-0">
                      <h3 className="font-medium text-lg mb-1">{sector.name}</h3>
                      <p className="text-gray-600">{sector.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
          
          {investment.documents && investment.documents.length > 0 && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Investment Documents</CardTitle>
                <CardDescription>Essential documentation and resources</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {investment.documents.map((doc, index) => (
                    <div key={index} className="border-b pb-4 last:border-b-0 last:pb-0">
                      <h3 className="font-medium mb-1">{doc.title}</h3>
                      <p className="text-gray-600 mb-2">{doc.description}</p>
                      <Button variant="outline" size="sm" asChild>
                        <a href={doc.link} target="_blank" rel="noopener noreferrer">
                          Download Document
                        </a>
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
          
          {investment.impact && (
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>Community Impact</CardTitle>
                <CardDescription>How this investment makes a difference</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">{investment.impact}</p>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="lg:col-span-1 space-y-6">
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle>Investment Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-medium mb-2">Key Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Category:</span>
                    <span>{investment.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Minimum Investment:</span>
                    <span>{investment.minInvestment}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Projected Return:</span>
                    <span>{investment.projectedReturn}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Investment Type:</span>
                    <span>{investment.investmentType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Risk Level:</span>
                    <span>{investment.riskLevel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Team Size:</span>
                    <span>{investment.teamSize} people</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Duration:</span>
                    <span>{investment.duration}</span>
                  </div>
                </div>
              </div>
              
              {progressPercent !== null && (
                <div>
                  <h3 className="font-medium mb-2">Funding Status</h3>
                  <Progress value={progressPercent} className="h-2 mb-2" />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>${investment.fundingRaised?.toLocaleString()} raised</span>
                    <span>{progressPercent}%</span>
                  </div>
                  <p className="text-sm mt-2">
                    Goal: ${investment.fundingGoal?.toLocaleString()}
                  </p>
                </div>
              )}

              <div className="pt-4">
                <Button className="w-full mb-3 bg-green-600 hover:bg-green-700" asChild>
                  <Link to={`/invest-now?projectId=${investment.id}&projectName=${encodeURIComponent(investment.title)}`}>
                    Invest Now
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
                
                <div className="text-center text-sm text-gray-500">
                  <p>Minimum investment: {investment.minInvestment}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Interested in more?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 mb-4">
                Explore other investment opportunities or learn more about our investing approach.
              </p>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-between" asChild>
                  <Link to="/investments/all">
                    <span>All Opportunities</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-between" asChild>
                  <Link to="/start-investment-journey">
                    <span>Investment Guide</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default InvestmentDetails;
