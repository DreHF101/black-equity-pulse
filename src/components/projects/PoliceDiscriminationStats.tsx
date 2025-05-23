
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { AlertTriangle, Shield, Users, TrendingDown } from "lucide-react";

const PoliceDiscriminationStats = () => {
  const stopRatesData = [
    { race: "Black", rate: 12.8, year: "2023" },
    { race: "White", rate: 7.2, year: "2023" },
    { race: "Hispanic", rate: 9.1, year: "2023" },
    { race: "Asian", rate: 4.3, year: "2023" },
  ];

  const useOfForceData = [
    { year: "2019", Black: 3.2, White: 1.1, Hispanic: 2.1 },
    { year: "2020", Black: 3.4, White: 1.2, Hispanic: 2.2 },
    { year: "2021", Black: 3.1, White: 1.0, Hispanic: 2.0 },
    { year: "2022", Black: 2.9, White: 0.9, Hispanic: 1.9 },
    { year: "2023", Black: 2.8, White: 0.8, Hispanic: 1.8 },
  ];

  const searchRatesData = [
    { outcome: "Contraband Found", Black: 22, White: 31 },
    { outcome: "No Contraband", Black: 78, White: 69 },
  ];

  const fatalShootingsData = [
    { race: "Black", percentage: 26, color: "#ef4444" },
    { race: "White", percentage: 46, color: "#3b82f6" },
    { race: "Hispanic", percentage: 18, color: "#f97316" },
    { race: "Other", percentage: 10, color: "#6b7280" },
  ];

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-6 w-6 text-red-600" />
            Police Discrimination Against Black Americans
          </CardTitle>
          <CardDescription>
            Statistical analysis of systemic discrimination in law enforcement practices
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <Shield className="h-8 w-8 mx-auto mb-2 text-red-600" />
              <p className="text-2xl font-bold text-red-600">2.5x</p>
              <p className="text-sm text-gray-600">Higher Stop Rate</p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <Users className="h-8 w-8 mx-auto mb-2 text-orange-600" />
              <p className="text-2xl font-bold text-orange-600">3x</p>
              <p className="text-sm text-gray-600">More Likely to be Searched</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <TrendingDown className="h-8 w-8 mx-auto mb-2 text-purple-600" />
              <p className="text-2xl font-bold text-purple-600">22%</p>
              <p className="text-sm text-gray-600">Lower Contraband Hit Rate</p>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <AlertTriangle className="h-8 w-8 mx-auto mb-2 text-red-600" />
              <p className="text-2xl font-bold text-red-600">26%</p>
              <p className="text-sm text-gray-600">Of Fatal Police Shootings</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Police Stop Rates by Race (2023)</CardTitle>
            <CardDescription>
              Per 100 people stopped by police annually
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={stopRatesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="race" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value}%`, "Stop Rate"]} />
                <Bar dataKey="rate" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Search Success Rates</CardTitle>
            <CardDescription>
              Percentage of searches that find contraband
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={[
                { race: "Black Americans", rate: 22 },
                { race: "White Americans", rate: 31 }
              ]}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="race" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value}%`, "Success Rate"]} />
                <Bar dataKey="rate" fill="#f97316" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Use of Force Trends</CardTitle>
            <CardDescription>
              Rate per 1,000 interactions by race (2019-2023)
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
                <Line type="monotone" dataKey="Black" stroke="#ef4444" strokeWidth={3} />
                <Line type="monotone" dataKey="White" stroke="#3b82f6" strokeWidth={3} />
                <Line type="monotone" dataKey="Hispanic" stroke="#f97316" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Fatal Police Shootings by Race</CardTitle>
            <CardDescription>
              Percentage distribution (despite Black Americans being 13% of population)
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

      <Card>
        <CardHeader>
          <CardTitle>Key Findings on Police Discrimination</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-4 text-red-600">1. Racial Profiling & Disproportionate Stops</h3>
              <ul className="space-y-2 text-sm">
                <li>• Black individuals are 2.5x more likely to be stopped by police</li>
                <li>• Higher rates of traffic stops for minor infractions</li>
                <li>• Pedestrian stops without clear probable cause</li>
                <li>• Disparities persist even controlling for crime rates</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4 text-orange-600">2. Disproportionate Searches & Arrests</h3>
              <ul className="space-y-2 text-sm">
                <li>• Black people 3x more likely to be searched</li>
                <li>• White searches more likely to yield contraband (31% vs 22%)</li>
                <li>• Higher arrest rates for similar offenses</li>
                <li>• Drug offense arrests despite similar usage rates</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4 text-purple-600">3. Use of Force & Violence</h3>
              <ul className="space-y-2 text-sm">
                <li>• 3x higher likelihood of force being used</li>
                <li>• Disproportionate fatal shootings (26% vs 13% of population)</li>
                <li>• Higher rates even when unarmed</li>
                <li>• Excessive force in non-violent situations</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4 text-blue-600">4. Systemic Issues & Solutions</h3>
              <ul className="space-y-2 text-sm">
                <li>• Implicit bias training programs needed</li>
                <li>• Enhanced accountability measures</li>
                <li>• Community policing initiatives</li>
                <li>• Data transparency and regular audits</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-green-50">
        <CardHeader>
          <CardTitle className="text-green-800">Taking Action</CardTitle>
          <CardDescription>
            How our community investment platform addresses systemic inequalities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <h4 className="font-semibold mb-2">Economic Empowerment</h4>
              <p className="text-sm text-gray-600">
                Building wealth within Black communities to increase political and social influence
              </p>
            </div>
            <div className="text-center">
              <h4 className="font-semibold mb-2">Data-Driven Advocacy</h4>
              <p className="text-sm text-gray-600">
                Using statistics to advocate for policy reform and accountability measures
              </p>
            </div>
            <div className="text-center">
              <h4 className="font-semibold mb-2">Community Investment</h4>
              <p className="text-sm text-gray-600">
                Funding legal aid, civil rights organizations, and community oversight programs
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PoliceDiscriminationStats;
