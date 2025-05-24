
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertTriangle, Shield, Scale, Users, TrendingDown, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const PoliceDiscriminationDashboard = () => {
  // Statistical data for police discrimination analysis
  const stopRatesData = [
    { race: "Black Americans", rate: 12.8, population: 13 },
    { race: "White Americans", rate: 7.2, population: 72 },
    { race: "Hispanic Americans", rate: 9.1, population: 18 },
    { race: "Asian Americans", rate: 4.3, population: 6 },
  ];

  const searchSuccessData = [
    { demographic: "Black Americans", searchRate: 6.3, successRate: 22 },
    { demographic: "White Americans", searchRate: 2.9, successRate: 31 },
    { demographic: "Hispanic Americans", searchRate: 5.8, successRate: 26 },
  ];

  const useOfForceData = [
    { year: "2019", Black: 3.4, White: 1.2, Hispanic: 2.1 },
    { year: "2020", Black: 3.6, White: 1.1, Hispanic: 2.2 },
    { year: "2021", Black: 3.2, White: 1.0, Hispanic: 2.0 },
    { year: "2022", Black: 2.9, White: 0.9, Hispanic: 1.8 },
    { year: "2023", Black: 2.8, White: 0.8, Hispanic: 1.7 },
  ];

  const fatalShootingsData = [
    { race: "Black", percentage: 26, color: "#ef4444" },
    { race: "White", percentage: 46, color: "#3b82f6" },
    { race: "Hispanic", percentage: 18, color: "#f97316" },
    { race: "Other", percentage: 10, color: "#6b7280" },
  ];

  const discriminationFactors = [
    {
      title: "Racial Profiling & Disproportionate Stops",
      icon: Users,
      statistic: "2.5x higher stop rate",
      description: "Black individuals are stopped at significantly higher rates despite representing only 13% of the population.",
      impact: "Creates systemic mistrust and perpetuates inequality"
    },
    {
      title: "Disproportionate Searches & Lower Success Rates", 
      icon: Scale,
      statistic: "3x more searches, 29% lower success rate",
      description: "Higher search rates for Black individuals despite lower contraband discovery rates.",
      impact: "Indicates bias in search decisions and waste of resources"
    },
    {
      title: "Use of Force & Fatal Encounters",
      icon: AlertTriangle,
      statistic: "3x more likely to experience force",
      description: "Black Americans face disproportionate use of force and fatal police encounters.",
      impact: "Causes community trauma and breakdown of police relations"
    },
    {
      title: "Systemic Accountability Issues",
      icon: Shield,
      statistic: "<2% of officers charged",
      description: "Limited accountability measures for discriminatory practices.",
      impact: "Perpetuates cycle of discrimination and erodes justice system trust"
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header Alert */}
      <Alert className="border-red-200 bg-red-50">
        <AlertTriangle className="h-4 w-4 text-red-600" />
        <AlertTitle className="text-red-800">Critical Issue: Police Discrimination Against Black Americans</AlertTitle>
        <AlertDescription className="text-red-700">
          Comprehensive statistical analysis revealing systemic discrimination patterns in law enforcement 
          that directly impact our community's economic and social well-being.
        </AlertDescription>
      </Alert>

      {/* Key Statistics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-red-50 border-red-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingDown className="h-5 w-5 text-red-600" />
              Stop Rate Disparity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-red-600">2.5x</p>
            <p className="text-sm text-red-700">Higher than White Americans</p>
          </CardContent>
        </Card>
        
        <Card className="bg-orange-50 border-orange-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Scale className="h-5 w-5 text-orange-600" />
              Search Disparity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-orange-600">3x</p>
            <p className="text-sm text-orange-700">More likely to be searched</p>
          </CardContent>
        </Card>
        
        <Card className="bg-purple-50 border-purple-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <Target className="h-5 w-5 text-purple-600" />
              Success Rate Gap
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-purple-600">29%</p>
            <p className="text-sm text-purple-700">Lower contraband discovery</p>
          </CardContent>
        </Card>
        
        <Card className="bg-red-50 border-red-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-red-600" />
              Fatal Shootings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-red-600">26%</p>
            <p className="text-sm text-red-700">Despite 13% of population</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Police Stop Rates by Race (2023)</CardTitle>
            <CardDescription>
              Annual stop rates per 100 people by demographic
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stopRatesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="race" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip formatter={(value) => [`${value}%`, "Stop Rate"]} />
                <Bar dataKey="rate" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Search Rates vs Success Rates</CardTitle>
            <CardDescription>
              Comparison of search frequency and contraband discovery rates
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={searchSuccessData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="demographic" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="searchRate" fill="#f97316" name="Search Rate %" />
                <Bar dataKey="successRate" fill="#3b82f6" name="Success Rate %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Use of Force Trends (2019-2023)</CardTitle>
            <CardDescription>
              Rate per 1,000 police interactions by race over time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={useOfForceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="Black" stroke="#ef4444" strokeWidth={3} name="Black Americans" />
                <Line type="monotone" dataKey="White" stroke="#3b82f6" strokeWidth={3} name="White Americans" />
                <Line type="monotone" dataKey="Hispanic" stroke="#f97316" strokeWidth={3} name="Hispanic Americans" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Fatal Police Shootings by Race</CardTitle>
            <CardDescription>
              Percentage distribution despite population differences
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={fatalShootingsData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="percentage"
                  label={({ race, percentage }) => `${race}: ${percentage}%`}
                >
                  {fatalShootingsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Discrimination Factors Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {discriminationFactors.map((factor) => (
          <Card key={factor.title} className="border-red-100">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-800">
                <factor.icon className="h-5 w-5" />
                {factor.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-red-50 rounded-lg">
                <p className="text-sm font-bold text-red-800">{factor.statistic}</p>
              </div>
              <p className="text-sm text-gray-700">{factor.description}</p>
              <div className="p-3 bg-orange-50 rounded-lg">
                <p className="text-sm font-medium text-orange-800">Impact:</p>
                <p className="text-sm text-orange-700">{factor.impact}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Data Sources & Methodology */}
      <Card className="bg-gray-50">
        <CardHeader>
          <CardTitle>Data Sources & Research Methodology</CardTitle>
          <CardDescription>
            Comprehensive analysis from government agencies and academic institutions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Government Sources:</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Bureau of Justice Statistics</li>
                <li>• FBI Uniform Crime Reporting</li>
                <li>• Department of Justice Civil Rights Division</li>
                <li>• U.S. Census Bureau</li>
                <li>• Centers for Disease Control and Prevention</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Academic Research:</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Stanford Open Policing Project</li>
                <li>• Mapping Police Violence</li>
                <li>• American Civil Liberties Union</li>
                <li>• Economic Policy Institute</li>
                <li>• Kaiser Family Foundation</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Update Schedule:</h4>
              <ul className="space-y-1 text-sm text-gray-600">
                <li>• Quarterly data updates</li>
                <li>• Real-time incident tracking</li>
                <li>• Annual trend analysis</li>
                <li>• Policy impact assessments</li>
                <li>• Community feedback integration</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Community Action Call-to-Action */}
      <Card className="bg-green-50 border-green-200">
        <CardHeader>
          <CardTitle className="text-green-800">Take Action: Building Economic Power</CardTitle>
          <CardDescription>
            How our community investment platform addresses systemic inequalities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="text-center">
              <h4 className="font-semibold mb-2 text-green-800">Economic Empowerment</h4>
              <p className="text-sm text-green-700">
                Building wealth within Black communities to increase political and social influence, 
                reducing dependency on biased systems.
              </p>
            </div>
            <div className="text-center">
              <h4 className="font-semibold mb-2 text-green-800">Data-Driven Advocacy</h4>
              <p className="text-sm text-green-700">
                Using comprehensive statistics to advocate for policy reform, accountability measures, 
                and systemic change.
              </p>
            </div>
            <div className="text-center">
              <h4 className="font-semibold mb-2 text-green-800">Community Investment</h4>
              <p className="text-sm text-green-700">
                Funding legal aid, civil rights organizations, community oversight programs, 
                and alternative safety initiatives.
              </p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <Button className="bg-green-700 hover:bg-green-800" asChild>
              <Link to="/forum">Join the Discussion</Link>
            </Button>
            <Button variant="outline" className="border-green-700 text-green-700 hover:bg-green-50" asChild>
              <Link to="/statistics?category=crime">View Full Statistics</Link>
            </Button>
            <Button variant="outline" className="border-green-700 text-green-700 hover:bg-green-50" asChild>
              <Link to="/events">Attend Community Events</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PoliceDiscriminationDashboard;
