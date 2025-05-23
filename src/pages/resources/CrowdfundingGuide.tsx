import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Users, DollarSign, TrendingUp, Shield } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const CrowdfundingGuide = () => {
  const navigate = useNavigate();

  const handleBackClick = () => {
    // Go back to the previous page in history
    navigate(-1);
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <div className="mb-8">
        <Button variant="outline" onClick={handleBackClick} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        
        <h1 className="text-4xl font-bold mb-4">Equity Crowdfunding 101</h1>
        <p className="text-xl text-gray-600 max-w-4xl">
          Learn the basics of equity crowdfunding, how it works, and why it's an important tool for closing the racial wealth gap.
        </p>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="how-it-works">How It Works</TabsTrigger>
          <TabsTrigger value="benefits">Benefits</TabsTrigger>
          <TabsTrigger value="getting-started">Get Started</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-6 w-6" />
                What is Equity Crowdfunding?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                Equity crowdfunding allows many investors to pool their money to invest in private companies 
                in exchange for equity (ownership shares). Unlike traditional crowdfunding where backers 
                receive products or perks, equity crowdfunding gives investors actual ownership stakes in the business.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2 text-blue-800">Traditional Investing</h4>
                  <ul className="text-sm space-y-1">
                    <li>• High minimum investments ($25K+)</li>
                    <li>• Limited to wealthy investors</li>
                    <li>• Complex qualification requirements</li>
                    <li>• Exclusive networks</li>
                  </ul>
                </div>
                
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2 text-green-800">Equity Crowdfunding</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Low minimum investments ($25+)</li>
                    <li>• Open to all investors</li>
                    <li>• Simple online process</li>
                    <li>• Democratic access</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Why Equity Crowdfunding Matters for Black Communities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h5 className="font-semibold mb-3 text-purple-800">Breaking Down Barriers</h5>
                    <ul className="text-sm space-y-2">
                      <li>• Democratizes access to startup investing</li>
                      <li>• Reduces reliance on traditional gatekeepers</li>
                      <li>• Enables community-driven investment</li>
                      <li>• Creates wealth-building opportunities</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold mb-3 text-pink-800">Community Impact</h5>
                    <ul className="text-sm space-y-2">
                      <li>• Supports Black-owned businesses</li>
                      <li>• Keeps wealth within the community</li>
                      <li>• Creates local job opportunities</li>
                      <li>• Builds generational wealth</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="how-it-works" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto bg-blue-100 p-3 rounded-full w-fit">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-lg">1. Company Applies</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">
                  Startups submit applications with business plans, financials, and growth projections
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto bg-green-100 p-3 rounded-full w-fit">
                  <Shield className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-lg">2. Due Diligence</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">
                  Platform reviews applications, verifies information, and conducts background checks
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto bg-purple-100 p-3 rounded-full w-fit">
                  <DollarSign className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-lg">3. Campaign Launch</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">
                  Approved companies launch fundraising campaigns with investment terms and goals
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <div className="mx-auto bg-orange-100 p-3 rounded-full w-fit">
                  <TrendingUp className="h-8 w-8 text-orange-600" />
                </div>
                <CardTitle className="text-lg">4. Invest & Grow</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">
                  Investors contribute funds and receive equity shares, becoming company shareholders
                </p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Investment Process Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h5 className="font-semibold mb-2">Account Creation & Verification</h5>
                  <p className="text-sm text-gray-600 mb-2">
                    Create an investor account and complete identity verification (required by SEC regulations)
                  </p>
                  <ul className="text-sm space-y-1">
                    <li>• Provide government-issued ID</li>
                    <li>• Verify income and net worth</li>
                    <li>• Acknowledge investment risks</li>
                  </ul>
                </div>

                <div className="border-l-4 border-green-500 pl-4">
                  <h5 className="font-semibold mb-2">Browse & Research</h5>
                  <p className="text-sm text-gray-600 mb-2">
                    Explore available investment opportunities and conduct due diligence
                  </p>
                  <ul className="text-sm space-y-1">
                    <li>• Review business plans and financials</li>
                    <li>• Watch pitch videos</li>
                    <li>• Read investor updates</li>
                    <li>• Ask questions to founders</li>
                  </ul>
                </div>

                <div className="border-l-4 border-purple-500 pl-4">
                  <h5 className="font-semibold mb-2">Make Investment</h5>
                  <p className="text-sm text-gray-600 mb-2">
                    Choose investment amount and complete the transaction
                  </p>
                  <ul className="text-sm space-y-1">
                    <li>• Select investment amount</li>
                    <li>• Review and sign legal documents</li>
                    <li>• Fund your investment</li>
                    <li>• Receive confirmation and share certificates</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="benefits" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-green-800">For Investors</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-green-600 mt-2"></div>
                  <div>
                    <h5 className="font-semibold">Portfolio Diversification</h5>
                    <p className="text-sm text-gray-600">Add early-stage investments to your portfolio</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-green-600 mt-2"></div>
                  <div>
                    <h5 className="font-semibold">High Return Potential</h5>
                    <p className="text-sm text-gray-600">Potential for significant returns if companies succeed</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-green-600 mt-2"></div>
                  <div>
                    <h5 className="font-semibold">Community Impact</h5>
                    <p className="text-sm text-gray-600">Support Black-owned businesses and job creation</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-green-600 mt-2"></div>
                  <div>
                    <h5 className="font-semibold">Low Barriers to Entry</h5>
                    <p className="text-sm text-gray-600">Start investing with as little as $25</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-blue-800">For Entrepreneurs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-blue-600 mt-2"></div>
                  <div>
                    <h5 className="font-semibold">Access to Capital</h5>
                    <p className="text-sm text-gray-600">Raise funds without traditional gatekeepers</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-blue-600 mt-2"></div>
                  <div>
                    <h5 className="font-semibold">Community Building</h5>
                    <p className="text-sm text-gray-600">Build a community of invested customers and advocates</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-blue-600 mt-2"></div>
                  <div>
                    <h5 className="font-semibold">Marketing & Validation</h5>
                    <p className="text-sm text-gray-600">Validate your business model and gain exposure</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-2 w-2 rounded-full bg-blue-600 mt-2"></div>
                  <div>
                    <h5 className="font-semibold">Retain Control</h5>
                    <p className="text-sm text-gray-600">Maintain majority ownership and operational control</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gradient-to-r from-green-50 to-emerald-50">
            <CardHeader>
              <CardTitle className="text-green-800">Community Wealth Building</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-green-700">
                When Black investors support Black-owned businesses through equity crowdfunding, 
                it creates a powerful cycle of wealth building:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-white rounded-lg">
                  <div className="text-2xl font-bold text-green-800 mb-2">$1</div>
                  <p className="text-sm">Invested in Black business</p>
                </div>
                <div className="text-center p-4 bg-white rounded-lg">
                  <div className="text-2xl font-bold text-green-800 mb-2">$7</div>
                  <p className="text-sm">Circulates within community</p>
                </div>
                <div className="text-center p-4 bg-white rounded-lg">
                  <div className="text-2xl font-bold text-green-800 mb-2">∞</div>
                  <p className="text-sm">Generational impact</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="getting-started" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Ready to Start Investing?</CardTitle>
              <CardDescription>Follow these steps to begin your equity crowdfunding journey</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-blue-100 text-blue-800 font-bold rounded-full w-8 h-8 flex items-center justify-center text-sm">1</div>
                  <div>
                    <h5 className="font-semibold mb-1">Educate Yourself</h5>
                    <p className="text-sm text-gray-600 mb-2">
                      Learn about startup investing risks and potential returns
                    </p>
                    <Button variant="outline" size="sm" asChild>
                      <Link to="/investments/resources/due-diligence">Due Diligence Guide</Link>
                    </Button>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-green-100 text-green-800 font-bold rounded-full w-8 h-8 flex items-center justify-center text-sm">2</div>
                  <div>
                    <h5 className="font-semibold mb-1">Set Your Budget</h5>
                    <p className="text-sm text-gray-600 mb-2">
                      Only invest what you can afford to lose (typically 5-10% of investment portfolio)
                    </p>
                    <div className="bg-yellow-50 p-3 rounded-lg text-sm">
                      <strong>Rule of thumb:</strong> Don't invest more than 10% of your net worth in startup investments
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-purple-100 text-purple-800 font-bold rounded-full w-8 h-8 flex items-center justify-center text-sm">3</div>
                  <div>
                    <h5 className="font-semibold mb-1">Create Your Account</h5>
                    <p className="text-sm text-gray-600 mb-2">
                      Sign up on our platform and complete investor verification
                    </p>
                    <Button size="sm" asChild>
                      <Link to="/equity-crowdfunding">Browse Opportunities</Link>
                    </Button>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-orange-100 text-orange-800 font-bold rounded-full w-8 h-8 flex items-center justify-center text-sm">4</div>
                  <div>
                    <h5 className="font-semibold mb-1">Start Small & Diversify</h5>
                    <p className="text-sm text-gray-600">
                      Make your first investment and gradually build a diversified portfolio across multiple companies
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Investment Limits & Regulations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-blue-50 p-4 rounded-lg">
                <h5 className="font-semibold mb-2">SEC Investment Limits (per 12-month period)</h5>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Income & Net Worth &lt; $124,000:</span>
                    <span className="font-semibold">Greater of $2,500 or 5% of income/net worth</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Income or Net Worth ≥ $124,000:</span>
                    <span className="font-semibold">10% of income or net worth (max $124,000)</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-center">
            <Button size="lg" asChild>
              <Link to="/start-investment-journey">
                <TrendingUp className="h-5 w-5 mr-2" />
                Start Your Investment Journey
              </Link>
            </Button>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default CrowdfundingGuide;
