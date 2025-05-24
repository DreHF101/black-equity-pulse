
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "react-router-dom";
import { 
  Calendar, 
  Clock, 
  User, 
  Mail, 
  Phone, 
  Building2, 
  Target, 
  TrendingUp, 
  Users, 
  BookOpen,
  BarChart3,
  DollarSign,
  Shield,
  GraduationCap,
  Home,
  Briefcase,
  AlertTriangle,
  CheckCircle
} from "lucide-react";

const ScheduleConsultation = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    organization: '',
    consultationType: '',
    preferredDate: '',
    preferredTime: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Consultation request submitted:", formData);
    setIsSubmitted(true);
  };

  const consultationTypes = [
    { value: 'investment-strategy', label: 'Investment Strategy Consultation' },
    { value: 'community-impact', label: 'Community Impact Assessment' },
    { value: 'statistical-analysis', label: 'Statistical Analysis & Data Review' },
    { value: 'wealth-building', label: 'Wealth Building Plan Development' },
    { value: 'crowdfunding-guidance', label: 'Crowdfunding Campaign Guidance' },
    { value: 'equity-investment', label: 'Equity Investment Opportunities' },
    { value: 'educational-resources', label: 'Educational Resource Planning' },
    { value: 'platform-demo', label: 'Platform Demonstration & Training' }
  ];

  const platformFeatures = [
    {
      icon: BarChart3,
      title: "Statistical Analysis",
      description: "Comprehensive data on Black community across Education, Employment, Housing, Crime, and Income",
      link: "/statistics"
    },
    {
      icon: TrendingUp,
      title: "Investment Opportunities",
      description: "Crowdfunding and equity investment platforms focused on Black-owned businesses",
      link: "/investments"
    },
    {
      icon: BookOpen,
      title: "Educational Resources",
      description: "Financial literacy and wealth-building educational content and tools",
      link: "/resources"
    },
    {
      icon: Users,
      title: "Community Forum",
      description: "Connect with other investors and community members working toward economic empowerment",
      link: "/forum"
    }
  ];

  const discriminationAreas = [
    {
      title: "Racial Profiling & Disproportionate Stops",
      description: "Black individuals are 2.5x more likely to be stopped by police than White individuals",
      impact: "Creates systemic mistrust and perpetuates inequality",
      statistic: "2.5x higher stop rate"
    },
    {
      title: "Disproportionate Searches & Lower Success Rates",
      description: "Higher search rates for Black individuals despite lower contraband discovery rates",
      impact: "Indicates bias in search decisions and waste of resources",
      statistic: "3x more searches, 29% lower success rate"
    },
    {
      title: "Use of Force & Fatal Encounters",
      description: "Black Americans face disproportionate use of force and fatal police encounters",
      impact: "Causes community trauma and breakdown of police relations",
      statistic: "3x more likely to experience force"
    },
    {
      title: "Systemic Accountability Issues",
      description: "Limited accountability measures for discriminatory practices",
      impact: "Perpetuates cycle of discrimination and erodes justice system trust",
      statistic: "<2% of officers charged"
    }
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto text-center border-green-200">
            <CardHeader>
              <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <CardTitle className="text-2xl text-green-800">Consultation Request Submitted!</CardTitle>
              <CardDescription className="text-lg">
                Thank you for scheduling a consultation. Our team will review your request and contact you within 24 hours.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-600">
                In the meantime, explore our platform features and statistical analysis to prepare for your consultation.
              </p>
              <div className="flex gap-4 justify-center">
                <Button asChild className="bg-green-700 hover:bg-green-800">
                  <Link to="/statistics">View Statistics</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link to="/investment-journey">Start Journey</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-800 to-green-700 text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl font-bold mb-6">
              Schedule Your Consultation
            </h1>
            <p className="text-xl text-green-50 mb-8">
              Get personalized guidance on investment strategies, community impact, and wealth-building 
              within the Black community. Our experts are here to help you maximize your impact toward our 2040 goal.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <Card className="max-w-6xl mx-auto border-green-200 bg-green-50/50">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl text-green-800 mb-4">Our Revolutionary Mission</CardTitle>
              <CardDescription className="text-lg text-green-700">
                Building a comprehensive WordPress-based platform for Black community statistical analysis, 
                crowdfunding, and investment opportunities focused on empowering Black people to invest 
                and circulate wealth within our community.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-green-800 mb-4">Platform Goals</h3>
                  <ul className="space-y-2 text-green-700">
                    <li className="flex items-center gap-2">
                      <Target className="h-4 w-4" />
                      Flip the Black-White wealth gap by 2040
                    </li>
                    <li className="flex items-center gap-2">
                      <BarChart3 className="h-4 w-4" />
                      Provide real-time statistical analysis
                    </li>
                    <li className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4" />
                      Enable community-focused investments
                    </li>
                    <li className="flex items-center gap-2">
                      <BookOpen className="h-4 w-4" />
                      Deliver comprehensive financial education
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-green-800 mb-4">Data Sources</h3>
                  <ul className="space-y-2 text-green-700 text-sm">
                    <li>• U.S. Census Bureau</li>
                    <li>• Centers for Disease Control and Prevention</li>
                    <li>• Federal Bureau of Investigation</li>
                    <li>• Bureau of Justice Statistics</li>
                    <li>• Department of Housing and Urban Development</li>
                    <li>• Kaiser Family Foundation</li>
                    <li>• Economic Policy Institute</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Consultation Form */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-green-800">
                  <Calendar className="h-6 w-6" />
                  Schedule Your Consultation
                </CardTitle>
                <CardDescription>
                  Fill out the form below to schedule a personalized consultation with our experts.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div>
                    <Label htmlFor="organization">Organization (Optional)</Label>
                    <Input
                      id="organization"
                      name="organization"
                      value={formData.organization}
                      onChange={handleInputChange}
                    />
                  </div>

                  <div>
                    <Label htmlFor="consultationType">Consultation Type *</Label>
                    <select
                      id="consultationType"
                      name="consultationType"
                      value={formData.consultationType}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Select consultation type</option>
                      {consultationTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="preferredDate">Preferred Date</Label>
                      <Input
                        id="preferredDate"
                        name="preferredDate"
                        type="date"
                        value={formData.preferredDate}
                        onChange={handleInputChange}
                      />
                    </div>
                    <div>
                      <Label htmlFor="preferredTime">Preferred Time</Label>
                      <Input
                        id="preferredTime"
                        name="preferredTime"
                        type="time"
                        value={formData.preferredTime}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message">Additional Information</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      placeholder="Please describe your specific needs, goals, or questions you'd like to discuss during the consultation..."
                    />
                  </div>

                  <Button type="submit" className="w-full bg-green-700 hover:bg-green-800">
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Consultation
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Platform Features */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-green-800">Why Schedule a Consultation?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Target className="h-5 w-5 text-green-600 mt-1" />
                      <div>
                        <p className="font-medium">Personalized Investment Strategy</p>
                        <p className="text-sm text-gray-600">Get tailored advice based on your financial goals and risk tolerance</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <BarChart3 className="h-5 w-5 text-green-600 mt-1" />
                      <div>
                        <p className="font-medium">Statistical Insights</p>
                        <p className="text-sm text-gray-600">Understand the data behind Black community disparities and opportunities</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <TrendingUp className="h-5 w-5 text-green-600 mt-1" />
                      <div>
                        <p className="font-medium">Community Impact Maximization</p>
                        <p className="text-sm text-gray-600">Learn how to maximize your investment's impact on Black wealth building</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <BookOpen className="h-5 w-5 text-green-600 mt-1" />
                      <div>
                        <p className="font-medium">Educational Guidance</p>
                        <p className="text-sm text-gray-600">Access curated resources and learning paths for financial literacy</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Platform Features Links */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-green-800">Explore Our Platform</CardTitle>
                  <CardDescription>
                    Discover the comprehensive tools and resources available on our platform
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {platformFeatures.map((feature, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 border border-green-100 rounded-lg hover:bg-green-50/50 transition-colors">
                        <feature.icon className="h-6 w-6 text-green-600 mt-1" />
                        <div className="flex-1">
                          <h3 className="font-medium text-green-800">{feature.title}</h3>
                          <p className="text-sm text-gray-600 mb-2">{feature.description}</p>
                          <Button size="sm" variant="outline" asChild>
                            <Link to={feature.link}>
                              Explore <TrendingUp className="ml-1 h-3 w-3" />
                            </Link>
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Police Discrimination Analysis */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Understanding Systemic Discrimination
            </h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto">
              Our platform provides comprehensive analysis of discrimination patterns affecting the Black community. 
              During your consultation, we'll discuss how these statistics inform our investment and advocacy strategies.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {discriminationAreas.map((area, index) => (
              <Card key={index} className="border-red-100">
                <CardHeader>
                  <CardTitle className="text-red-800 flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    {area.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="p-3 bg-red-50 rounded-lg">
                    <p className="text-sm font-bold text-red-800">{area.statistic}</p>
                  </div>
                  <p className="text-sm text-gray-700">{area.description}</p>
                  <div className="p-3 bg-orange-50 rounded-lg">
                    <p className="text-sm font-medium text-orange-800">Impact:</p>
                    <p className="text-sm text-orange-700">{area.impact}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center">
            <Button asChild className="bg-red-700 hover:bg-red-800 text-white font-semibold mr-4">
              <Link to="/statistics?category=crime">
                View Full Analysis
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/community">
                Join Community Discussions
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Key Statistics Overview */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Statistical Categories We Track</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our platform provides quarterly updates on key statistics affecting the Black community across multiple domains.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <GraduationCap className="h-12 w-12 mx-auto text-blue-600 mb-2" />
                <CardTitle className="text-blue-800">Education</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Graduation rates, achievement gaps, college enrollment, and educational funding disparities
                </p>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/statistics?category=education">View Education Data</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Briefcase className="h-12 w-12 mx-auto text-green-600 mb-2" />
                <CardTitle className="text-green-800">Employment</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Unemployment rates, wage gaps, workplace discrimination, and entrepreneurship metrics
                </p>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/statistics?category=employment">View Employment Data</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Home className="h-12 w-12 mx-auto text-purple-600 mb-2" />
                <CardTitle className="text-purple-800">Housing</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Homeownership rates, housing discrimination, rental costs, and neighborhood segregation
                </p>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/statistics?category=housing">View Housing Data</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Shield className="h-12 w-12 mx-auto text-red-600 mb-2" />
                <CardTitle className="text-red-800">Criminal Justice</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Police interactions, arrest rates, sentencing disparities, and incarceration statistics
                </p>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/statistics?category=crime">View Justice Data</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <DollarSign className="h-12 w-12 mx-auto text-orange-600 mb-2" />
                <CardTitle className="text-orange-800">Income & Wealth</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Income disparities, wealth gaps, asset ownership, and financial inclusion metrics
                </p>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/statistics?category=wealth">View Wealth Data</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-12 w-12 mx-auto text-indigo-600 mb-2" />
                <CardTitle className="text-indigo-800">Demographics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-4">
                  Population trends, geographic distribution, family structures, and community composition
                </p>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/statistics?category=demographics">View Demographics</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-green-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Make an Impact?</h2>
          <p className="text-xl text-green-50 mb-8 max-w-3xl mx-auto">
            Schedule your consultation today and take the first step toward building wealth 
            and creating positive change in the Black community.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="bg-white text-green-800 hover:bg-gray-100 font-semibold">
              <Calendar className="mr-2 h-4 w-4" />
              Schedule Now
            </Button>
            <Button size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-green-800 font-semibold" asChild>
              <Link to="/investment-journey">
                Start Investment Journey
              </Link>
            </Button>
            <Button size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-green-800 font-semibold" asChild>
              <Link to="/forum">
                Join Community
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ScheduleConsultation;
