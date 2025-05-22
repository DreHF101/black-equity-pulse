
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const EquityInitiatives = () => {
  const businessFundingData = [
    { year: 2018, blackOwned: 1.2, overall: 6.4 },
    { year: 2019, blackOwned: 1.3, overall: 7.1 },
    { year: 2020, blackOwned: 1.0, overall: 5.8 },
    { year: 2021, blackOwned: 1.8, overall: 9.2 },
    { year: 2022, blackOwned: 2.2, overall: 10.1 },
    { year: 2023, blackOwned: 2.7, overall: 11.5 },
  ];

  const equityInitiatives = [
    {
      id: 1,
      title: "Black Business Investment Fund",
      description: "A dedicated fund providing equity investments and low-interest loans to Black-owned businesses.",
      goal: "Increase access to capital for Black entrepreneurs",
      impact: "Funded 120+ businesses with $15M in investments",
    },
    {
      id: 2,
      title: "Home Ownership Acceleration Program",
      description: "Down payment assistance and favorable mortgage terms for first-time Black homebuyers.",
      goal: "Increase Black homeownership rates",
      impact: "Helped 250+ families purchase their first homes",
    },
    {
      id: 3,
      title: "Financial Institutions Partnership",
      description: "Partnerships with banks and credit unions to address discriminatory lending practices.",
      goal: "Reform lending policies and practices",
      impact: "Partnered with 8 major financial institutions",
    },
    {
      id: 4,
      title: "Community Development Corporations",
      description: "Support for CDCs focused on developing Black neighborhoods without displacement.",
      goal: "Revitalize communities while preserving affordability",
      impact: "Active in 15 communities across 6 major cities",
    },
    {
      id: 5,
      title: "Youth Investment Program",
      description: "Investment accounts and financial education for Black youth from birth to adulthood.",
      goal: "Build generational wealth from an early age",
      impact: "Established accounts for 5,000+ children",
    },
    {
      id: 6,
      title: "Supplier Diversity Initiative",
      description: "Connecting Black-owned businesses with corporate and government procurement opportunities.",
      goal: "Increase B2B opportunities for Black businesses",
      impact: "Facilitated $28M in contracts for Black-owned businesses",
    },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-2xl font-bold mb-6">Equity Investment Initiatives</h2>
        <p className="text-gray-600 mb-8">
          Strategic initiatives designed to address systemic economic disparities and create 
          pathways to wealth building within the Black community.
        </p>
      </div>

      <Card className="shadow-md">
        <CardHeader>
          <CardTitle>Venture Capital Funding to Black-Owned Businesses vs. Overall</CardTitle>
          <CardDescription>
            Percentage of total VC funding (in billions USD)
          </CardDescription>
        </CardHeader>
        <CardContent className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={businessFundingData}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${value}B`, "Funding"]} />
              <Legend />
              <Bar name="Black-Owned Businesses" dataKey="blackOwned" fill="#16a34a" />
              <Bar name="Overall VC Funding" dataKey="overall" fill="#2563eb" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="mt-12">
        <h3 className="text-xl font-bold mb-8">Our Key Initiatives</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {equityInitiatives.map((initiative) => (
            <Card key={initiative.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-lg">{initiative.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{initiative.description}</p>
                
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-gray-500">Goal:</span>
                    <div className="text-sm">{initiative.goal}</div>
                  </div>
                  
                  <div>
                    <span className="text-sm font-medium text-gray-500">Impact:</span>
                    <div className="text-sm">{initiative.impact}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        <div className="bg-green-50 p-6 rounded-lg border border-green-200">
          <h3 className="text-lg font-bold text-green-800 mb-4">Our Approach to Equity</h3>
          <p className="text-gray-700 mb-4">
            Our equity initiatives are designed to address historical disparities by:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-gray-700">
            <li>Directing capital to underserved communities and entrepreneurs</li>
            <li>Creating pathways to asset ownership and wealth accumulation</li>
            <li>Reforming discriminatory financial practices and policies</li>
            <li>Building financial knowledge and capabilities from an early age</li>
            <li>Supporting community-led economic development</li>
          </ul>
        </div>
        
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <h3 className="text-lg font-bold mb-4">Get Involved</h3>
          <p className="text-gray-700 mb-6">
            There are multiple ways to participate in our equity initiatives:
          </p>
          <div className="space-y-4">
            <Button className="w-full bg-green-700 hover:bg-green-800">
              Become an Investor
            </Button>
            <Button variant="outline" className="w-full">
              Apply for Investment
            </Button>
            <Button variant="outline" className="w-full">
              Partner With Us
            </Button>
          </div>
        </div>
      </div>

      <div className="text-center mt-16 px-4">
        <h3 className="text-2xl font-bold mb-4">Join Our Mission</h3>
        <p className="text-gray-600 max-w-3xl mx-auto mb-8">
          Together, we can close the racial wealth gap and create a more equitable economic future. 
          Join our community of investors, entrepreneurs, and advocates working toward lasting change.
        </p>
        <Button className="text-lg px-8 py-6 bg-green-700 hover:bg-green-800">
          Start Your Investment Journey
        </Button>
      </div>
    </div>
  );
};

export default EquityInitiatives;
