
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { AlertTriangle, Shield, Users, TrendingDown, Gavel, Eye } from "lucide-react";

const PoliceDiscriminationAnalysis = () => {
  // Racial Profiling Data
  const stopRatesData = [
    { race: "Black", rate: 12.8, searches: 35, hitRate: 22 },
    { race: "White", rate: 7.2, searches: 12, hitRate: 31 },
    { race: "Hispanic", rate: 9.1, searches: 22, hitRate: 26 },
    { race: "Asian", rate: 4.3, searches: 8, hitRate: 28 },
  ];

  // Use of Force Trends
  const useOfForceData = [
    { year: "2019", Black: 3.2, White: 1.1, Hispanic: 2.1 },
    { year: "2020", Black: 3.4, White: 1.2, Hispanic: 2.2 },
    { year: "2021", Black: 3.1, White: 1.0, Hispanic: 2.0 },
    { year: "2022", Black: 2.9, White: 0.9, Hispanic: 1.9 },
    { year: "2023", Black: 2.8, White: 0.8, Hispanic: 1.8 },
  ];

  // Fatal Shootings Distribution
  const fatalShootingsData = [
    { race: "Black", percentage: 26, population: 13, disparity: 2.0 },
    { race: "White", percentage: 46, population: 60, disparity: 0.77 },
    { race: "Hispanic", percentage: 18, population: 19, disparity: 0.95 },
    { race: "Other", percentage: 10, population: 8, disparity: 1.25 },
  ];

  // Arrest Rate Disparities
  const arrestData = [
    { offense: "Drug Possession", Black: 3.5, White: 1.2, ratio: 2.9 },
    { offense: "Traffic Violations", Black: 2.1, White: 1.0, ratio: 2.1 },
    { offense: "Public Order", Black: 4.2, White: 1.8, ratio: 2.3 },
    { offense: "Property Crime", Black: 2.8, White: 1.5, ratio: 1.9 },
  ];

  // Bias Incident Types
  const biasIncidents = [
    { type: "Excessive Force", count: 1247, color: "#ef4444" },
    { type: "Discriminatory Stops", count: 2156, color: "#f97316" },
    { type: "Verbal Harassment", count: 892, color: "#eab308" },
    { type: "False Arrest", count: 543, color: "#84cc16" },
    { type: "Property Damage", count: 234, color: "#06b6d4" },
  ];

  const COLORS = ['#ef4444', '#f97316', '#eab308', '#84cc16', '#06b6d4'];

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-6 w-6 text-red-600" />
            Police Discrimination Against Black Americans: Statistical Analysis
          </CardTitle>
          <CardDescription>
            Comprehensive data revealing systemic discrimination in law enforcement practices
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mb-8">
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <Shield className="h-8 w-8 mx-auto mb-2 text-red-600" />
              <p className="text-2xl font-bold text-red-600">2.5x</p>
              <p className="text-sm text-gray-600">Higher Stop Rate</p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <Users className="h-8 w-8 mx-auto mb-2 text-orange-600" />
              <p className="text-2xl font-bold text-orange-600">3x</p>
              <p className="text-sm text-gray-600">More Likely Searched</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <TrendingDown className="h-8 w-8 mx-auto mb-2 text-purple-600" />
              <p className="text-2xl font-bold text-purple-600">9%</p>
              <p className="text-sm text-gray-600">Lower Hit Rate</p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <AlertTriangle className="h-8 w-8 mx-auto mb-2 text-red-600" />
              <p className="text-2xl font-bold text-red-600">26%</p>
              <p className="text-sm text-gray-600">Of Police Killings</p>
            </div>
            <div className="text-center p-4 bg-amber-50 rounded-lg">
              <Gavel className="h-8 w-8 mx-auto mb-2 text-amber-600" />
              <p className="text-2xl font-bold text-amber-600">4.6x</p>
              <p className="text-sm text-gray-600">Incarceration Rate</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <Eye className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <p className="text-2xl font-bold text-blue-600">67%</p>
              <p className="text-sm text-gray-600">Report Bias</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 1. Racial Profiling & Disproportionate Stops */}
      <Card>
        <CardHeader>
          <CardTitle className="text-red-600">1. Racial Profiling & Disproportionate Stops</CardTitle>
          <CardDescription>
            Black individuals are 2.5x more likely to be stopped by police
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stopRatesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="race" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="rate" fill="#ef4444" name="Stop Rate (per 100)" />
              </BarChart>
            </ResponsiveContainer>
            
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stopRatesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="race" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="searches" fill="#f97316" name="Search Rate %" />
                <Bar dataKey="hitRate" fill="#10b981" name="Contraband Found %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="bg-red-50 p-4 rounded-lg">
            <h4 className="font-semibold text-red-800 mb-2">Key Findings:</h4>
            <ul className="space-y-1 text-sm text-red-700">
              <li>• Higher rates of traffic stops for minor infractions</li>
              <li>• Pedestrian stops without clear probable cause</li>
              <li>• Disparities persist even controlling for crime rates</li>
              <li>• Lower success rate when searching Black individuals</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* 2. Disproportionate Searches and Arrests */}
      <Card>
        <CardHeader>
          <CardTitle className="text-orange-600">2. Disproportionate Searches & Arrests</CardTitle>
          <CardDescription>
            Black people 3x more likely to be searched, despite lower contraband rates
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={arrestData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="offense" angle={-45} textAnchor="end" height={100} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Black" fill="#ef4444" name="Black Americans" />
                <Bar dataKey="White" fill="#3b82f6" name="White Americans" />
              </BarChart>
            </ResponsiveContainer>
            
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={arrestData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="offense" angle={-45} textAnchor="end" height={100} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="ratio" fill="#f59e0b" name="Disparity Ratio" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="bg-orange-50 p-4 rounded-lg">
            <h4 className="font-semibold text-orange-800 mb-2">Key Findings:</h4>
            <ul className="space-y-1 text-sm text-orange-700">
              <li>• White searches more likely to yield contraband (31% vs 22%)</li>
              <li>• Higher arrest rates for similar offenses</li>
              <li>• Drug offense arrests despite similar usage rates</li>
              <li>• Disproportionate booking and detention rates</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* 3. Use of Force & Violence */}
      <Card>
        <CardHeader>
          <CardTitle className="text-purple-600">3. Use of Force & Violence</CardTitle>
          <CardDescription>
            3x higher likelihood of force being used against Black individuals
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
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
            
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={fatalShootingsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="race" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="percentage" fill="#ef4444" name="% of Shootings" />
                <Bar dataKey="population" fill="#3b82f6" name="% of Population" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="bg-purple-50 p-4 rounded-lg">
            <h4 className="font-semibold text-purple-800 mb-2">Key Findings:</h4>
            <ul className="space-y-1 text-sm text-purple-700">
              <li>• Disproportionate fatal shootings (26% vs 13% of population)</li>
              <li>• Higher rates even when unarmed</li>
              <li>• Excessive force in non-violent situations</li>
              <li>• Less de-escalation attempted</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      {/* 4. Bias Incident Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="text-blue-600">4. Systemic Issues & Reform Needs</CardTitle>
          <CardDescription>
            Types of bias incidents and accountability measures needed
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={biasIncidents}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="count"
                  label={({ type, count }) => `${type}: ${count}`}
                >
                  {biasIncidents.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            
            <div className="space-y-4">
              <h4 className="font-semibold text-blue-800">Reform Solutions Needed:</h4>
              <div className="space-y-3">
                <div className="bg-blue-50 p-3 rounded">
                  <h5 className="font-medium">Implicit Bias Training</h5>
                  <p className="text-sm text-gray-600">Comprehensive programs to address unconscious biases</p>
                </div>
                <div className="bg-blue-50 p-3 rounded">
                  <h5 className="font-medium">Enhanced Accountability</h5>
                  <p className="text-sm text-gray-600">Body cameras, civilian oversight, and transparent reporting</p>
                </div>
                <div className="bg-blue-50 p-3 rounded">
                  <h5 className="font-medium">Community Policing</h5>
                  <p className="text-sm text-gray-600">Building trust through community engagement</p>
                </div>
                <div className="bg-blue-50 p-3 rounded">
                  <h5 className="font-medium">Data Transparency</h5>
                  <p className="text-sm text-gray-600">Regular audits and public data releases</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* How Our Platform Addresses These Issues */}
      <Card className="bg-green-50">
        <CardHeader>
          <CardTitle className="text-green-800">How Our Revolutionary Platform Addresses Police Discrimination</CardTitle>
          <CardDescription>
            Data-driven solutions for systemic change and community empowerment
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold mb-2 text-green-700">Economic Empowerment</h4>
              <p className="text-sm text-gray-700">
                Building wealth within Black communities increases political and social influence, 
                enabling us to advocate for police reform and accountability measures.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-green-700">Data-Driven Advocacy</h4>
              <p className="text-sm text-gray-700">
                Our statistical platform provides real-time data to support policy reform, 
                legal challenges, and community organizing efforts.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-green-700">Community Investment</h4>
              <p className="text-sm text-gray-700">
                Funding legal aid organizations, civil rights groups, community oversight 
                programs, and reform initiatives through our crowdfunding platform.
              </p>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-green-100 rounded-lg">
            <h4 className="font-semibold text-green-800 mb-2">Submit Ideas That Address Police Discrimination:</h4>
            <ul className="space-y-1 text-sm text-green-700">
              <li>• Community oversight and accountability programs</li>
              <li>• Legal aid and civil rights initiatives</li>
              <li>• Data collection and transparency tools</li>
              <li>• Educational programs on rights and reform</li>
              <li>• Economic development to increase community power</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PoliceDiscriminationAnalysis;
