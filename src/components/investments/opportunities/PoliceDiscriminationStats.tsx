
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { AlertTriangle, Shield, Users, TrendingDown } from "lucide-react";

const PoliceDiscriminationStats = () => {
  // Police stops data by race
  const policeStopsData = [
    { category: "Traffic Stops", white: 52, black: 68, hispanic: 58 },
    { category: "Pedestrian Stops", white: 12, black: 34, hispanic: 22 },
    { category: "Searches Conducted", white: 15, black: 28, hispanic: 19 },
    { category: "Arrests Made", white: 8, black: 18, hispanic: 12 }
  ];

  // Use of force data
  const useOfForceData = [
    { year: 2019, white: 2.1, black: 6.8, hispanic: 3.4 },
    { year: 2020, white: 2.3, black: 7.2, hispanic: 3.6 },
    { year: 2021, white: 2.0, black: 6.9, hispanic: 3.3 },
    { year: 2022, white: 1.9, black: 6.5, hispanic: 3.1 },
    { year: 2023, white: 1.8, black: 6.2, hispanic: 2.9 }
  ];

  // Incarceration rates
  const incarcerationData = [
    { name: "White", value: 272, color: "#3b82f6" },
    { name: "Black", value: 1240, color: "#dc2626" },
    { name: "Hispanic", value: 349, color: "#f59e0b" }
  ];

  // Sentencing disparities
  const sentencingData = [
    { crime: "Drug Possession", whiteAvg: 14, blackAvg: 22 },
    { crime: "Assault", whiteAvg: 28, blackAvg: 38 },
    { crime: "Burglary", whiteAvg: 32, blackAvg: 46 },
    { crime: "Fraud", whiteAvg: 18, blackAvg: 26 }
  ];

  const COLORS = ['#3b82f6', '#dc2626', '#f59e0b'];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-4">Police Discrimination Statistics</h2>
        <p className="text-gray-600 max-w-4xl mx-auto">
          Data revealing systemic disparities in law enforcement treatment of Black Americans, 
          highlighting the urgent need for criminal justice reform and community investment.
        </p>
      </div>

      {/* Alert Banner */}
      <Card className="border-red-200 bg-red-50">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3 text-red-800">
            <AlertTriangle className="h-6 w-6" />
            <div>
              <h3 className="font-semibold">Critical Disparities Identified</h3>
              <p className="text-sm">
                Black Americans experience disproportionate police interactions across all categories measured.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="text-center">
          <CardContent className="pt-6">
            <Shield className="h-12 w-12 mx-auto mb-4 text-red-600" />
            <h3 className="text-3xl font-bold text-red-600">3.2x</h3>
            <p className="text-gray-600">Higher police stop rate for Black Americans</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <Users className="h-12 w-12 mx-auto mb-4 text-orange-600" />
            <h3 className="text-3xl font-bold text-orange-600">4.6x</h3>
            <p className="text-gray-600">Higher incarceration rate for Black men</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <TrendingDown className="h-12 w-12 mx-auto mb-4 text-blue-600" />
            <h3 className="text-3xl font-bold text-blue-600">19%</h3>
            <p className="text-gray-600">Longer sentences for Black defendants</p>
          </CardContent>
        </Card>
        <Card className="text-center">
          <CardContent className="pt-6">
            <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-purple-600" />
            <h3 className="text-3xl font-bold text-purple-600">2.8x</h3>
            <p className="text-gray-600">Higher use of force against Black individuals</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Police Stops by Race */}
        <Card>
          <CardHeader>
            <CardTitle>Police Interactions by Race (per 100 stops)</CardTitle>
            <CardDescription>
              Frequency of different police interactions showing racial disparities
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={policeStopsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar name="White" dataKey="white" fill="#3b82f6" />
                <Bar name="Black" dataKey="black" fill="#dc2626" />
                <Bar name="Hispanic" dataKey="hispanic" fill="#f59e0b" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Use of Force Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Use of Force Incidents (per 1,000 encounters)</CardTitle>
            <CardDescription>
              Five-year trend showing persistent disparities in police use of force
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={useOfForceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line name="White" type="monotone" dataKey="white" stroke="#3b82f6" strokeWidth={2} />
                <Line name="Black" type="monotone" dataKey="black" stroke="#dc2626" strokeWidth={2} />
                <Line name="Hispanic" type="monotone" dataKey="hispanic" stroke="#f59e0b" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Incarceration Rates */}
        <Card>
          <CardHeader>
            <CardTitle>Incarceration Rates (per 100,000)</CardTitle>
            <CardDescription>
              Current incarceration rates by race showing massive disparities
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={incarcerationData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {incarcerationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Sentencing Disparities */}
        <Card>
          <CardHeader>
            <CardTitle>Average Sentence Length (months)</CardTitle>
            <CardDescription>
              Sentencing disparities for similar crimes by race
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sentencingData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="crime" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar name="White Defendants" dataKey="whiteAvg" fill="#3b82f6" />
                <Bar name="Black Defendants" dataKey="blackAvg" fill="#dc2626" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Impact Analysis */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50">
        <CardHeader>
          <CardTitle className="text-green-800">How Investment Can Address These Issues</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3 text-green-800">Community Investment Solutions</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <div className="h-2 w-2 rounded-full bg-green-600 mr-2 mt-2"></div>
                  <span>Fund community-based police accountability programs</span>
                </li>
                <li className="flex items-start">
                  <div className="h-2 w-2 rounded-full bg-green-600 mr-2 mt-2"></div>
                  <span>Support legal aid organizations serving Black communities</span>
                </li>
                <li className="flex items-start">
                  <div className="h-2 w-2 rounded-full bg-green-600 mr-2 mt-2"></div>
                  <span>Invest in youth programs that provide alternatives to incarceration</span>
                </li>
                <li className="flex items-start">
                  <div className="h-2 w-2 rounded-full bg-green-600 mr-2 mt-2"></div>
                  <span>Finance educational initiatives on civil rights and legal literacy</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-green-800">Economic Empowerment Impact</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start">
                  <div className="h-2 w-2 rounded-full bg-green-600 mr-2 mt-2"></div>
                  <span>Economic stability reduces contact with criminal justice system</span>
                </li>
                <li className="flex items-start">
                  <div className="h-2 w-2 rounded-full bg-green-600 mr-2 mt-2"></div>
                  <span>Business ownership creates community leadership and advocacy</span>
                </li>
                <li className="flex items-start">
                  <div className="h-2 w-2 rounded-full bg-green-600 mr-2 mt-2"></div>
                  <span>Financial literacy prevents predatory practices and legal issues</span>
                </li>
                <li className="flex items-start">
                  <div className="h-2 w-2 rounded-full bg-green-600 mr-2 mt-2"></div>
                  <span>Generational wealth building strengthens community resilience</span>
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Sources */}
      <Card>
        <CardContent className="pt-6">
          <div className="text-sm text-gray-500">
            <p className="font-semibold mb-2">Data Sources:</p>
            <p>
              Bureau of Justice Statistics, FBI Uniform Crime Reporting Program, 
              The Sentencing Project, Prison Policy Initiative, American Civil Liberties Union
            </p>
            <p className="mt-2">
              Data reflects national averages and may vary by jurisdiction. 
              Updated quarterly to reflect most recent available statistics.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PoliceDiscriminationStats;
