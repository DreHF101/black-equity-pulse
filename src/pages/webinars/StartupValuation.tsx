
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowLeft, Play, Clock, Users, Download, BookOpen, Calculator } from "lucide-react";

const StartupValuation = () => {
  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <div className="mb-8">
        <Button variant="outline" asChild className="mb-4">
          <Link to="/equity-crowdfunding">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Investor Resources
          </Link>
        </Button>
        
        <div className="flex items-center gap-4 mb-4">
          <div className="bg-green-100 p-3 rounded-lg">
            <Calculator className="h-8 w-8 text-green-600" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">Understanding Startup Valuation</h1>
            <div className="flex items-center gap-4 mt-2 text-gray-600">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>Recorded: April 23, 2025</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>1,156 views</span>
              </div>
              <Badge className="bg-orange-100 text-orange-800">Intermediate</Badge>
            </div>
          </div>
        </div>
        
        <p className="text-xl text-gray-600 max-w-4xl">
          Discover how to evaluate startup valuations and determine if an investment opportunity is fairly priced. 
          Learn the key metrics and methodologies used by professional investors.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Video Player Placeholder */}
          <Card>
            <CardContent className="p-0">
              <div className="aspect-video bg-gray-100 flex items-center justify-center rounded-lg">
                <div className="text-center">
                  <Play className="h-16 w-16 text-green-600 mx-auto mb-4" />
                  <p className="text-gray-600">Webinar Recording</p>
                  <p className="text-sm text-gray-500">Duration: 42 minutes</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Valuation Methods */}
          <Card>
            <CardHeader>
              <CardTitle>Valuation Methodologies</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-3">Market Multiples</h4>
                  <ul className="text-sm space-y-2">
                    <li>• Revenue multiples (2-15x)</li>
                    <li>• User/customer multiples</li>
                    <li>• Comparable company analysis</li>
                    <li>• Industry benchmarks</li>
                  </ul>
                </div>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-3">DCF Analysis</h4>
                  <ul className="text-sm space-y-2">
                    <li>• Future cash flow projections</li>
                    <li>• Discount rate assumptions</li>
                    <li>• Terminal value calculations</li>
                    <li>• Sensitivity analysis</li>
                  </ul>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-3">Risk Assessment</h4>
                  <ul className="text-sm space-y-2">
                    <li>• Market size and growth</li>
                    <li>• Competitive landscape</li>
                    <li>• Team execution capability</li>
                    <li>• Technology/IP moats</li>
                  </ul>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-3">Stage-Based Metrics</h4>
                  <ul className="text-sm space-y-2">
                    <li>• Pre-seed: Idea + team</li>
                    <li>• Seed: Product-market fit</li>
                    <li>• Series A: Growth metrics</li>
                    <li>• Later: Profitability path</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Valuation Red Flags */}
          <Card>
            <CardHeader>
              <CardTitle>Valuation Red Flags</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-red-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-red-800 mb-3">Warning Signs:</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <h5 className="font-medium mb-2">Overvaluation Indicators:</h5>
                      <ul className="space-y-1 text-red-700">
                        <li>• Valuation &gt;20x current revenue</li>
                        <li>• No clear path to profitability</li>
                        <li>• Declining growth metrics</li>
                        <li>• Unrealistic market size claims</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium mb-2">Process Red Flags:</h5>
                      <ul className="space-y-1 text-red-700">
                        <li>• Unwillingness to share metrics</li>
                        <li>• Pressure to invest quickly</li>
                        <li>• No comparable company data</li>
                        <li>• Valuation based on "vision" only</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Case Study */}
          <Card>
            <CardHeader>
              <CardTitle>Case Study: TechForward Solutions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-3">Company Overview:</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p><strong>Industry:</strong> FinTech</p>
                      <p><strong>Stage:</strong> Series A</p>
                      <p><strong>Revenue (TTM):</strong> $2.5M</p>
                      <p><strong>Growth Rate:</strong> 150% YoY</p>
                    </div>
                    <div>
                      <p><strong>Customers:</strong> 50,000</p>
                      <p><strong>Team Size:</strong> 25</p>
                      <p><strong>Funding Goal:</strong> $10M</p>
                      <p><strong>Proposed Valuation:</strong> $40M</p>
                    </div>
                  </div>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Valuation Analysis:</h4>
                  <p className="text-sm">
                    At 16x revenue multiple, the valuation appears high but justified by strong growth metrics 
                    and large addressable market. Comparable FinTech companies trade at 10-20x revenue.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>About the Speaker</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center mb-4">
                <div className="w-20 h-20 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Calculator className="h-10 w-10 text-green-600" />
                </div>
                <h4 className="font-semibold">Sarah Chen, MBA</h4>
                <p className="text-sm text-gray-600">Venture Capital Analyst</p>
              </div>
              <p className="text-sm text-gray-600">
                Sarah has evaluated over 500 startup investment opportunities and led valuations 
                for $200M+ in venture investments at leading VC firms.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Valuation Tools</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4 mr-2" />
                Valuation Calculator
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4 mr-2" />
                Comparables Database
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4 mr-2" />
                Due Diligence Template
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Learn More</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/investments/resources/crowdfunding-101">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Investment Basics
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/investments/resources/due-diligence">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Due Diligence Guide
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StartupValuation;
