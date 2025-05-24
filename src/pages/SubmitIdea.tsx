
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Lightbulb, TrendingUp, Users, BarChart3, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SubmitIdeaForm from "@/components/submit-idea/SubmitIdeaForm";
import IdeaImpactAnalysis from "@/components/submit-idea/IdeaImpactAnalysis";
import CommunityIdeaStats from "@/components/submit-idea/CommunityIdeaStats";
import BlackCommunityStatistics from "@/components/submit-idea/BlackCommunityStatistics";
import PoliceDiscriminationAnalysis from "@/components/submit-idea/PoliceDiscriminationAnalysis";
import WealthGapAnalysis from "@/components/submit-idea/WealthGapAnalysis";

const SubmitIdea = () => {
  const [activeTab, setActiveTab] = useState("submit");

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center mb-6">
          <Link to="/contribute" className="mr-4">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-1 h-4 w-4" /> Back to Contribute
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold">Submit Your Revolutionary Idea</h1>
            <p className="text-gray-600 mt-2">Help us flip the Black-White wealth gap by 2040</p>
          </div>
        </div>

        {/* Mission Statement */}
        <Card className="mb-8 bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-800">
              <Heart className="h-6 w-6" />
              Our Revolutionary Mission
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg text-gray-700 mb-4">
              We're building a revolutionary WordPress-based Black community statistical analysis, 
              crowdfunding, and investment platform focused on empowering Black people to invest 
              and circulate wealth within our community.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <TrendingUp className="h-12 w-12 mx-auto mb-2 text-green-600" />
                <h3 className="font-semibold">Wealth Building</h3>
                <p className="text-sm text-gray-600">Create investment opportunities within our community</p>
              </div>
              <div className="text-center">
                <BarChart3 className="h-12 w-12 mx-auto mb-2 text-blue-600" />
                <h3 className="font-semibold">Statistical Analysis</h3>
                <p className="text-sm text-gray-600">Data-driven insights on community challenges</p>
              </div>
              <div className="text-center">
                <Users className="h-12 w-12 mx-auto mb-2 text-purple-600" />
                <h3 className="font-semibold">Community Empowerment</h3>
                <p className="text-sm text-gray-600">Education and financial guidance resources</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-4xl mx-auto grid-cols-2 md:grid-cols-5 mb-8">
            <TabsTrigger value="submit">Submit Idea</TabsTrigger>
            <TabsTrigger value="statistics">Community Stats</TabsTrigger>
            <TabsTrigger value="discrimination">Police Discrimination</TabsTrigger>
            <TabsTrigger value="wealth-gap">Wealth Gap</TabsTrigger>
            <TabsTrigger value="impact">Impact Analysis</TabsTrigger>
          </TabsList>

          <TabsContent value="submit" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <SubmitIdeaForm />
              </div>
              <div className="space-y-6">
                <CommunityIdeaStats />
                <Card>
                  <CardHeader>
                    <CardTitle>Why Submit Your Idea?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 text-sm">
                      <li className="flex items-start">
                        <div className="h-2 w-2 rounded-full bg-green-500 mt-2 mr-3 flex-shrink-0"></div>
                        <span>Get funding for community-focused projects</span>
                      </li>
                      <li className="flex items-start">
                        <div className="h-2 w-2 rounded-full bg-green-500 mt-2 mr-3 flex-shrink-0"></div>
                        <span>Access mentorship and resources</span>
                      </li>
                      <li className="flex items-start">
                        <div className="h-2 w-2 rounded-full bg-green-500 mt-2 mr-3 flex-shrink-0"></div>
                        <span>Connect with investors and community leaders</span>
                      </li>
                      <li className="flex items-start">
                        <div className="h-2 w-2 rounded-full bg-green-500 mt-2 mr-3 flex-shrink-0"></div>
                        <span>Make a lasting impact on wealth building</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="statistics" className="space-y-8">
            <BlackCommunityStatistics />
          </TabsContent>

          <TabsContent value="discrimination" className="space-y-8">
            <PoliceDiscriminationAnalysis />
          </TabsContent>

          <TabsContent value="wealth-gap" className="space-y-8">
            <WealthGapAnalysis />
          </TabsContent>

          <TabsContent value="impact" className="space-y-8">
            <IdeaImpactAnalysis />
          </TabsContent>
        </Tabs>

        {/* Call to Action */}
        <Card className="mt-16 bg-gray-900 text-white">
          <CardHeader>
            <CardTitle>Ready to Make a Difference?</CardTitle>
            <CardDescription className="text-gray-300">
              Join thousands of innovators working to close the wealth gap by 2040
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-4">
              <Button className="bg-green-600 hover:bg-green-700" size="lg" asChild>
                <Link to="#submit">
                  <Lightbulb className="h-5 w-5 mr-2" />
                  Submit Your Idea Now
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/start-investment-journey">Start Investment Journey</Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/community">Join Our Community</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SubmitIdea;
