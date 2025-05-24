
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { Shield, Eye, Lock, Database, Globe, UserCheck, AlertTriangle, Download } from "lucide-react";

const PrivacyPolicy = () => {
  const lastUpdated = "December 24, 2024";
  
  const dataUsageStats = [
    { category: "Essential Operations", percentage: 45, description: "Platform functionality" },
    { category: "Analytics", percentage: 25, description: "Usage improvement" },
    { category: "Community Features", percentage: 20, description: "Forum and discussions" },
    { category: "Security", percentage: 10, description: "Fraud prevention" },
  ];

  const securityMetrics = [
    { month: "Jul", incidents: 0, resolved: 0 },
    { month: "Aug", incidents: 1, resolved: 1 },
    { month: "Sep", incidents: 0, resolved: 0 },
    { month: "Oct", incidents: 2, resolved: 2 },
    { month: "Nov", incidents: 0, resolved: 0 },
    { month: "Dec", incidents: 1, resolved: 1 },
  ];

  const dataRetentionPolicies = [
    { dataType: "User Account Information", retention: "Account lifetime + 7 years", purpose: "Legal compliance" },
    { dataType: "Investment Data", retention: "10 years", purpose: "Financial records" },
    { dataType: "Forum Posts", retention: "Indefinite (community value)", purpose: "Knowledge preservation" },
    { dataType: "Analytics Data", retention: "2 years", purpose: "Platform improvement" },
    { dataType: "Support Communications", retention: "3 years", purpose: "Service improvement" },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl text-gray-600 mb-2">
            Protecting Your Data While Building Community Wealth
          </p>
          <Badge variant="secondary" className="mb-4">
            Last Updated: {lastUpdated}
          </Badge>
        </div>

        {/* Privacy Overview */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-blue-600" />
              Privacy at Black Equity Pulse
            </CardTitle>
            <CardDescription>
              We are committed to protecting your privacy while empowering the Black community through data and investment opportunities.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Alert className="mb-6">
              <UserCheck className="h-4 w-4" />
              <AlertDescription>
                <strong>Our Commitment:</strong> Your personal information is never sold to third parties. 
                We use data solely to advance our mission of closing the racial wealth gap and improving 
                platform services for our community.
              </AlertDescription>
            </Alert>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold mb-4">How We Use Your Data</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={dataUsageStats} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="category" type="category" width={100} />
                    <Tooltip 
                      formatter={(value, name, props) => [
                        `${value}%`, 
                        props.payload.description
                      ]}
                    />
                    <Bar dataKey="percentage" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div>
                <h4 className="font-semibold mb-4">Security Incident Response (Last 6 Months)</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={securityMetrics}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="incidents" stroke="#ef4444" name="Incidents" />
                    <Line type="monotone" dataKey="resolved" stroke="#22c55e" name="Resolved" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Privacy Content */}
        <Tabs defaultValue="collection" className="mb-8">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="collection">Data Collection</TabsTrigger>
            <TabsTrigger value="usage">How We Use Data</TabsTrigger>
            <TabsTrigger value="sharing">Data Sharing</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="rights">Your Rights</TabsTrigger>
          </TabsList>

          <TabsContent value="collection">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Database className="h-6 w-6 text-green-600" />
                  Information We Collect
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">Personal Information</h3>
                  <p>When you create an account or use our services, we may collect:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Account Information:</strong> Name, email address, password (encrypted)</li>
                    <li><strong>Profile Data:</strong> Investment preferences, community interests, demographic information (optional)</li>
                    <li><strong>Financial Information:</strong> Investment history, portfolio preferences (when using investment features)</li>
                    <li><strong>Communication Data:</strong> Forum posts, messages, support communications</li>
                  </ul>

                  <h3 className="text-xl font-semibold">Automatically Collected Information</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong>Usage Data:</strong> Pages visited, features used, time spent on platform</li>
                    <li><strong>Device Information:</strong> Browser type, operating system, IP address</li>
                    <li><strong>Analytics Data:</strong> User behavior patterns (anonymized when possible)</li>
                  </ul>

                  <h3 className="text-xl font-semibold">Community Contribution Data</h3>
                  <p>
                    As a platform focused on community empowerment, we collect information about 
                    your contributions to discussions, investment activities, and educational engagement 
                    to measure our collective impact on wealth gap reduction.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="usage">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="h-6 w-6 text-purple-600" />
                  How We Use Your Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">Platform Operations</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Provide and maintain platform services</li>
                    <li>Process investment-related activities and communications</li>
                    <li>Facilitate community discussions and knowledge sharing</li>
                    <li>Send important platform updates and notifications</li>
                  </ul>

                  <h3 className="text-xl font-semibold">Mission Advancement</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Track progress toward wealth gap closure goals</li>
                    <li>Generate community impact reports and statistics</li>
                    <li>Identify trends in investment and economic empowerment</li>
                    <li>Develop educational content based on community needs</li>
                  </ul>

                  <h3 className="text-xl font-semibold">Platform Improvement</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Analyze usage patterns to improve user experience</li>
                    <li>Develop new features based on community feedback</li>
                    <li>Optimize platform performance and accessibility</li>
                    <li>Conduct research on effective wealth-building strategies</li>
                  </ul>

                  <h3 className="text-xl font-semibold">Legal and Security</h3>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Comply with legal obligations and regulatory requirements</li>
                    <li>Prevent fraud and protect platform security</li>
                    <li>Enforce our Terms of Service and community guidelines</li>
                    <li>Respond to legal requests and protect user rights</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sharing">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="h-6 w-6 text-orange-600" />
                  Information Sharing & Disclosure
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <Alert className="border-green-200 bg-green-50">
                  <Shield className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    <strong>We Never Sell Your Data:</strong> Black Equity Pulse does not sell, 
                    rent, or trade personal information to third parties for marketing purposes.
                  </AlertDescription>
                </Alert>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">Limited Sharing Scenarios</h3>
                  <p>We may share information only in these specific circumstances:</p>
                  
                  <h4 className="text-lg font-medium">Service Providers</h4>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Third-party services that help operate our platform (hosting, analytics, security)</li>
                    <li>Payment processors for investment transactions (with your consent)</li>
                    <li>Email service providers for platform communications</li>
                    <li>All service providers are contractually required to protect your data</li>
                  </ul>

                  <h4 className="text-lg font-medium">Legal Requirements</h4>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Response to valid legal processes (subpoenas, court orders)</li>
                    <li>Compliance with financial regulations and reporting requirements</li>
                    <li>Protection of our rights and prevention of fraud</li>
                    <li>Emergency situations involving imminent harm</li>
                  </ul>

                  <h4 className="text-lg font-medium">Aggregated & Anonymized Data</h4>
                  <p>
                    We may share statistical information about our community's progress and 
                    investment patterns in an anonymized format to advance research on 
                    wealth gap reduction and economic empowerment.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="h-6 w-6 text-red-600" />
                  Data Security & Protection
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">Security Measures</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">Encryption</h4>
                      <p className="text-sm text-gray-600">
                        All data transmitted to and from our platform is encrypted using 
                        industry-standard TLS encryption.
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">Access Controls</h4>
                      <p className="text-sm text-gray-600">
                        Strict access controls ensure only authorized personnel can 
                        access user data on a need-to-know basis.
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">Regular Audits</h4>
                      <p className="text-sm text-gray-600">
                        We conduct regular security audits and vulnerability assessments 
                        to identify and address potential risks.
                      </p>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">Data Backup</h4>
                      <p className="text-sm text-gray-600">
                        Secure, encrypted backups ensure data availability while 
                        maintaining protection standards.
                      </p>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold">Data Retention</h3>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Data Type</TableHead>
                        <TableHead>Retention Period</TableHead>
                        <TableHead>Purpose</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {dataRetentionPolicies.map((policy, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{policy.dataType}</TableCell>
                          <TableCell>{policy.retention}</TableCell>
                          <TableCell>{policy.purpose}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rights">
            <Card>
              <CardHeader>
                <CardTitle>Your Privacy Rights & Controls</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">Your Rights</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">Access Your Data</h4>
                      <p className="text-sm text-gray-600 mb-3">
                        Request a copy of all personal information we have about you.
                      </p>
                      <Button variant="outline" size="sm">
                        <Download className="h-3 w-3 mr-1" />
                        Request Data Export
                      </Button>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">Correct Information</h4>
                      <p className="text-sm text-gray-600 mb-3">
                        Update or correct any inaccurate personal information.
                      </p>
                      <Button variant="outline" size="sm">
                        Update Profile
                      </Button>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">Delete Account</h4>
                      <p className="text-sm text-gray-600 mb-3">
                        Request deletion of your account and associated data.
                      </p>
                      <Button variant="outline" size="sm">
                        Delete Account
                      </Button>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">Data Portability</h4>
                      <p className="text-sm text-gray-600 mb-3">
                        Export your data in a machine-readable format.
                      </p>
                      <Button variant="outline" size="sm">
                        Export Data
                      </Button>
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold">Privacy Settings</h3>
                  <div className="space-y-4 p-4 border rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="analytics">Analytics & Performance</Label>
                        <p className="text-sm text-gray-600">Help us improve the platform</p>
                      </div>
                      <Switch id="analytics" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="communications">Platform Communications</Label>
                        <p className="text-sm text-gray-600">Updates about new features and community events</p>
                      </div>
                      <Switch id="communications" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="research">Community Research</Label>
                        <p className="text-sm text-gray-600">Participate in anonymized research studies</p>
                      </div>
                      <Switch id="research" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="profile-visibility">Profile Visibility</Label>
                        <p className="text-sm text-gray-600">Show your profile to other community members</p>
                      </div>
                      <Switch id="profile-visibility" defaultChecked />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle>Questions About Privacy?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-2">Privacy Officer</h3>
                <p className="text-sm text-gray-600 mb-2">
                  For privacy-related questions or to exercise your rights under this policy.
                </p>
                <p className="text-sm">
                  <strong>Email:</strong> privacy@blackequitypulse.com<br />
                  <strong>Response Time:</strong> Within 48 hours
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Data Protection</h3>
                <p className="text-sm text-gray-600 mb-2">
                  For security concerns or to report potential data breaches.
                </p>
                <p className="text-sm">
                  <strong>Email:</strong> security@blackequitypulse.com<br />
                  <strong>Emergency Line:</strong> Available 24/7
                </p>
              </div>
            </div>
            
            <Separator className="my-6" />
            
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-4">
                We are committed to transparency in our data practices and welcome your feedback 
                on how we can better protect your privacy while advancing our mission.
              </p>
              <div className="space-x-4">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Contact Privacy Team
                </Button>
                <Button variant="outline">
                  Update Privacy Settings
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
