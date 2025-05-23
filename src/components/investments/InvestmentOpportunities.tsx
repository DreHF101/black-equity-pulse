
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { ArrowRight, DollarSign, TrendingUp, BriefcaseBusiness } from "lucide-react";
import { Link } from "react-router-dom";

const InvestmentOpportunities = () => {
  const sectors = [
    { name: "Tech Startups", value: 35, color: "#16a34a" },
    { name: "Real Estate", value: 25, color: "#2563eb" },
    { name: "Community Businesses", value: 20, color: "#9333ea" },
    { name: "Education", value: 12, color: "#ea580c" },
    { name: "Health & Wellness", value: 8, color: "#f97316" },
  ];

  const opportunities = [
    {
      id: 1,
      title: "Black-Owned Tech Accelerator",
      description: "Investment opportunity in a tech accelerator focused on Black entrepreneurs in emerging markets.",
      minInvestment: "$500",
      projectedReturn: "8-12% annually",
      category: "Tech",
      icon: <TrendingUp className="h-10 w-10 text-green-600" />,
    },
    {
      id: 2,
      title: "Community Real Estate Fund",
      description: "Investment in affordable housing and commercial real estate in historically Black neighborhoods.",
      minInvestment: "$1,000",
      projectedReturn: "6-9% annually",
      category: "Real Estate",
      icon: <DollarSign className="h-10 w-10 text-green-600" />,
    },
    {
      id: 3,
      title: "Black Business Expansion Fund",
      description: "Support the growth of established Black-owned businesses with proven revenue models.",
      minInvestment: "$250",
      projectedReturn: "7-11% annually",
      category: "Business",
      icon: <BriefcaseBusiness className="h-10 w-10 text-green-600" />,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Investment Sectors</CardTitle>
            <CardDescription>
              Breakdown of investment opportunities by sector
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sectors}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  fill="#8884d8"
                  paddingAngle={2}
                  dataKey="value"
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                >
                  {sectors.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, "Allocation"]} />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Why Invest</CardTitle>
            <CardDescription>
              Benefits of strategic investments in the Black community
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <div className="bg-green-100 rounded-full p-1 mt-1">
                  <svg className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <strong className="font-medium">Community Impact:</strong> Direct investment in Black communities creates jobs and builds infrastructure.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-green-100 rounded-full p-1 mt-1">
                  <svg className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <strong className="font-medium">Wealth Circulation:</strong> Keeps wealth within the Black community, strengthening local economies.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-green-100 rounded-full p-1 mt-1">
                  <svg className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <strong className="font-medium">Competitive Returns:</strong> Many Black-owned businesses in growth sectors offer strong investment potential.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-green-100 rounded-full p-1 mt-1">
                  <svg className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <strong className="font-medium">Social Responsibility:</strong> Address historical inequities through strategic capital deployment.
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-green-100 rounded-full p-1 mt-1">
                  <svg className="h-4 w-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <strong className="font-medium">Portfolio Diversity:</strong> Access to unique market opportunities and diversification benefits.
                </div>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-6">Featured Investment Opportunities</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {opportunities.map((opportunity) => (
          <Card key={opportunity.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle>{opportunity.title}</CardTitle>
                <div>{opportunity.icon}</div>
              </div>
              <CardDescription>{opportunity.category}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">{opportunity.description}</p>
              
              <div className="mt-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Minimum Investment:</span>
                  <span className="font-medium">{opportunity.minInvestment}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">Projected Return:</span>
                  <span className="font-medium">{opportunity.projectedReturn}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full flex justify-between items-center" asChild>
                <Link to={`/investments/invest-now?projectId=${opportunity.id}&projectName=${encodeURIComponent(opportunity.title)}`}>
                  <span>View Details</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Button className="bg-green-700 hover:bg-green-800" asChild>
          <Link to="/investments/all">
            View All Investment Opportunities
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default InvestmentOpportunities;
