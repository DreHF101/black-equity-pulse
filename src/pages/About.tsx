
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, BarChart3, CheckCircle, GraduationCap, HeartHandshake, LineChart, PiggyBank, Target, Users, Shield, AlertTriangle, TrendingUp, Database } from "lucide-react";
import { Link } from "react-router-dom";
import MissionVision from "@/components/about/MissionVision";
import TeamMembers from "@/components/about/TeamMembers";
import ImpactMetrics from "@/components/about/ImpactMetrics";
import CoreValues from "@/components/about/CoreValues";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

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
              A Revolutionary WordPress-based Black community statistical analysis, crowdfunding and investment platform 
              focused on empowering Black people to invest and circulate wealth within the Black community. 
              Our mission is to flip the Black-White wealth gap by 2040.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/statistics" className="bg-white text-green-800 hover:bg-gray-100 px-6 py-3 rounded-md font-medium">
                View Statistics
              </Link>
              <Link to="/investments" className="bg-transparent border border-white text-white hover:bg-white/10 px-6 py-3 rounded-md font-medium">
                Explore Investments
              </Link>
            </div>
          </div>
        </section>

        {/* Mission Statement */}
        <section className="py-12 px-6 md:px-8 bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Our Revolutionary Mission</h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto">
                We serve as a comprehensive financial guide, offering crowdfunding, equity investment opportunities, 
                and educational resources designed to empower the Black community through data-driven insights and strategic investments.
              </p>
            </div>
          </div>
        </section>

        {/* Statistical Analysis Focus */}
        <section className="py-16 px-6 md:px-8 bg-gray-50">
          <div className="container mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold mb-4">Comprehensive Statistical Analysis</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Our platform creates statistical graphs, charts, and tables that break down key areas affecting the Black community, 
                with quarterly automatic updates from trusted government and research sources.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="bg-white">
                <CardHeader>
                  <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                    <GraduationCap className="h-6 w-6 text-blue-700" />
                  </div>
                  <CardTitle>Education Statistics</CardTitle>
                  <CardDescription>Graduation rates, achievement gaps, school funding disparities</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link to="/statistics?category=education" className="text-blue-700 hover:text-blue-800 font-medium inline-flex items-center">
                    View Education Data <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
              
              <Card className="bg-white">
                <CardHeader>
                  <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center mb-4">
                    <Users className="h-6 w-6 text-purple-700" />
                  </div>
                  <CardTitle>Employment Analysis</CardTitle>
                  <CardDescription>Job market trends, wage gaps, unemployment rates</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link to="/statistics?category=employment" className="text-purple-700 hover:text-purple-800 font-medium inline-flex items-center">
                    View Employment Data <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
              
              <Card className="bg-white">
                <CardHeader>
                  <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <BarChart3 className="h-6 w-6 text-green-700" />
                  </div>
                  <CardTitle>Housing & Income</CardTitle>
                  <CardDescription>Homeownership rates, housing costs, income disparities</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link to="/statistics?category=housing" className="text-green-700 hover:text-green-800 font-medium inline-flex items-center">
                    View Housing Data <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
              
              <Card className="bg-white">
                <CardHeader>
                  <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center mb-4">
                    <Shield className="h-6 w-6 text-red-700" />
                  </div>
                  <CardTitle>Criminal Justice</CardTitle>
                  <CardDescription>Incarceration rates, police interactions, sentencing disparities</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link to="/statistics?category=crime" className="text-red-700 hover:text-red-800 font-medium inline-flex items-center">
                    View Crime Data <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
              
              <Card className="bg-white">
                <CardHeader>
                  <div className="h-12 w-12 rounded-full bg-yellow-100 flex items-center justify-center mb-4">
                    <TrendingUp className="h-6 w-6 text-yellow-700" />
                  </div>
                  <CardTitle>Wealth & Income</CardTitle>
                  <CardDescription>Net worth gaps, investment patterns, financial assets</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link to="/statistics?category=wealth" className="text-yellow-700 hover:text-yellow-800 font-medium inline-flex items-center">
                    View Wealth Data <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
              
              <Card className="bg-white">
                <CardHeader>
                  <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center mb-4">
                    <Database className="h-6 w-6 text-indigo-700" />
                  </div>
                  <CardTitle>Health Statistics</CardTitle>
                  <CardDescription>Health outcomes, insurance coverage, healthcare access</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link to="/statistics?category=health" className="text-indigo-700 hover:text-indigo-800 font-medium inline-flex items-center">
                    View Health Data <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Police Discrimination Analysis */}
        <section className="py-16 px-6 md:px-8 bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold mb-4 text-red-700">Police Discrimination Against Black People</h2>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto">
                Our statistical analysis reveals systemic issues and implicit biases within law enforcement that disproportionately affect the Black community.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              <Card className="border-red-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-red-700">
                    <AlertTriangle className="h-5 w-5" />
                    Key Areas of Discrimination
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-red-50 rounded-lg">
                      <h4 className="font-semibold text-red-800">1. Racial Profiling & Disproportionate Stops</h4>
                      <p className="text-sm text-red-700 mt-2">
                        Black individuals are more likely to be stopped, questioned, and frisked, even when controlling for crime rates.
                      </p>
                    </div>
                    <div className="p-4 bg-orange-50 rounded-lg">
                      <h4 className="font-semibold text-orange-800">2. Disproportionate Searches & Arrests</h4>
                      <p className="text-sm text-orange-700 mt-2">
                        Higher search rates despite lower contraband discovery rates compared to White individuals.
                      </p>
                    </div>
                    <div className="p-4 bg-yellow-50 rounded-lg">
                      <h4 className="font-semibold text-yellow-800">3. Use of Force & Violence</h4>
                      <p className="text-sm text-yellow-700 mt-2">
                        Disproportionate use of non-fatal force and higher rates of police-involved shootings.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-red-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-red-700">
                    <BarChart3 className="h-5 w-5" />
                    Statistical Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Category</TableHead>
                        <TableHead>Black Rate</TableHead>
                        <TableHead>White Rate</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>Traffic Stops</TableCell>
                        <TableCell className="text-red-600 font-medium">2.3x higher</TableCell>
                        <TableCell>Baseline</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Search Rate</TableCell>
                        <TableCell className="text-red-600 font-medium">1.8x higher</TableCell>
                        <TableCell>Baseline</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Use of Force</TableCell>
                        <TableCell className="text-red-600 font-medium">3.2x higher</TableCell>
                        <TableCell>Baseline</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Fatal Shootings</TableCell>
                        <TableCell className="text-red-600 font-medium">2.8x higher</TableCell>
                        <TableCell>Baseline</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>

            <div className="bg-red-50 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4 text-red-800">Systemic Issues & Solutions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-red-700 mb-2">Root Causes:</h4>
                  <ul className="text-sm text-red-600 space-y-1">
                    <li>• Implicit bias and unconscious associations</li>
                    <li>• Systemic racism and historical inequities</li>
                    <li>• Lack of accountability and transparency</li>
                    <li>• Intersectionality factors (gender, socioeconomic status)</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-red-700 mb-2">Reform Approaches:</h4>
                  <ul className="text-sm text-red-600 space-y-1">
                    <li>• Policy reforms and training initiatives</li>
                    <li>• Enhanced accountability measures</li>
                    <li>• Community engagement strategies</li>
                    <li>• De-escalation and bias reduction programs</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Data Sources */}
        <section className="py-16 px-6 md:px-8 bg-gray-50">
          <div className="container mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold mb-4">Trusted Data Sources</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Our quarterly automatic updates pull from the most reliable government and research institutions to ensure accuracy and credibility.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: "U.S. Census Bureau", url: "https://www.census.gov", focus: "Demographics & Housing" },
                { name: "Centers for Disease Control", url: "https://www.cdc.gov", focus: "Health Statistics" },
                { name: "Federal Bureau of Investigation", url: "https://www.fbi.gov", focus: "Crime Data" },
                { name: "Bureau of Justice Statistics", url: "https://www.bjs.gov", focus: "Criminal Justice" },
                { name: "Dept. of Housing & Urban Development", url: "https://www.hud.gov", focus: "Housing Policy" },
                { name: "Kaiser Family Foundation", url: "https://www.kff.org", focus: "Health Policy Research" },
                { name: "Economic Policy Institute", url: "https://www.epi.org", focus: "Economic Research" },
                { name: "Federal Reserve", url: "https://www.federalreserve.gov", focus: "Financial Data" }
              ].map((source, index) => (
                <Card key={index} className="bg-white">
                  <CardContent className="p-4">
                    <h4 className="font-semibold text-green-700 mb-2">{source.name}</h4>
                    <p className="text-sm text-gray-600 mb-2">{source.focus}</p>
                    <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline">
                      Visit Source →
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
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
                  <Link to="/community" className="text-green-700 hover:text-green-800 font-medium inline-flex items-center">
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
            <h2 className="text-3xl font-bold mb-4">Join Our Revolutionary Mission</h2>
            <p className="text-lg mb-8 max-w-3xl mx-auto">
              Together, we can work to flip the Black-White wealth gap by 2040 through 
              data-driven insights, strategic investments, and community empowerment. 
              Start your assessment process today.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contribute" className="bg-white text-green-800 hover:bg-gray-100 px-6 py-3 rounded-md font-medium">
                Contribute Today
              </Link>
              <Link to="/start-investment-journey" className="bg-transparent border border-white text-white hover:bg-white/10 px-6 py-3 rounded-md font-medium">
                Start Assessment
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
