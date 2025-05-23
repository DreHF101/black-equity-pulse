
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { Shield, AlertTriangle, Scale, Users } from "lucide-react";

const PoliceDiscriminationData = () => {
  // Traffic stop disparity data
  const trafficStopData = [
    { category: 'Traffic Stops', blackRate: 8.1, whiteRate: 4.4, disparity: 1.84 },
    { category: 'Searches Conducted', blackRate: 12.3, whiteRate: 6.7, disparity: 1.84 },
    { category: 'Contraband Found', blackRate: 15.2, whiteRate: 22.1, disparity: 0.69 },
    { category: 'Arrests Made', blackRate: 18.5, whiteRate: 9.2, disparity: 2.01 }
  ];

  // Use of force statistics
  const useOfForceData = [
    { type: 'Traffic Stop', black: 31.2, white: 12.8 },
    { type: 'Street Stop', black: 42.7, white: 17.3 },
    { type: 'Home Visit', black: 24.1, white: 11.6 },
    { type: 'Public Event', black: 28.9, white: 13.4 }
  ];

  // Police killing data by race
  const policeKillingsData = [
    { name: 'Black Americans', value: 28, population: 13.4, rate: 2.09, color: '#dc2626' },
    { name: 'White Americans', value: 52, population: 60.1, rate: 0.87, color: '#94a3b8' },
    { name: 'Hispanic Americans', value: 17, population: 18.5, rate: 0.92, color: '#f59e0b' },
    { name: 'Other', value: 3, population: 8.0, rate: 0.38, color: '#6b7280' }
  ];

  // Incarceration disparities
  const incarcerationData = [
    { offense: 'Drug Offenses', blackRate: 641, whiteRate: 72, ratio: 8.9 },
    { offense: 'Violent Crimes', blackRate: 549, whiteRate: 181, ratio: 3.0 },
    { offense: 'Property Crimes', blackRate: 234, whiteRate: 78, ratio: 3.0 },
    { offense: 'Public Order', blackRate: 312, whiteRate: 89, ratio: 3.5 }
  ];

  // Bias indicators in policing
  const biasIndicators = [
    {
      category: "Racial Profiling",
      description: "Higher stop rates in areas with similar crime patterns",
      impact: "Creates distrust and limits economic mobility",
      stats: "2.5x more likely to be stopped"
    },
    {
      category: "Search Disparities", 
      description: "More searches despite lower contraband recovery rates",
      impact: "Perpetuates stereotypes and harassment",
      stats: "1.8x more searches, 30% less contraband found"
    },
    {
      category: "Use of Force",
      description: "Disproportionate use of non-fatal and fatal force",
      impact: "Physical harm and community trauma",
      stats: "2.5x more likely to experience force"
    },
    {
      category: "Arrest Patterns",
      description: "Higher arrest rates for discretionary offenses",
      impact: "Criminal records limit employment opportunities",
      stats: "3.7x higher arrest rate for marijuana"
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <Card className="bg-red-50 border-red-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-800">
            <AlertTriangle className="h-6 w-6" />
            Police Discrimination Analysis
          </CardTitle>
          <CardDescription>
            Comprehensive data on systemic discrimination affecting Black Americans in policing
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-white rounded-lg border border-red-200">
              <div className="text-2xl font-bold text-red-600">2.5x</div>
              <div className="text-sm text-red-700">Higher Police Contact Rate</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg border border-red-200">
              <div className="text-2xl font-bold text-red-600">28%</div>
              <div className="text-sm text-red-700">of Police Killings (13% of Population)</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg border border-red-200">
              <div className="text-2xl font-bold text-red-600">5.1x</div>
              <div className="text-sm text-red-700">Higher Incarceration Rate</div>
            </div>
            <div className="text-center p-4 bg-white rounded-lg border border-red-200">
              <div className="text-2xl font-bold text-red-600">$35B</div>
              <div className="text-sm text-red-700">Annual Economic Impact</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Traffic Stop Disparities */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-blue-600" />
            Traffic Stop and Search Disparities
          </CardTitle>
          <CardDescription>
            Racial disparities in police traffic stops, searches, and outcomes (per 1,000 encounters)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trafficStopData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis label={{ value: 'Rate per 1,000', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="blackRate" fill="#dc2626" name="Black Americans" />
                <Bar dataKey="whiteRate" fill="#94a3b8" name="White Americans" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <h4 className="font-semibold text-red-800 mb-2">Key Findings</h4>
              <ul className="text-sm text-red-700 space-y-1">
                <li>• Black drivers stopped at nearly 2x the rate</li>
                <li>• Searches 1.8x more frequent despite lower contraband rates</li>
                <li>• Arrests occur 2x more often during traffic stops</li>
              </ul>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-semibold text-blue-800 mb-2">Economic Impact</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Lost wages from arrests and court appearances</li>
                <li>• Higher insurance rates and vehicle impoundment</li>
                <li>• Criminal records limiting employment opportunities</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Use of Force Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Use of Force by Encounter Type</CardTitle>
            <CardDescription>
              Rate of force per 1,000 police encounters by race and situation type
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={useOfForceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="type" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="black" fill="#dc2626" name="Black Americans" />
                  <Bar dataKey="white" fill="#94a3b8" name="White Americans" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Police Killings by Race (2023)</CardTitle>
            <CardDescription>
              Percentage of police killings compared to population percentage
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={policeKillingsData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {policeKillingsData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Incarceration Disparities */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-purple-600" />
            Incarceration Rate Disparities by Offense Type
          </CardTitle>
          <CardDescription>
            Prison sentences per 100,000 people by race and offense category
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={incarcerationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="offense" />
                <YAxis label={{ value: 'Rate per 100K', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="blackRate" fill="#7c3aed" name="Black Americans" />
                <Bar dataKey="whiteRate" fill="#94a3b8" name="White Americans" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 p-4 bg-purple-50 border border-purple-200 rounded-lg">
            <h4 className="font-semibold text-purple-800 mb-2">Drug Offense Disparity</h4>
            <p className="text-sm text-purple-700">
              Despite similar usage rates across racial groups, Black Americans are incarcerated 
              for drug offenses at nearly 9 times the rate of White Americans, contributing 
              significantly to wealth gaps through lost wages and reduced employment opportunities.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Systemic Bias Indicators */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-orange-600" />
            Systemic Bias Indicators and Economic Impact
          </CardTitle>
          <CardDescription>
            How discrimination manifests and affects Black economic prosperity
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {biasIndicators.map((indicator, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-2">{indicator.category}</h4>
                <p className="text-sm text-gray-600 mb-3">{indicator.description}</p>
                <div className="space-y-2">
                  <div className="text-xs bg-red-50 text-red-700 p-2 rounded">
                    <strong>Impact:</strong> {indicator.impact}
                  </div>
                  <div className="text-xs bg-blue-50 text-blue-700 p-2 rounded">
                    <strong>Statistics:</strong> {indicator.stats}
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
            <h4 className="font-semibold text-green-800 mb-2">Community Investment Solution</h4>
            <p className="text-sm text-green-700">
              By investing in Black-owned businesses, legal aid organizations, and community development 
              programs, we can create economic opportunities that reduce reliance on systems with 
              documented disparities. Strong Black communities with economic power are better positioned 
              to advocate for fair treatment and systemic reform.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Call to Action */}
      <Card className="bg-gray-50 border-gray-200">
        <CardHeader>
          <CardTitle>Why Community Investment Matters</CardTitle>
          <CardDescription>
            How your investment helps address systemic issues through economic empowerment
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-white rounded-lg border">
              <h4 className="font-semibold mb-2">Economic Independence</h4>
              <p className="text-sm text-gray-600">
                Building Black wealth reduces dependency on systems with documented bias
              </p>
            </div>
            <div className="p-4 bg-white rounded-lg border">
              <h4 className="font-semibold mb-2">Community Power</h4>
              <p className="text-sm text-gray-600">
                Economic strength enables communities to advocate for fair treatment and reform
              </p>
            </div>
            <div className="p-4 bg-white rounded-lg border">
              <h4 className="font-semibold mb-2">Alternative Systems</h4>
              <p className="text-sm text-gray-600">
                Supporting Black-owned businesses creates opportunities outside biased systems
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PoliceDiscriminationData;
