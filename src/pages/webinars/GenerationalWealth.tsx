
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ArrowLeft, Play, Clock, Users, Download, BookOpen } from "lucide-react";

const GenerationalWealth = () => {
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
          <div className="bg-purple-100 p-3 rounded-lg">
            <Play className="h-8 w-8 text-purple-600" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">Building Generational Wealth Through Startup Investing</h1>
            <div className="flex items-center gap-4 mt-2 text-gray-600">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>Recorded: May 15, 2025</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>1,247 views</span>
              </div>
              <Badge className="bg-green-100 text-green-800">Featured</Badge>
            </div>
          </div>
        </div>
        
        <p className="text-xl text-gray-600 max-w-4xl">
          Learn how equity investments in startups can help build lasting wealth for your family and community 
          while supporting Black entrepreneurs and closing the racial wealth gap.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Video Player Placeholder */}
          <Card>
            <CardContent className="p-0">
              <div className="aspect-video bg-gray-100 flex items-center justify-center rounded-lg">
                <div className="text-center">
                  <Play className="h-16 w-16 text-purple-600 mx-auto mb-4" />
                  <p className="text-gray-600">Webinar Recording</p>
                  <p className="text-sm text-gray-500">Duration: 45 minutes</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Takeaways */}
          <Card>
            <CardHeader>
              <CardTitle>Key Takeaways</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold">Why Traditional Wealth Building Isn't Enough</h4>
                    <p className="text-sm text-gray-600">Understanding the limitations of traditional savings and the power of equity investments</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold">The Startup Investment Advantage</h4>
                    <p className="text-sm text-gray-600">How early-stage investments can generate exponential returns over time</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold">Community-Centered Investment Strategy</h4>
                    <p className="text-sm text-gray-600">Building wealth while supporting Black entrepreneurs and keeping money in the community</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold">Risk Management for Long-Term Success</h4>
                    <p className="text-sm text-gray-600">Balancing high-growth potential with smart diversification strategies</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Transcript */}
          <Card>
            <CardHeader>
              <CardTitle>Webinar Highlights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6 text-sm">
                <div>
                  <h4 className="font-semibold mb-2">[0:00-5:00] Introduction & The Wealth Gap Reality</h4>
                  <p className="text-gray-600">
                    "The median white family has 8 times the wealth of the median Black family. Traditional saving methods alone 
                    will never close this gap. We need to think differently about wealth building."
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">[5:00-15:00] Understanding Startup Investment Returns</h4>
                  <p className="text-gray-600">
                    "While the stock market averages 7-10% annually, successful startup investments can return 10x, 50x, 
                    or even 100x your initial investment. This is how generational wealth is built."
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">[15:00-30:00] The Community Investment Strategy</h4>
                  <p className="text-gray-600">
                    "When we invest in Black-owned startups, we're not just building personal wealth - we're creating jobs, 
                    supporting innovation, and strengthening our entire community's economic foundation."
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">[30:00-45:00] Practical Steps to Get Started</h4>
                  <p className="text-gray-600">
                    "Start small, diversify across multiple startups, and focus on industries you understand. 
                    The key is to begin building your portfolio now and let compound growth work over decades."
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
                <div className="w-20 h-20 bg-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-10 w-10 text-purple-600" />
                </div>
                <h4 className="font-semibold">Dr. Michelle Johnson</h4>
                <p className="text-sm text-gray-600">Investment Strategist & Wealth Coach</p>
              </div>
              <p className="text-sm text-gray-600">
                Dr. Johnson has over 15 years of experience in venture capital and has helped thousands of 
                Black families build wealth through strategic investments.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Resources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/investments/resources/crowdfunding-101">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Investment Guide
                </Link>
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Download className="h-4 w-4 mr-2" />
                Download Slides
              </Button>
              <Button variant="outline" className="w-full justify-start" asChild>
                <Link to="/investments/resources/due-diligence">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Due Diligence Checklist
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Related Webinars</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="border-b pb-3">
                <h5 className="font-medium text-sm">Understanding Startup Valuation</h5>
                <p className="text-xs text-gray-600">April 23, 2025</p>
              </div>
              <div className="border-b pb-3">
                <h5 className="font-medium text-sm">Diversification Strategies</h5>
                <p className="text-xs text-gray-600">March 8, 2025</p>
              </div>
              <Button variant="outline" size="sm" className="w-full" asChild>
                <Link to="/equity-crowdfunding">View All Webinars</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default GenerationalWealth;
