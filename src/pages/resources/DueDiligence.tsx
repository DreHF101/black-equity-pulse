
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle, AlertCircle, FileText, Users, DollarSign } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const DueDiligence = () => {
  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <div className="mb-8">
        <Button variant="outline" asChild className="mb-4">
          <Link to="/equity-crowdfunding">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Equity Crowdfunding
          </Link>
        </Button>
        
        <h1 className="text-4xl font-bold mb-4">Due Diligence Checklist</h1>
        <p className="text-xl text-gray-600 max-w-4xl">
          A comprehensive checklist to help you evaluate startup investments and make informed decisions when investing in Black-owned businesses.
        </p>
      </div>

      <Tabs defaultValue="business" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="business">Business</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
          <TabsTrigger value="market">Market</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
          <TabsTrigger value="risks">Risks</TabsTrigger>
        </TabsList>

        <TabsContent value="business" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-6 w-6" />
                Business Model Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h5 className="font-semibold mb-3 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Core Business Questions
                  </h5>
                  <div className="space-y-3 pl-6">
                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="rounded mt-1" />
                      <div>
                        <span className="font-medium">Clear Value Proposition</span>
                        <p className="text-sm text-gray-600">Does the company solve a real problem for customers?</p>
                      </div>
                    </label>
                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="rounded mt-1" />
                      <div>
                        <span className="font-medium">Revenue Model</span>
                        <p className="text-sm text-gray-600">How does the company make money? Is it sustainable?</p>
                      </div>
                    </label>
                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="rounded mt-1" />
                      <div>
                        <span className="font-medium">Competitive Advantage</span>
                        <p className="text-sm text-gray-600">What makes this company unique or defensible?</p>
                      </div>
                    </label>
                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="rounded mt-1" />
                      <div>
                        <span className="font-medium">Scalability</span>
                        <p className="text-sm text-gray-600">Can the business grow without proportional cost increases?</p>
                      </div>
                    </label>
                  </div>
                </div>

                <div>
                  <h5 className="font-semibold mb-3">Product/Service Evaluation</h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h6 className="font-medium mb-2">Questions to Ask</h6>
                      <ul className="text-sm space-y-1">
                        <li>• Is the product/service functional?</li>
                        <li>• Do customers actually use/buy it?</li>
                        <li>• Are there repeat customers?</li>
                        <li>• What's the customer feedback?</li>
                      </ul>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h6 className="font-medium mb-2">Red Flags</h6>
                      <ul className="text-sm space-y-1">
                        <li>• No working product</li>
                        <li>• No paying customers</li>
                        <li>• Negative customer reviews</li>
                        <li>• High customer churn</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Community Impact Assessment</CardTitle>
              <CardDescription>Evaluate how the business serves and empowers the Black community</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <label className="flex items-start space-x-3">
                  <input type="checkbox" className="rounded mt-1" />
                  <div>
                    <span className="font-medium">Community Service</span>
                    <p className="text-sm text-gray-600">Does the business directly serve Black communities or address specific needs?</p>
                  </div>
                </label>
                <label className="flex items-start space-x-3">
                  <input type="checkbox" className="rounded mt-1" />
                  <div>
                    <span className="font-medium">Local Employment</span>
                    <p className="text-sm text-gray-600">Does the company create jobs and opportunities for Black workers?</p>
                  </div>
                </label>
                <label className="flex items-start space-x-3">
                  <input type="checkbox" className="rounded mt-1" />
                  <div>
                    <span className="font-medium">Supply Chain Impact</span>
                    <p className="text-sm text-gray-600">Does the business work with Black suppliers and vendors?</p>
                  </div>
                </label>
                <label className="flex items-start space-x-3">
                  <input type="checkbox" className="rounded mt-1" />
                  <div>
                    <span className="font-medium">Wealth Building</span>
                    <p className="text-sm text-gray-600">How does the business contribute to community wealth building?</p>
                  </div>
                </label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financial" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-6 w-6" />
                Financial Health Check
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h5 className="font-semibold mb-3">Revenue & Growth</h5>
                  <div className="space-y-3 pl-4">
                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="rounded mt-1" />
                      <div>
                        <span className="font-medium">Revenue History</span>
                        <p className="text-sm text-gray-600">Review 2-3 years of revenue data (if available)</p>
                      </div>
                    </label>
                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="rounded mt-1" />
                      <div>
                        <span className="font-medium">Growth Rate</span>
                        <p className="text-sm text-gray-600">Is revenue growing month-over-month and year-over-year?</p>
                      </div>
                    </label>
                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="rounded mt-1" />
                      <div>
                        <span className="font-medium">Revenue Quality</span>
                        <p className="text-sm text-gray-600">Is revenue recurring, predictable, and from diverse sources?</p>
                      </div>
                    </label>
                  </div>
                </div>

                <div>
                  <h5 className="font-semibold mb-3">Financial Statements</h5>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h6 className="font-medium mb-2">Income Statement</h6>
                      <ul className="text-sm space-y-1">
                        <li>• Revenue trends</li>
                        <li>• Gross margins</li>
                        <li>• Operating expenses</li>
                        <li>• Net income/loss</li>
                      </ul>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h6 className="font-medium mb-2">Balance Sheet</h6>
                      <ul className="text-sm space-y-1">
                        <li>• Cash position</li>
                        <li>• Assets vs. liabilities</li>
                        <li>• Debt levels</li>
                        <li>• Equity structure</li>
                      </ul>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h6 className="font-medium mb-2">Cash Flow</h6>
                      <ul className="text-sm space-y-1">
                        <li>• Operating cash flow</li>
                        <li>• Burn rate</li>
                        <li>• Runway (months left)</li>
                        <li>• Working capital needs</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                    <div>
                      <h6 className="font-medium text-yellow-800">Early-Stage Considerations</h6>
                      <p className="text-sm text-yellow-700 mt-1">
                        Many startups may not have extensive financial history. Focus on current metrics, 
                        growth trends, and realistic projections rather than absolute numbers.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Use of Funds</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <label className="flex items-start space-x-3">
                  <input type="checkbox" className="rounded mt-1" />
                  <div>
                    <span className="font-medium">Clear Fund Allocation</span>
                    <p className="text-sm text-gray-600">Is there a detailed breakdown of how funds will be used?</p>
                  </div>
                </label>
                <label className="flex items-start space-x-3">
                  <input type="checkbox" className="rounded mt-1" />
                  <div>
                    <span className="font-medium">Growth-Focused</span>
                    <p className="text-sm text-gray-600">Are funds primarily for growth rather than covering existing debt?</p>
                  </div>
                </label>
                <label className="flex items-start space-x-3">
                  <input type="checkbox" className="rounded mt-1" />
                  <div>
                    <span className="font-medium">Realistic Timeline</span>
                    <p className="text-sm text-gray-600">Do the projected milestones and timeline seem achievable?</p>
                  </div>
                </label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="market" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Market Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h5 className="font-semibold mb-3">Market Size & Opportunity</h5>
                  <div className="space-y-3 pl-4">
                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="rounded mt-1" />
                      <div>
                        <span className="font-medium">Total Addressable Market (TAM)</span>
                        <p className="text-sm text-gray-600">Is the overall market large enough to support significant growth?</p>
                      </div>
                    </label>
                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="rounded mt-1" />
                      <div>
                        <span className="font-medium">Market Growth</span>
                        <p className="text-sm text-gray-600">Is the market growing, stable, or declining?</p>
                      </div>
                    </label>
                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="rounded mt-1" />
                      <div>
                        <span className="font-medium">Market Timing</span>
                        <p className="text-sm text-gray-600">Is this the right time for this solution in the market?</p>
                      </div>
                    </label>
                  </div>
                </div>

                <div>
                  <h5 className="font-semibold mb-3">Competition & Positioning</h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <label className="flex items-start space-x-3">
                        <input type="checkbox" className="rounded mt-1" />
                        <div>
                          <span className="font-medium">Competitive Landscape</span>
                          <p className="text-sm text-gray-600">Who are the main competitors?</p>
                        </div>
                      </label>
                      <label className="flex items-start space-x-3">
                        <input type="checkbox" className="rounded mt-1" />
                        <div>
                          <span className="font-medium">Differentiation</span>
                          <p className="text-sm text-gray-600">What makes this company different?</p>
                        </div>
                      </label>
                    </div>
                    <div className="space-y-3">
                      <label className="flex items-start space-x-3">
                        <input type="checkbox" className="rounded mt-1" />
                        <div>
                          <span className="font-medium">Barriers to Entry</span>
                          <p className="text-sm text-gray-600">How easy is it for others to copy this business?</p>
                        </div>
                      </label>
                      <label className="flex items-start space-x-3">
                        <input type="checkbox" className="rounded mt-1" />
                        <div>
                          <span className="font-medium">Market Share Potential</span>
                          <p className="text-sm text-gray-600">Can the company capture meaningful market share?</p>
                        </div>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Customer Analysis</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <label className="flex items-start space-x-3">
                  <input type="checkbox" className="rounded mt-1" />
                  <div>
                    <span className="font-medium">Target Customer Definition</span>
                    <p className="text-sm text-gray-600">Is the target customer clearly defined and reachable?</p>
                  </div>
                </label>
                <label className="flex items-start space-x-3">
                  <input type="checkbox" className="rounded mt-1" />
                  <div>
                    <span className="font-medium">Customer Validation</span>
                    <p className="text-sm text-gray-600">Are there existing customers who validate the need?</p>
                  </div>
                </label>
                <label className="flex items-start space-x-3">
                  <input type="checkbox" className="rounded mt-1" />
                  <div>
                    <span className="font-medium">Customer Acquisition</span>
                    <p className="text-sm text-gray-600">How does the company plan to acquire customers?</p>
                  </div>
                </label>
                <label className="flex items-start space-x-3">
                  <input type="checkbox" className="rounded mt-1" />
                  <div>
                    <span className="font-medium">Customer Retention</span>
                    <p className="text-sm text-gray-600">Do customers stick around and buy again?</p>
                  </div>
                </label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="team" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-6 w-6" />
                Management Team Evaluation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h5 className="font-semibold mb-3">Founder & Leadership Assessment</h5>
                  <div className="space-y-3 pl-4">
                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="rounded mt-1" />
                      <div>
                        <span className="font-medium">Relevant Experience</span>
                        <p className="text-sm text-gray-600">Does the team have experience in this industry or market?</p>
                      </div>
                    </label>
                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="rounded mt-1" />
                      <div>
                        <span className="font-medium">Track Record</span>
                        <p className="text-sm text-gray-600">Have founders successfully built businesses before?</p>
                      </div>
                    </label>
                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="rounded mt-1" />
                      <div>
                        <span className="font-medium">Commitment Level</span>
                        <p className="text-sm text-gray-600">Are founders working full-time on this business?</p>
                      </div>
                    </label>
                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="rounded mt-1" />
                      <div>
                        <span className="font-medium">Vision & Communication</span>
                        <p className="text-sm text-gray-600">Can they clearly articulate their vision and strategy?</p>
                      </div>
                    </label>
                  </div>
                </div>

                <div>
                  <h5 className="font-semibold mb-3">Team Composition</h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h6 className="font-medium mb-2">Key Strengths to Look For</h6>
                      <ul className="text-sm space-y-1">
                        <li>• Complementary skills</li>
                        <li>• Domain expertise</li>
                        <li>• Strong work ethic</li>
                        <li>• Coachability</li>
                        <li>• Network connections</li>
                      </ul>
                    </div>
                    <div className="bg-red-50 p-4 rounded-lg">
                      <h6 className="font-medium mb-2">Red Flags</h6>
                      <ul className="text-sm space-y-1">
                        <li>• Lack of commitment</li>
                        <li>• Poor communication</li>
                        <li>• No relevant experience</li>
                        <li>• Team conflicts</li>
                        <li>• Unrealistic expectations</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Advisors & Board</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <label className="flex items-start space-x-3">
                  <input type="checkbox" className="rounded mt-1" />
                  <div>
                    <span className="font-medium">Quality Advisors</span>
                    <p className="text-sm text-gray-600">Does the company have experienced advisors in relevant fields?</p>
                  </div>
                </label>
                <label className="flex items-start space-x-3">
                  <input type="checkbox" className="rounded mt-1" />
                  <div>
                    <span className="font-medium">Active Involvement</span>
                    <p className="text-sm text-gray-600">Are advisors actively involved, not just names on paper?</p>
                  </div>
                </label>
                <label className="flex items-start space-x-3">
                  <input type="checkbox" className="rounded mt-1" />
                  <div>
                    <span className="font-medium">Board Structure</span>
                    <p className="text-sm text-gray-600">Is there a balanced board with appropriate governance?</p>
                  </div>
                </label>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="risks" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-6 w-6" />
                Risk Assessment
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                  <h5 className="font-semibold text-red-800 mb-3">High-Risk Factors</h5>
                  <div className="space-y-2">
                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="rounded mt-1" />
                      <span className="text-sm">No revenue or customers</span>
                    </label>
                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="rounded mt-1" />
                      <span className="text-sm">Unproven business model</span>
                    </label>
                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="rounded mt-1" />
                      <span className="text-sm">High burn rate with limited runway</span>
                    </label>
                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="rounded mt-1" />
                      <span className="text-sm">Significant competition from large players</span>
                    </label>
                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="rounded mt-1" />
                      <span className="text-sm">Regulatory or legal challenges</span>
                    </label>
                  </div>
                </div>

                <div>
                  <h5 className="font-semibold mb-3">Risk Mitigation</h5>
                  <div className="space-y-3 pl-4">
                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="rounded mt-1" />
                      <div>
                        <span className="font-medium">Diversification Strategy</span>
                        <p className="text-sm text-gray-600">Are you spreading risk across multiple investments?</p>
                      </div>
                    </label>
                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="rounded mt-1" />
                      <div>
                        <span className="font-medium">Investment Size</span>
                        <p className="text-sm text-gray-600">Are you only investing what you can afford to lose?</p>
                      </div>
                    </label>
                    <label className="flex items-start space-x-3">
                      <input type="checkbox" className="rounded mt-1" />
                      <div>
                        <span className="font-medium">Timeline Expectations</span>
                        <p className="text-sm text-gray-600">Do you understand this is a long-term investment (5-10 years)?</p>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Investment Decision Framework</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-lg">
                <h5 className="font-semibold mb-4 text-green-800">Final Investment Criteria</h5>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-green-600 rounded-full flex-shrink-0"></div>
                    <span className="text-sm">Strong team with relevant experience</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-green-600 rounded-full flex-shrink-0"></div>
                    <span className="text-sm">Clear market opportunity and customer validation</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-green-600 rounded-full flex-shrink-0"></div>
                    <span className="text-sm">Sustainable and scalable business model</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-green-600 rounded-full flex-shrink-0"></div>
                    <span className="text-sm">Reasonable valuation and investment terms</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-4 h-4 bg-green-600 rounded-full flex-shrink-0"></div>
                    <span className="text-sm">Positive community impact and alignment with values</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="mt-8 flex justify-center gap-4">
        <Button variant="outline" asChild>
          <Link to="/investments/resources/term-sheets">
            <FileText className="h-4 w-4 mr-2" />
            Understanding Term Sheets
          </Link>
        </Button>
        <Button asChild>
          <Link to="/equity-crowdfunding">
            <CheckCircle className="h-4 w-4 mr-2" />
            Browse Investment Opportunities
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default DueDiligence;
