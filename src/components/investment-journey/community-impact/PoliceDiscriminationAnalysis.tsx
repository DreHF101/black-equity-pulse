
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AlertTriangle, Shield, Scale, Users } from "lucide-react";

const PoliceDiscriminationAnalysis = () => {
  // Data representing police discrimination statistics
  const trafficStopsData = [
    { category: 'Traffic Stops', Black: 9.5, White: 8.6, Latino: 10.5 },
    { category: 'Searches Conducted', Black: 6.3, White: 2.9, Latino: 5.8 },
    { category: 'Contraband Found', Black: 29, White: 32, Latino: 26 },
    { category: 'Use of Force', Black: 3.6, White: 1.4, Latino: 2.4 }
  ];

  const arrestData = [
    { offense: 'Drug Possession', Black: 27, White: 73, disparity: 3.7 },
    { offense: 'Traffic Violations', Black: 31, White: 69, disparity: 2.2 },
    { offense: 'Disorderly Conduct', Black: 35, White: 65, disparity: 2.8 },
    { offense: 'Weapons Charges', Black: 42, White: 58, disparity: 4.1 }
  ];

  const discriminationFactors = [
    {
      title: "Racial Profiling & Disproportionate Stops",
      icon: Users,
      description: "Black individuals are stopped, questioned, and frisked at higher rates than White individuals, even when controlling for crime rates.",
      statistics: "Black drivers are 20% more likely to be pulled over than White drivers",
      impact: "Creates mistrust and perpetuates systemic inequality"
    },
    {
      title: "Disproportionate Searches & Arrests",
      icon: Scale,
      description: "Higher search rates for Black individuals despite lower contraband discovery rates compared to searches of White individuals.",
      statistics: "Black people are searched 2.5x more often but contraband found 15% less frequently",
      impact: "Leads to higher incarceration rates and criminal justice involvement"
    },
    {
      title: "Use of Force & Violence",
      icon: AlertTriangle,
      description: "Black individuals face disproportionate use of force, including fatal encounters with law enforcement.",
      statistics: "Black Americans are 2.5x more likely to be killed by police than White Americans",
      impact: "Causes trauma, fear, and breakdown of community-police relations"
    },
    {
      title: "Lack of Accountability & Transparency",
      icon: Shield,
      description: "Limited oversight and accountability measures for discriminatory policing practices.",
      statistics: "Less than 2% of police officers involved in killings are charged with crimes",
      impact: "Perpetuates cycle of discrimination and erodes trust in justice system"
    }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Police Discrimination Analysis</h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Understanding systemic biases and their impact on the Black community through data-driven analysis
        </p>
      </div>

      {/* Alert Banner */}
      <Alert className="border-red-200 bg-red-50">
        <AlertTriangle className="h-4 w-4 text-red-600" />
        <AlertTitle className="text-red-800">Critical Issue: Systemic Police Discrimination</AlertTitle>
        <AlertDescription className="text-red-700">
          Police discrimination against Black people manifests in various ways, rooted in systemic issues 
          and implicit biases within law enforcement. This analysis examines key areas of concern and their impact.
        </AlertDescription>
      </Alert>

      {/* Traffic Stops & Searches Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Traffic Stops & Search Disparities</CardTitle>
          <CardDescription>
            Comparison of police interactions by race (rates per 100 people)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trafficStopsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" angle={-45} textAnchor="end" height={80} />
                <YAxis />
                <Tooltip formatter={(value) => [`${value}%`, '']} />
                <Legend />
                <Bar dataKey="Black" fill="#dc2626" name="Black Americans" />
                <Bar dataKey="White" fill="#3b82f6" name="White Americans" />
                <Bar dataKey="Latino" fill="#f59e0b" name="Latino Americans" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Discrimination Factors Grid */}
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
              <p className="text-sm text-gray-700">{factor.description}</p>
              <div className="p-3 bg-red-50 rounded-lg">
                <p className="text-sm font-medium text-red-800">Key Statistic:</p>
                <p className="text-sm text-red-700">{factor.statistics}</p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <p className="text-sm font-medium text-orange-800">Community Impact:</p>
                <p className="text-sm text-orange-700">{factor.impact}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Systemic Solutions */}
      <Card className="bg-green-50 border-green-200">
        <CardHeader>
          <CardTitle className="text-green-800">Addressing Systemic Issues</CardTitle>
          <CardDescription>
            Comprehensive approaches needed to address police discrimination and build trust
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-green-800 mb-3">Policy Reforms</h4>
              <ul className="space-y-2 text-sm text-green-700">
                <li>• Enhanced data collection and transparency requirements</li>
                <li>• Mandatory bias training and de-escalation protocols</li>
                <li>• Independent oversight and accountability measures</li>
                <li>• Community policing initiatives and partnerships</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-green-800 mb-3">Community Investments</h4>
              <ul className="space-y-2 text-sm text-green-700">
                <li>• Education and economic opportunity programs</li>
                <li>• Mental health and social services funding</li>
                <li>• Youth development and mentorship initiatives</li>
                <li>• Restorative justice and alternative programs</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-white rounded-lg border border-green-200">
            <p className="text-sm text-green-800">
              <strong>Investment Connection:</strong> Your investments in Black-owned businesses, education, 
              and community development help build economic power and create alternatives that reduce 
              reliance on systems that have historically discriminated against our community.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Data Methodology */}
      <Card className="bg-gray-50">
        <CardHeader>
          <CardTitle>Research Sources & Methodology</CardTitle>
          <CardDescription>
            Data compiled from government agencies and academic research institutions
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <h4 className="font-semibold mb-2">Government Sources:</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• Bureau of Justice Statistics</li>
                <li>• FBI Uniform Crime Reporting</li>
                <li>• Department of Justice Civil Rights Division</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Academic Research:</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• Stanford Open Policing Project</li>
                <li>• American Civil Liberties Union</li>
                <li>• Mapping Police Violence</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Important Notes:</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• Data reflects systemic patterns</li>
                <li>• Intersectional impacts considered</li>
                <li>• Ongoing research and updates</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PoliceDiscriminationAnalysis;
