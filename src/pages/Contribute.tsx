
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { WealthGapStats } from "@/components/investments/WealthGapStats";
import { ArrowRight, CircleDollarSign, Briefcase, Users, GraduationCap, BookOpen } from "lucide-react";

const Contribute = () => {
  const [activeTab, setActiveTab] = useState("invest");
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold mb-6">Contribute to Black Economic Empowerment</h1>
        <p className="text-xl text-gray-600 mb-8">
          Join our mission to flip the Black-White wealth gap by 2040 through strategic investments, 
          education, and community support.
        </p>
        <div className="bg-green-100 border-l-4 border-green-600 p-6 mb-8 text-left rounded-md">
          <h2 className="text-lg font-bold text-green-800 mb-2">Why Your Contribution Matters</h2>
          <p className="text-gray-700">
            Every dollar invested in Black communities creates jobs, builds infrastructure, and helps 
            circulate wealth within our communities. Together, we can address systemic inequities and 
            create pathways to generational wealth.
          </p>
        </div>
      </div>

      <Tabs defaultValue="invest" value={activeTab} onValueChange={setActiveTab} className="mx-auto max-w-5xl">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="invest">Financial Investment</TabsTrigger>
          <TabsTrigger value="projects">Submit Projects</TabsTrigger>
          <TabsTrigger value="volunteer">Knowledge & Skills</TabsTrigger>
        </TabsList>
        
        <TabsContent value="invest" className="py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="bg-green-50">
                <CircleDollarSign className="h-12 w-12 text-green-700 mb-2" />
                <CardTitle>Direct Investment</CardTitle>
                <CardDescription>
                  Directly invest in community projects and Black-owned businesses
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2">
                    <div className="bg-green-100 rounded-full p-1">
                      <svg className="h-3 w-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm">Minimum investment: $100</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="bg-green-100 rounded-full p-1">
                      <svg className="h-3 w-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm">Choose specific projects</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="bg-green-100 rounded-full p-1">
                      <svg className="h-3 w-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm">Potential returns on investment</span>
                  </li>
                </ul>
                <Button 
                  className="w-full bg-green-700 hover:bg-green-800"
                  onClick={() => navigate('/investments/invest-now')}
                >
                  Invest Now <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="bg-green-50">
                <Briefcase className="h-12 w-12 text-green-700 mb-2" />
                <CardTitle>Community Fund</CardTitle>
                <CardDescription>
                  Contribute to our pooled fund for strategic community investments
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2">
                    <div className="bg-green-100 rounded-full p-1">
                      <svg className="h-3 w-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm">Any amount welcome</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="bg-green-100 rounded-full p-1">
                      <svg className="h-3 w-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm">Professionally managed portfolio</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="bg-green-100 rounded-full p-1">
                      <svg className="h-3 w-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm">Quarterly impact reports</span>
                  </li>
                </ul>
                <Button 
                  className="w-full bg-green-700 hover:bg-green-800"
                  onClick={() => navigate('/investments/community-fund')}
                >
                  Donate to Fund <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
            
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="bg-green-50">
                <GraduationCap className="h-12 w-12 text-green-700 mb-2" />
                <CardTitle>Education Sponsorship</CardTitle>
                <CardDescription>
                  Sponsor financial literacy and investment education programs
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2">
                    <div className="bg-green-100 rounded-full p-1">
                      <svg className="h-3 w-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm">Fund workshops and courses</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="bg-green-100 rounded-full p-1">
                      <svg className="h-3 w-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm">Sponsor educational materials</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="bg-green-100 rounded-full p-1">
                      <svg className="h-3 w-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-sm">Support youth financial programs</span>
                  </li>
                </ul>
                <Button 
                  className="w-full bg-green-700 hover:bg-green-800"
                  onClick={() => navigate('/investments/education-fund')}
                >
                  Sponsor Education <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
          
          <div className="bg-gray-50 p-8 rounded-lg border border-gray-200 mb-10">
            <h2 className="text-2xl font-bold mb-6">The Impact of Your Investment</h2>
            <WealthGapStats />
          </div>
        </TabsContent>
        
        <TabsContent value="projects" className="py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <Card>
              <CardHeader>
                <CardTitle>Submit Your Project</CardTitle>
                <CardDescription>
                  Have a business or community project that needs funding? Apply for investment through our platform.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p>We're looking for Black-owned businesses and community initiatives that:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Create jobs within the Black community</li>
                    <li>Provide essential services to underserved areas</li>
                    <li>Build wealth through asset ownership</li>
                    <li>Support other Black-owned businesses</li>
                    <li>Develop innovative solutions to community challenges</li>
                  </ul>
                  <Button 
                    className="mt-4 bg-green-700 hover:bg-green-800"
                    onClick={() => navigate('/investments/submit-project')}
                  >
                    Submit Project Application <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Project Criteria</CardTitle>
                <CardDescription>
                  What we look for when evaluating projects for funding
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="bg-green-100 rounded-full p-1 mt-1">
                      <svg className="h-3 w-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <strong className="font-medium">Community Impact:</strong> How will your project benefit the Black community?
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-green-100 rounded-full p-1 mt-1">
                      <svg className="h-3 w-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <strong className="font-medium">Financial Viability:</strong> Strong business model with clear path to sustainability.
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-green-100 rounded-full p-1 mt-1">
                      <svg className="h-3 w-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <strong className="font-medium">Leadership:</strong> Experienced team with clear vision and execution plan.
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-green-100 rounded-full p-1 mt-1">
                      <svg className="h-3 w-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <strong className="font-medium">Scalability:</strong> Potential for growth and broader community impact.
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="bg-green-100 rounded-full p-1 mt-1">
                      <svg className="h-3 w-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <strong className="font-medium">Wealth Creation:</strong> Creates opportunities for Black ownership and wealth building.
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="volunteer" className="py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
            <div>
              <h2 className="text-2xl font-bold mb-6">Share Your Knowledge</h2>
              <p className="mb-6 text-gray-600">
                Your expertise and professional skills can make a significant impact. 
                Here are ways to contribute your knowledge to our community:
              </p>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="bg-green-100 p-3 rounded-full h-12 w-12 flex items-center justify-center">
                    <BookOpen className="h-6 w-6 text-green-700" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">Mentor Black Entrepreneurs</h3>
                    <p className="text-gray-600">Guide business owners through challenges and growth opportunities.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="bg-green-100 p-3 rounded-full h-12 w-12 flex items-center justify-center">
                    <GraduationCap className="h-6 w-6 text-green-700" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">Teach Financial Literacy</h3>
                    <p className="text-gray-600">Lead workshops on investing, budgeting, and wealth building strategies.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="bg-green-100 p-3 rounded-full h-12 w-12 flex items-center justify-center">
                    <Users className="h-6 w-6 text-green-700" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">Join Advisory Committee</h3>
                    <p className="text-gray-600">Help evaluate investment opportunities and guide strategic decisions.</p>
                  </div>
                </div>
              </div>
              
              <Button className="mt-8 bg-green-700 hover:bg-green-800" onClick={() => navigate('/volunteer')}>
                Volunteer Your Expertise <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle>Professional Skills Needed</CardTitle>
                <CardDescription>
                  Areas where your professional expertise can make a difference
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-gray-200 rounded-md p-4 hover:bg-gray-50 transition-colors">
                    <h4 className="font-medium mb-2">Financial</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>Investment Analysis</li>
                      <li>Financial Planning</li>
                      <li>Banking & Credit</li>
                      <li>Tax Planning</li>
                      <li>Accounting</li>
                    </ul>
                  </div>
                  
                  <div className="border border-gray-200 rounded-md p-4 hover:bg-gray-50 transition-colors">
                    <h4 className="font-medium mb-2">Business</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>Marketing & Branding</li>
                      <li>Business Strategy</li>
                      <li>Operations</li>
                      <li>Sales</li>
                      <li>Entrepreneurship</li>
                    </ul>
                  </div>
                  
                  <div className="border border-gray-200 rounded-md p-4 hover:bg-gray-50 transition-colors">
                    <h4 className="font-medium mb-2">Legal</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>Business Law</li>
                      <li>Contract Review</li>
                      <li>IP Protection</li>
                      <li>Real Estate Law</li>
                      <li>Estate Planning</li>
                    </ul>
                  </div>
                  
                  <div className="border border-gray-200 rounded-md p-4 hover:bg-gray-50 transition-colors">
                    <h4 className="font-medium mb-2">Technology</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>Web Development</li>
                      <li>Data Analysis</li>
                      <li>Digital Marketing</li>
                      <li>Cybersecurity</li>
                      <li>UI/UX Design</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
      
      <div className="max-w-4xl mx-auto mt-20 text-center">
        <h2 className="text-3xl font-bold mb-6">Join the Movement to Close the Wealth Gap</h2>
        <p className="text-lg mb-8">
          Whether through financial investment, sharing your expertise, or submitting a project for funding,
          your contribution helps create economic equity and opportunity for the Black community.
        </p>
        <Button 
          size="lg" 
          className="bg-green-700 hover:bg-green-800 px-8 py-6 text-lg"
          onClick={() => {
            if (activeTab === "invest") {
              navigate('/investments/invest-now');
            } else if (activeTab === "projects") {
              navigate('/investments/submit-project');
            } else {
              navigate('/volunteer');
            }
          }}
        >
          Get Started Today <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  );
};

export default Contribute;
