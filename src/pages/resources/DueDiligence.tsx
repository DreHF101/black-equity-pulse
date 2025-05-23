import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckSquare, AlertTriangle, TrendingUp, Users } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const DueDiligence = () => {
  const navigate = useNavigate();

  const handleBackClick = () => {
    navigate(-1);
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <div className="mb-8">
        <Button variant="outline" onClick={handleBackClick} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        
        <h1 className="text-4xl font-bold mb-4">Due Diligence Checklist</h1>
        <p className="text-xl text-gray-600 max-w-4xl">
          Learn how to properly evaluate investment opportunities and reduce risk through comprehensive due diligence.
        </p>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="financials">Financials</TabsTrigger>
          <TabsTrigger value="team">Team & Market</TabsTrigger>
          <TabsTrigger value="checklist">Checklist</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckSquare className="h-6 w-6" />
                What is Due Diligence?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                Due diligence is the process of thoroughly researching and evaluating an investment opportunity 
                before committing your money. It's your responsibility as an investor to understand the risks 
                and potential returns of any investment.
              </p>
              
              <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <h5 className="font-semibold text-yellow-800 mb-1">Important Reminder</h5>
                    <p className="text-sm text-yellow-700">
                      All investments carry risk. Only invest money you can afford to lose, and never invest 
                      more than 10% of your net worth in startup investments.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financials" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-6 w-6" />
                Financial Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border-l-4 border-green-500 pl-4">
                  <h5 className="font-semibold mb-2">Revenue & Growth</h5>
                  <ul className="text-sm space-y-1">
                    <li>• Current revenue and growth rate</li>
                    <li>• Revenue model and customer acquisition</li>
                    <li>• Market size and opportunity</li>
                    <li>• Competition analysis</li>
                  </ul>
                </div>
                
                <div className="border-l-4 border-blue-500 pl-4">
                  <h5 className="font-semibold mb-2">Financial Health</h5>
                  <ul className="text-sm space-y-1">
                    <li>• Cash flow and burn rate</li>
                    <li>• Runway and funding needs</li>
                    <li>• Debt and liabilities</li>
                    <li>• Financial projections</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="team" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-6 w-6" />
                Team & Market Evaluation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="border-l-4 border-purple-500 pl-4">
                  <h5 className="font-semibold mb-2">Leadership Team</h5>
                  <ul className="text-sm space-y-1">
                    <li>• Track record and experience</li>
                    <li>• Relevant industry expertise</li>
                    <li>• Previous startup success</li>
                    <li>• Team completeness and skills</li>
                  </ul>
                </div>
                
                <div className="border-l-4 border-orange-500 pl-4">
                  <h5 className="font-semibold mb-2">Market Opportunity</h5>
                  <ul className="text-sm space-y-1">
                    <li>• Total addressable market size</li>
                    <li>• Market trends and timing</li>
                    <li>• Competitive landscape</li>
                    <li>• Barriers to entry</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="checklist" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Complete Due Diligence Checklist</CardTitle>
              <CardDescription>Use this checklist to evaluate any investment opportunity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h5 className="font-semibold mb-3">Business Fundamentals</h5>
                  <div className="space-y-2">
                    {[
                      "Business model is clear and understandable",
                      "Revenue streams are diversified",
                      "Customer acquisition strategy is defined",
                      "Unit economics are positive or trending positive"
                    ].map((item, index) => (
                      <label key={index} className="flex items-center space-x-2">
                        <input type="checkbox" className="rounded" />
                        <span className="text-sm">{item}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="font-semibold mb-3">Financial Review</h5>
                  <div className="space-y-2">
                    {[
                      "Financial statements are available and reviewed",
                      "Cash flow projections are realistic",
                      "Funding amount and use of funds are clear",
                      "Previous funding rounds and valuations reviewed"
                    ].map((item, index) => (
                      <label key={index} className="flex items-center space-x-2">
                        <input type="checkbox" className="rounded" />
                        <span className="text-sm">{item}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h5 className="font-semibold mb-3">Team & Leadership</h5>
                  <div className="space-y-2">
                    {[
                      "Founders have relevant experience",
                      "Team has necessary skills for execution",
                      "Advisory board includes industry experts",
                      "Company culture aligns with your values"
                    ].map((item, index) => (
                      <label key={index} className="flex items-center space-x-2">
                        <input type="checkbox" className="rounded" />
                        <span className="text-sm">{item}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-center">
            <Button size="lg" asChild>
              <Link to="/start-investment-journey">
                Start Your Investment Journey
              </Link>
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default DueDiligence;
