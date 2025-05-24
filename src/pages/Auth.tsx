import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Mail, Lock, User, ArrowRight, BarChart3, DollarSign, Users, TrendingUp } from "lucide-react";

const Auth = () => {
  const [activeTab, setActiveTab] = useState("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement actual signup logic with Supabase
    console.log("Signup attempt:", { email, firstName, lastName });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement actual login logic with Supabase
    console.log("Login attempt:", { email });
  };

  const benefits = [
    {
      icon: BarChart3,
      title: "Access Exclusive Analytics",
      description: "Get detailed statistical insights into Black community progress and wealth-building opportunities"
    },
    {
      icon: DollarSign,
      title: "Investment Opportunities",
      description: "Discover and invest in Black-owned businesses and community-focused investment funds"
    },
    {
      icon: Users,
      title: "Community Network",
      description: "Connect with like-minded investors and entrepreneurs in our exclusive community forum"
    },
    {
      icon: TrendingUp,
      title: "Wealth Building Tools",
      description: "Access our investment journey assessment and personalized wealth-building strategies"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-black text-white py-16 px-6 md:px-8">
        <div className="container mx-auto max-w-6xl text-center">
          <Link to="/" className="inline-block mb-8">
            <h1 className="text-3xl font-bold text-white hover:text-green-400 transition-colors">
              Black Equity Pulse
            </h1>
          </Link>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
            Join the Movement
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Become part of a revolutionary platform empowering Black communities through data-driven insights, 
            investment opportunities, and wealth-building resources.
          </p>
        </div>
      </section>

      <div className="container mx-auto max-w-6xl py-12 px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Benefits Section */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-gray-900">
                Why Join Black Equity Pulse?
              </h3>
              <div className="space-y-6">
                {benefits.map((benefit, index) => {
                  const Icon = benefit.icon;
                  return (
                    <div key={index} className="flex items-start gap-4">
                      <div className="bg-green-100 p-3 rounded-full flex-shrink-0">
                        <Icon className="h-6 w-6 text-green-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-lg mb-2 text-gray-900">{benefit.title}</h4>
                        <p className="text-gray-600">{benefit.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Statistics */}
            <Card className="bg-green-700 text-white border-none">
              <CardContent className="p-6">
                <h4 className="text-xl font-bold mb-4 text-white">Platform Impact</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">10K+</div>
                    <div className="text-sm text-green-100">Active Members</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">$5M+</div>
                    <div className="text-sm text-green-100">Invested Capital</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">150+</div>
                    <div className="text-sm text-green-100">Funded Projects</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">95%</div>
                    <div className="text-sm text-green-100">Success Rate</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Auth Forms */}
          <div className="max-w-md mx-auto w-full">
            <Card className="shadow-xl border-2 border-gray-100">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold text-gray-900">Get Started Today</CardTitle>
                <CardDescription>
                  Join thousands of investors building wealth within the Black community
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="grid w-full grid-cols-2 mb-6 bg-gray-100">
                    <TabsTrigger value="signup" className="data-[state=active]:bg-green-600 data-[state=active]:text-white font-medium">Sign Up</TabsTrigger>
                    <TabsTrigger value="login" className="data-[state=active]:bg-green-600 data-[state=active]:text-white font-medium">Log In</TabsTrigger>
                  </TabsList>

                  <TabsContent value="signup">
                    <form onSubmit={handleSignup} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="firstName" className="text-gray-700">First Name</Label>
                          <div className="relative">
                            <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            <Input
                              id="firstName"
                              type="text"
                              placeholder="John"
                              value={firstName}
                              onChange={(e) => setFirstName(e.target.value)}
                              className="pl-10"
                              required
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName" className="text-gray-700">Last Name</Label>
                          <div className="relative">
                            <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                            <Input
                              id="lastName"
                              type="text"
                              placeholder="Doe"
                              value={lastName}
                              onChange={(e) => setLastName(e.target.value)}
                              className="pl-10"
                              required
                            />
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-gray-700">Email</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input
                            id="email"
                            type="email"
                            placeholder="john@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="pl-10"
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="password" className="text-gray-700">Password</Label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="pl-10"
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="confirmPassword" className="text-gray-700">Confirm Password</Label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input
                            id="confirmPassword"
                            type="password"
                            placeholder="••••••••"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="pl-10"
                            required
                          />
                        </div>
                      </div>
                      <Button type="submit" variant="authSignup" className="w-full">
                        <span>Create Account</span>
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </form>
                  </TabsContent>

                  <TabsContent value="login">
                    <form onSubmit={handleLogin} className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="loginEmail" className="text-gray-700">Email</Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input
                            id="loginEmail"
                            type="email"
                            placeholder="john@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="pl-10"
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="loginPassword" className="text-gray-700">Password</Label>
                        <div className="relative">
                          <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                          <Input
                            id="loginPassword"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="pl-10"
                            required
                          />
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <Link to="/forgot-password" className="text-sm text-green-600 hover:text-green-700 font-medium">
                          Forgot password?
                        </Link>
                      </div>
                      <Button type="submit" variant="authSignup" className="w-full">
                        <span>Sign In</span>
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </form>
                  </TabsContent>
                </Tabs>

                <Separator className="my-6" />

                <div className="text-center">
                  <p className="text-sm text-gray-600">
                    By signing up, you agree to our{" "}
                    <Link to="/terms" className="text-green-600 hover:text-green-700 font-medium">
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link to="/privacy" className="text-green-600 hover:text-green-700 font-medium">
                      Privacy Policy
                    </Link>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Access Links */}
            <div className="mt-8 text-center space-y-4">
              <h4 className="font-semibold text-gray-900">Or explore without signing up:</h4>
              <div className="flex flex-wrap gap-2 justify-center">
                <Link to="/statistics">
                  <Button variant="outline" size="sm" className="border-green-200 text-green-700 hover:bg-green-50">
                    View Statistics
                  </Button>
                </Link>
                <Link to="/investments">
                  <Button variant="outline" size="sm" className="border-green-200 text-green-700 hover:bg-green-50">
                    Browse Investments
                  </Button>
                </Link>
                <Link to="/comprehensive-analytics">
                  <Button variant="outline" size="sm" className="border-green-200 text-green-700 hover:bg-green-50">
                    See Analytics
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
