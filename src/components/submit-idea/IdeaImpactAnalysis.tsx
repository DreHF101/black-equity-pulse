
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Target, TrendingUp, Users, Lightbulb } from "lucide-react";

const IdeaImpactAnalysis = () => {
  const categoryImpact = [
    { category: "Wealth Building", ideas: 67, funded: 45, impact: 8.2 },
    { category: "Education", ideas: 43, funded: 32, impact: 7.8 },
    { category: "Community Dev", ideas: 38, funded: 28, impact: 7.5 },
    { category: "Technology", ideas: 34, funded: 22, impact: 8.5 },
    { category: "Healthcare", ideas: 29, funded: 18, impact: 7.1 },
    { category: "Justice Reform", ideas: 25, funded: 19, impact: 8.9 },
  ];

  const fundingDistribution = [
    { range: "$1K-$10K", count: 45, color: "#10b981" },
    { range: "$10K-$50K", count: 32, color: "#3b82f6" },
    { range: "$50K-$100K", count: 18, color: "#f59e0b" },
    { range: "$100K-$500K", count: 12, color: "#ef4444" },
    { range: "$500K+", count: 8, color: "#8b5cf6" },
  ];

  const successMetrics = [
    { metric: "Job Creation", value: 1247, target: 2000, progress: 62 },
    { metric: "Wealth Generated", value: 2100000, target: 5000000, progress: 42 },
    { metric: "Businesses Funded", value: 89, target: 150, progress: 59 },
    { metric: "Community Reach", value: 15600, target: 25000, progress: 62 },
  ];

  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-6 w-6 text-green-600" />
            Community Ideas Impact Analysis
          </CardTitle>
          <CardDescription>
            Measuring the revolutionary impact of community-submitted ideas on wealth building
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <Lightbulb className="h-8 w-8 mx-auto mb-2 text-green-600" />
              <p className="text-2xl font-bold text-green-600">247</p>
              <p className="text-sm text-gray-600">Total Ideas</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <TrendingUp className="h-8 w-8 mx-auto mb-2 text-blue-600" />
              <p className="text-2xl font-bold text-blue-600">164</p>
              <p className="text-sm text-gray-600">Ideas Funded</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <Users className="h-8 w-8 mx-auto mb-2 text-purple-600" />
              <p className="text-2xl font-bold text-purple-600">66%</p>
              <p className="text-sm text-gray-600">Success Rate</p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <Target className="h-8 w-8 mx-auto mb-2 text-orange-600" />
              <p className="text-2xl font-bold text-orange-600">8.1</p>
              <p className="text-sm text-gray-600">Avg Impact Score</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Ideas by Category & Impact</CardTitle>
            <CardDescription>
              Number of ideas, funding success, and community impact scores
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryImpact}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" angle={-45} textAnchor="end" height={100} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="ideas" fill="#3b82f6" name="Ideas Submitted" />
                <Bar dataKey="funded" fill="#10b981" name="Ideas Funded" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Funding Distribution</CardTitle>
            <CardDescription>
              Number of projects by funding range
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={fundingDistribution}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="count"
                  label={({ range, count }) => `${range}: ${count}`}
                >
                  {fundingDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Success Metrics Progress</CardTitle>
            <CardDescription>
              Our progress toward 2040 wealth gap goals through community ideas
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {successMetrics.map((metric) => (
                <div key={metric.metric} className="space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">{metric.metric}</span>
                    <span className="text-sm text-gray-600">
                      {metric.metric === "Wealth Generated" 
                        ? `$${(metric.value / 1000000).toFixed(1)}M / $${(metric.target / 1000000)}M`
                        : `${metric.value.toLocaleString()} / ${metric.target.toLocaleString()}`
                      }
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-green-600 h-3 rounded-full transition-all duration-300"
                      style={{ width: `${metric.progress}%` }}
                    ></div>
                  </div>
                  <div className="text-right text-sm text-gray-600">{metric.progress}% complete</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-blue-50">
        <CardHeader>
          <CardTitle className="text-blue-800">Top Performing Idea Categories</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-blue-700 mb-2">🏆 Justice Reform (8.9 Impact)</h4>
              <p className="text-sm text-gray-700">
                Legal aid, police accountability, and criminal justice reform initiatives 
                showing highest community impact scores.
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-blue-700 mb-2">💻 Technology (8.5 Impact)</h4>
              <p className="text-sm text-gray-700">
                Fintech, data platforms, and digital tools for wealth building 
                and community empowerment.
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-blue-700 mb-2">💰 Wealth Building (8.2 Impact)</h4>
              <p className="text-sm text-gray-700">
                Investment funds, business incubators, and financial services 
                designed for the Black community.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gray-900 text-white">
        <CardHeader>
          <CardTitle>Ready to Submit Your Revolutionary Idea?</CardTitle>
          <CardDescription className="text-gray-300">
            Join the movement to close the wealth gap by 2040
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3">Why Submit Your Idea?</h4>
              <ul className="space-y-2 text-sm">
                <li>• Access funding from $1K to $1M+</li>
                <li>• Connect with mentors and investors</li>
                <li>• Join a community of 15,000+ members</li>
                <li>• Get statistical data and analytics support</li>
                <li>• Make measurable impact on wealth gap</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">What We're Looking For:</h4>
              <ul className="space-y-2 text-sm">
                <li>• Ideas that build wealth within our community</li>
                <li>• Data-driven solutions to systemic problems</li>
                <li>• Educational and empowerment initiatives</li>
                <li>• Technology platforms for community benefit</li>
                <li>• Reform and advocacy projects</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default IdeaImpactAnalysis;
