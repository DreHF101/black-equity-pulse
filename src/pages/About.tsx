
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, BarChart3, CheckCircle, GraduationCap, HeartHandshake, LineChart, PiggyBank, Target, Users } from "lucide-react";
import { Link } from "react-router-dom";
import MissionVision from "@/components/about/MissionVision";
import TeamMembers from "@/components/about/TeamMembers";
import ImpactMetrics from "@/components/about/ImpactMetrics";
import CoreValues from "@/components/about/CoreValues";

const About = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-green-700 text-white py-16 px-6 md:px-8">
          <div className="container mx-auto max-w-6xl">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              About Black Equity Pulse
            </h1>
            <p className="text-lg mb-8 text-gray-100 md:w-3/4">
              Empowering the Black community with data-driven insights to promote equity, 
              investment, and economic empowerment through statistical analysis and strategic investment opportunities.
            </p>
          </div>
        </section>

        {/* About Us Tabs */}
        <section className="py-12 px-6 md:px-8 bg-white">
          <div className="container mx-auto max-w-6xl">
            <Tabs defaultValue="mission" className="w-full">
              <TabsList className="w-full flex flex-wrap mb-8 justify-center">
                <TabsTrigger value="mission">Our Mission & Vision</TabsTrigger>
                <TabsTrigger value="values">Core Values</TabsTrigger>
                <TabsTrigger value="team">Our Team</TabsTrigger>
                <TabsTrigger value="impact">Impact & Metrics</TabsTrigger>
              </TabsList>
              
              <TabsContent value="mission">
                <MissionVision />
              </TabsContent>
              
              <TabsContent value="values">
                <CoreValues />
              </TabsContent>
              
              <TabsContent value="team">
                <TeamMembers />
              </TabsContent>
              
              <TabsContent value="impact">
                <ImpactMetrics />
              </TabsContent>
            </Tabs>
          </div>
        </section>
        
        {/* How We Help Section */}
        <section className="py-16 px-6 md:px-8 bg-gray-50">
          <div className="container mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold mb-4">How We Help</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Through comprehensive data analysis, education, and investment opportunities, 
                we're working to close the wealth gap and empower the Black community.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="bg-white">
                <CardHeader>
                  <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <BarChart3 className="h-6 w-6 text-green-700" />
                  </div>
                  <CardTitle>Data-Driven Insights</CardTitle>
                  <CardDescription>Comprehensive statistical analysis across key areas</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    We gather and analyze data from trusted sources to provide accurate, 
                    up-to-date statistics on education, employment, housing, crime, income, 
                    and other vital areas affecting the Black community.
                  </p>
                  <Link to="/statistics" className="text-green-700 hover:text-green-800 font-medium inline-flex items-center">
                    Explore Statistics <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
              
              <Card className="bg-white">
                <CardHeader>
                  <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <PiggyBank className="h-6 w-6 text-green-700" />
                  </div>
                  <CardTitle>Investment Opportunities</CardTitle>
                  <CardDescription>Supporting wealth circulation within the community</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    We facilitate crowdfunding and equity investment opportunities that 
                    promote wealth circulation within the Black community, supporting 
                    businesses and initiatives that drive positive change.
                  </p>
                  <Link to="/investments" className="text-green-700 hover:text-green-800 font-medium inline-flex items-center">
                    Discover Investments <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
              
              <Card className="bg-white">
                <CardHeader>
                  <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <GraduationCap className="h-6 w-6 text-green-700" />
                  </div>
                  <CardTitle>Educational Resources</CardTitle>
                  <CardDescription>Empowering through knowledge and understanding</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    We provide comprehensive educational resources on financial literacy, 
                    investment strategies, and economic empowerment, helping community 
                    members make informed decisions about their financial futures.
                  </p>
                  <Link to="/resources" className="text-green-700 hover:text-green-800 font-medium inline-flex items-center">
                    Access Resources <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
        
        {/* Call to Action */}
        <section className="py-16 px-6 md:px-8 bg-green-700 text-white">
          <div className="container mx-auto max-w-6xl text-center">
            <h2 className="text-3xl font-bold mb-4">Join Our Mission</h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto">
              Together, we can work to flip the Black-White wealth gap by 2040 through 
              data-driven insights, strategic investments, and community empowerment.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contribute" className="bg-white text-green-800 hover:bg-gray-100 px-6 py-3 rounded-md font-medium">
                Contribute Today
              </Link>
              <Link to="/statistics" className="bg-transparent border border-white text-white hover:bg-white/10 px-6 py-3 rounded-md font-medium">
                Explore Our Data
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default About;
