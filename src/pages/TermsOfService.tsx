
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Shield, Users, Scale, FileText, AlertTriangle, CheckCircle } from "lucide-react";

const TermsOfService = () => {
  const lastUpdated = "December 24, 2024";
  
  const communityStatsData = [
    { category: "Active Users", count: 15400, change: "+12%" },
    { category: "Investment Projects", count: 127, change: "+25%" },
    { category: "Community Posts", count: 8250, change: "+18%" },
    { category: "Educational Resources", count: 342, change: "+8%" },
  ];

  const userTypeData = [
    { name: "Individual Investors", value: 68, color: "#22c55e" },
    { name: "Organizations", value: 22, color: "#3b82f6" },
    { name: "Educational Institutions", value: 10, color: "#8b5cf6" },
  ];

  const complianceData = [
    { requirement: "Financial Data Protection", status: "Compliant", score: 98 },
    { requirement: "User Privacy Standards", status: "Compliant", score: 96 },
    { requirement: "Investment Disclosure", status: "Compliant", score: 100 },
    { requirement: "Community Guidelines", status: "Compliant", score: 94 },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
          <p className="text-xl text-gray-600 mb-2">
            Building Wealth, Empowering Communities, Protecting Rights
          </p>
          <Badge variant="secondary" className="mb-4">
            Last Updated: {lastUpdated}
          </Badge>
        </div>

        {/* Platform Statistics */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-6 w-6 text-green-600" />
              Platform Community Overview
            </CardTitle>
            <CardDescription>
              Our growing community committed to closing the Black-White wealth gap
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold mb-4">Community Growth</h4>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={communityStatsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" angle={-45} textAnchor="end" height={100} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#22c55e" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div>
                <h4 className="font-semibold mb-4">User Distribution</h4>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={userTypeData}
                      cx="50%"
                      cy="50%"
                      outerRadius={60}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {userTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content Tabs */}
        <Tabs defaultValue="agreement" className="mb-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="agreement">User Agreement</TabsTrigger>
            <TabsTrigger value="investment">Investment Terms</TabsTrigger>
            <TabsTrigger value="community">Community Rules</TabsTrigger>
            <TabsTrigger value="compliance">Compliance</TabsTrigger>
          </TabsList>

          <TabsContent value="agreement">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-6 w-6 text-blue-600" />
                  User Agreement & Platform Access
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <Alert>
                  <Shield className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Our Mission:</strong> Black Equity Pulse is dedicated to empowering the Black community 
                    through data-driven insights, investment opportunities, and wealth-building resources. 
                    By using our platform, you join our movement to close the racial wealth gap by 2040.
                  </AlertDescription>
                </Alert>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">1. Acceptance of Terms</h3>
                  <p>
                    By accessing and using Black Equity Pulse ("the Platform"), you accept and agree to be bound 
                    by these Terms of Service. Our platform is designed to provide statistical insights, 
                    investment opportunities, and educational resources specifically focused on addressing 
                    systemic inequalities affecting the Black community.
                  </p>

                  <h3 className="text-xl font-semibold">2. Platform Purpose</h3>
                  <p>
                    Black Equity Pulse exists to:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Provide transparent, data-driven analysis of the Black-White wealth gap</li>
                    <li>Facilitate investment opportunities within the Black community</li>
                    <li>Offer educational resources for financial literacy and wealth building</li>
                    <li>Create a forum for community discussion and knowledge sharing</li>
                    <li>Track progress toward our 2040 wealth gap closure goal</li>
                  </ul>

                  <h3 className="text-xl font-semibold">3. User Responsibilities</h3>
                  <p>Users agree to:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Provide accurate information when registering and using the platform</li>
                    <li>Respect community guidelines and maintain constructive dialogue</li>
                    <li>Use platform resources responsibly and for their intended purpose</li>
                    <li>Report any violations or concerns to platform moderators</li>
                    <li>Contribute positively to our mission of wealth equity</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="investment">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Scale className="h-6 w-6 text-green-600" />
                  Investment Terms & Disclaimers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <Alert className="border-yellow-200 bg-yellow-50">
                  <AlertTriangle className="h-4 w-4 text-yellow-600" />
                  <AlertDescription className="text-yellow-800">
                    <strong>Important Investment Notice:</strong> All investments carry risk. 
                    Past performance does not guarantee future results. Please invest responsibly.
                  </AlertDescription>
                </Alert>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">Investment Opportunities</h3>
                  <p>
                    Our platform facilitates connections between investors and Black-owned businesses, 
                    community development projects, and educational initiatives. We provide:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Vetted investment opportunities focusing on community impact</li>
                    <li>Transparent reporting on project progress and financial performance</li>
                    <li>Educational resources about investment strategies and risk management</li>
                    <li>Community-driven due diligence and peer reviews</li>
                  </ul>

                  <h3 className="text-xl font-semibold">Risk Disclosure</h3>
                  <p>
                    All investments presented on our platform involve risk, including the potential 
                    loss of principal. Users should:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Conduct their own research and due diligence</li>
                    <li>Consider their financial situation and risk tolerance</li>
                    <li>Diversify their investment portfolio</li>
                    <li>Seek professional financial advice when appropriate</li>
                  </ul>

                  <h3 className="text-xl font-semibold">Platform Role</h3>
                  <p>
                    Black Equity Pulse serves as a facilitator and information provider. We do not:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Provide personalized investment advice</li>
                    <li>Guarantee investment returns or outcomes</li>
                    <li>Act as a broker-dealer or investment advisor</li>
                    <li>Handle direct investment transactions</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="community">
            <Card>
              <CardHeader>
                <CardTitle>Community Guidelines & Forum Rules</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">Community Standards</h3>
                  <p>
                    Our community is built on mutual respect, shared goals, and constructive dialogue. 
                    We expect all members to contribute positively to our mission.
                  </p>

                  <h3 className="text-xl font-semibold">Encouraged Behavior</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Share knowledge and experiences that benefit the community</li>
                    <li>Provide constructive feedback and support to fellow members</li>
                    <li>Use data and evidence to support discussions and claims</li>
                    <li>Respect diverse perspectives within the Black community</li>
                    <li>Focus on solutions that address systemic inequalities</li>
                  </ul>

                  <h3 className="text-xl font-semibold">Prohibited Conduct</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Harassment, discrimination, or hate speech</li>
                    <li>Spreading misinformation or unsubstantiated claims</li>
                    <li>Promoting get-rich-quick schemes or predatory investments</li>
                    <li>Spam, advertising unrelated products, or self-promotion</li>
                    <li>Sharing personal financial information or soliciting private investments</li>
                  </ul>

                  <h3 className="text-xl font-semibold">Moderation Process</h3>
                  <p>
                    Our moderation team reviews reported content and takes appropriate action, 
                    including warnings, temporary suspensions, or permanent bans for serious violations.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="compliance">
            <Card>
              <CardHeader>
                <CardTitle>Platform Compliance & Standards</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Compliance Area</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Score</TableHead>
                      <TableHead>Details</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {complianceData.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.requirement}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-green-600 border-green-600">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            {item.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{item.score}%</TableCell>
                        <TableCell>
                          <Button variant="outline" size="sm">View Details</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Legal Information */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Legal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-2">Limitation of Liability</h3>
                <p className="text-sm text-gray-600">
                  Black Equity Pulse shall not be liable for any indirect, incidental, special, 
                  consequential, or punitive damages arising from your use of the platform.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Governing Law</h3>
                <p className="text-sm text-gray-600">
                  These terms are governed by the laws of the United States and the state of Delaware, 
                  without regard to conflict of law principles.
                </p>
              </div>
            </div>
            
            <Separator />
            
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-4">
                For questions about these Terms of Service, please contact us at legal@blackequitypulse.com
              </p>
              <Button className="bg-green-700 hover:bg-green-800">
                Contact Legal Team
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TermsOfService;
