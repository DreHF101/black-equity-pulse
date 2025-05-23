
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowLeft, Play, Clock, Users, Download, BookOpen, TrendingUp } from "lucide-react";

const DiversificationStrategies = () => {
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
          <div className="bg-blue-100 p-3 rounded-lg">
            <TrendingUp className="h-8 w-8 text-blue-600" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">Diversification Strategies for Angel Investors</h1>
            <div className="flex items-center gap-4 mt-2 text-gray-600">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>Recorded: March 8, 2025</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>892 views</span>
              </div>
              <Badge className="bg-blue-100 text-blue-800">Expert Level</Badge>
            </div>
          </div>
        </div>
        
        <p className="text-xl text-gray-600 max-w-4xl">
          Expert advice on building a diverse portfolio of startup investments to maximize returns while managing risk. 
          Learn proven strategies used by successful angel investors in the Black startup ecosystem.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Video Player Placeholder */}
          <Card>
            <CardContent className="p-0">
              <div className="aspect-video bg-gray-100 flex items-center justify-center rounded-lg">
                <div className="text-center">
                  <Play className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                  <p className="text-gray-600">Webinar Recording</p>
                  <p className="text-sm text-gray-500">Duration: 38 minutes</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Portfolio Strategy */}
          <Card>
            <CardHeader>
              <CardTitle>Diversification Framework</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-3">By Stage</h4>
                  <ul className="text-sm space-y-2">
                    <li>• Pre-seed: 20-30%</li>
                    <li>• Seed: 40-50%</li>
                    <li>• Series A: 20-30%</li>
                    <li>• Later Stage: 10-15%</li>
                  </ul>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-3">By Sector</h4>
                  <ul className="text-sm space-y-2">
                    <li>• FinTech: 25%</li>
                    <li>• HealthTech: 20%</li>
                    <li>• EdTech: 15%</li>
                    <li>• E-commerce: 15%</li>
                    <li>• Other: 25%</li>
                  </ul>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-3">By Geography</h4>
                  <ul className="text-sm space-y-2">
                    <li>• Local/Regional: 40%</li>
                    <li>• National: 45%</li>
                    <li>• International: 15%</li>
                  </ul>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-3">By Check Size</h4>
                  <ul className="text-sm space-y-2">
                    <li>• $1K-$5K: 50%</li>
                    <li>• $5K-$15K: 35%</li>
                    <li>• $15K+: 15%</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Strategies */}
          <Card>
            <CardHeader>
              <CardTitle>Core Diversification Principles</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-semibold mb-2">The 20-25 Rule</h4>
                  <p className="text-sm text-gray-600">
                    Invest in 20-25 different startups to achieve proper diversification. This helps ensure that 
                    a few successful investments can offset the inevitable failures.
                  </p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h4 className="font-semibold mb-2">Sector Concentration Limits</h4>
                  <p className="text-sm text-gray-600">
                    Never put more than 30% of your portfolio in a single sector. While you may have expertise 
                    in certain areas, market cycles affect entire industries.
                  </p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <h4 className="font-semibold mb-2">Follow-On Strategy</h4>
                  <p className="text-sm text-gray-600">
                    Reserve 30-40% of your investment capital for follow-on investments in your best-performing companies. 
                    This allows you to double down on winners.
                  </p>
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <h4 className="font-semibold mb-2">Time Diversification</h4>
                  <p className="text-sm text-gray-600">
                    Spread your investments over 2-3 years rather than investing everything at once. 
                    Market conditions and valuations change over time.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Common Mistakes */}
          <Card>
            <CardHeader>
              <CardTitle>Common Diversification Mistakes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 bg-red-50 p-4 rounded-lg">
                <h4 className="font-semibold text-red-800">What to Avoid:</h4>
                <ul className="text-sm space-y-2 text-red-700">
                  <li>• Investing too much in companies where you know the founder personally</li>
                  <li>• Over-concentrating in your local market or industry</li>
                  <li>• Making investment decisions based on recent news or trends</li>
                  <li>• Failing to reserve capital for follow-on investments</li>
                  <li>• Not tracking portfolio performance and allocation over time</li>
                </ul>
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
                <div className="w-20 h-20 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <TrendingUp className="h-10 w-10 text-blue-600" />
                </div>
                <h4 className="font-semibold">Marcus Williams, CFA</h4>
                <p className="text-sm text-gray-600">Angel Investor & Portfolio Manager</p>
              </div>
              <p className="text-sm text-gray-600">
                Marcus has invested in over 150 startups and achieved a 3.2x average return through 
                disciplined diversification strategies over the past 8 years.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Portfolio Tools</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4 mr-2" />
                Portfolio Tracker
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4 mr-2" />
                Allocation Calculator
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/investments/resources/due-diligence">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Investment Checklist
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Next Steps</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm">
                <h5 className="font-medium mb-2">Ready to start diversifying?</h5>
                <p className="text-gray-600 mb-4">
                  Explore our vetted startup opportunities and begin building your diversified portfolio.
                </p>
                <Button className="w-full" asChild>
                  <Link to="/equity-crowdfunding">Browse Startups</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default DiversificationStrategies;
