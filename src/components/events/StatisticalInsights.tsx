
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from "recharts";

const StatisticalInsights = () => {
  // Sample wealth gap data for context in events
  const wealthGapData = [
    { year: 2000, white: 121000, black: 11000 },
    { year: 2010, white: 139000, black: 12000 },
    { year: 2020, white: 184000, black: 23000 },
    { year: 2023, white: 206000, black: 24700 },
  ];

  // Sample educational attainment data
  const educationData = [
    { 
      name: "Less than High School", 
      "Black": 13.5, 
      "White": 6.8 
    },
    { 
      name: "High School", 
      "Black": 31.2, 
      "White": 27.5 
    },
    { 
      name: "Some College", 
      "Black": 26.8, 
      "White": 17.7 
    },
    { 
      name: "Associate's", 
      "Black": 10.2, 
      "White": 10.8 
    },
    { 
      name: "Bachelor's", 
      "Black": 13.4, 
      "White": 23.5 
    },
    { 
      name: "Advanced", 
      "Black": 4.9, 
      "White": 13.7 
    },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Statistical Context for Our Events</h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          These statistics highlight the systemic inequalities our educational workshops and investment 
          programs aim to address. Our events are designed to provide actionable strategies for 
          economic empowerment within the Black community.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Median Household Wealth Gap</CardTitle>
            <CardDescription>
              The persistent wealth gap between White and Black households informs our 
              wealth-building and investment education programs
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={wealthGapData}
                margin={{ top: 5, right: 30, left: 20, bottom: 25 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, "Median Wealth"]} />
                <Legend />
                <Bar name="White Households" dataKey="white" fill="#2563eb" />
                <Bar name="Black Households" dataKey="black" fill="#16a34a" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Educational Attainment by Race</CardTitle>
            <CardDescription>
              Differences in educational attainment highlight the need for focused 
              educational programs and mentorship opportunities
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={educationData}
                margin={{ top: 5, right: 30, left: 20, bottom: 25 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-45} textAnchor="end" height={60} />
                <YAxis label={{ value: 'Percentage (%)', angle: -90, position: 'insideLeft' }} />
                <Tooltip formatter={(value) => [`${value}%`, ""]} />
                <Legend />
                <Bar name="Black" dataKey="Black" fill="#16a34a" />
                <Bar name="White" dataKey="White" fill="#2563eb" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="bg-green-50 border border-green-200 rounded-lg p-6 md:p-8 mt-8">
        <h3 className="text-xl font-bold text-green-800 mb-3">
          How Our Events Address These Disparities
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <h4 className="font-semibold text-green-700 mb-2">Financial Education</h4>
            <p className="text-gray-600">
              Workshops that teach fundamental financial concepts, budgeting, credit management, 
              and long-term financial planning strategies.
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <h4 className="font-semibold text-green-700 mb-2">Investment Opportunities</h4>
            <p className="text-gray-600">
              Sessions that provide access to investment knowledge, community-based investment 
              vehicles, and strategies for building generational wealth.
            </p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm">
            <h4 className="font-semibold text-green-700 mb-2">Professional Development</h4>
            <p className="text-gray-600">
              Events focused on career advancement, entrepreneurship, and building professional 
              networks to close income and wealth gaps.
            </p>
          </div>
        </div>
        <p className="text-gray-700">
          By participating in our events, you'll gain practical knowledge and tools to navigate financial systems, 
          create investment strategies, and build pathways to economic empowerment for yourself and the broader 
          Black community.
        </p>
      </div>
    </div>
  );
};

export default StatisticalInsights;
