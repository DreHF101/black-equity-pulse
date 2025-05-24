import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  BarChart3, 
  BookOpen, 
  Calendar,
  MessageSquare,
  Target,
  ArrowRight,
  Shield,
  Home,
  Briefcase,
  GraduationCap,
  Scale
} from 'lucide-react';
import StatisticChart from '@/components/charts/StatisticChart';
import { getMockDataForCategory } from '@/utils/statistics';

const Homepage = () => {
  // Get sample statistics for display
  const crimeData = getMockDataForCategory("crime");
  const educationData = getMockDataForCategory("education");
  const wealthData = getMockDataForCategory("wealth");
  
  // Extract key charts for homepage display with better error handling
  const policeStopsChart = crimeData?.['policing-disparities']?.charts?.[0];
  
  // For education, try multiple data keys to find charts
  const educationChart = educationData?.['graduation-rates']?.charts?.[0] || 
                        educationData?.['educational-attainment']?.charts?.[0] ||
                        educationData?.['achievement-gap']?.charts?.[0];
  
  // For wealth, try multiple data keys to find charts  
  const wealthChart = wealthData?.['net-worth']?.charts?.[0] ||
                     wealthData?.['financial-assets']?.charts?.[0] ||
                     wealthData?.['debt-burden']?.charts?.[0];

  // Debug logging to help identify issues
  console.log("Homepage - Crime data:", crimeData);
  console.log("Homepage - Education data:", educationData);
  console.log("Homepage - Wealth data:", wealthData);
  console.log("Homepage - Police stops chart:", policeStopsChart);
  console.log("Homepage - Education chart:", educationChart);
  console.log("Homepage - Wealth chart:", wealthChart);

  const keyStats = [
    {
      icon: DollarSign,
      title: "Wealth Gap",
      value: "8:1",
      description: "White to Black family wealth ratio",
      color: "text-red-600"
    },
    {
      icon: Users,
      title: "Homeownership Gap",
      value: "30%",
      description: "Difference in homeownership rates",
      color: "text-orange-600"
    },
    {
      icon: GraduationCap,
      title: "Education Gap",
      value: "9%",
      description: "High school graduation rate difference",
      color: "text-blue-600"
    },
    {
      icon: Scale,
      title: "Justice Disparity",
      value: "2.5x",
      description: "Higher police stop rates for Black Americans",
      color: "text-purple-600"
    }
  ];

  const featuredCategories = [
    {
      title: "Community Investment",
      description: "Discover investment opportunities focused on Black-owned businesses and community development.",
      icon: TrendingUp,
      link: "/investment-journey",
      color: "bg-green-50 border-green-200",
      iconColor: "text-green-600"
    },
    {
      title: "Financial Education",
      description: "Access resources and tools to build financial literacy and wealth-building strategies.",
      icon: BookOpen,
      link: "/resources",
      color: "bg-blue-50 border-blue-200",
      iconColor: "text-blue-600"
    },
    {
      title: "Statistical Analysis",
      description: "Data-driven insights on economic disparities and community progress tracking.",
      icon: BarChart3,
      link: "/statistics",
      color: "bg-purple-50 border-purple-200",
      iconColor: "text-purple-600"
    },
    {
      title: "Community Forum",
      description: "Connect with others, share insights, and discuss strategies for economic empowerment.",
      icon: MessageSquare,
      link: "/forum",
      color: "bg-orange-50 border-orange-200",
      iconColor: "text-orange-600"
    },
    {
      title: "Events & Workshops",
      description: "Join educational events and workshops to build knowledge and network with the community.",
      icon: Calendar,
      link: "/events",
      color: "bg-indigo-50 border-indigo-200",
      iconColor: "text-indigo-600"
    },
    {
      title: "Housing Initiatives",
      description: "Learn about homeownership programs and housing investment opportunities.",
      icon: Home,
      link: "/statistics?category=housing",
      color: "bg-emerald-50 border-emerald-200",
      iconColor: "text-emerald-600"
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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-800 to-green-700 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">
              Building Economic Power in the Black Community
            </h1>
            <p className="text-xl text-green-50 mb-8 max-w-3xl mx-auto">
              Empowering Black people to invest and circulate wealth within our community. 
              Together, we're working to flip the Black-White wealth gap by 2040.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" className="bg-white text-green-800 hover:bg-gray-100 font-semibold" asChild>
                <Link to="/investment-journey">
                  Start Investing <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-green-800 font-semibold" asChild>
                <Link to="/statistics">
                  View Statistics
                </Link>
              </Button>
              <Button size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-green-800 font-semibold" asChild>
                <Link to="/forum">
                  Join Community
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <Alert className="max-w-4xl mx-auto border-green-200 bg-green-50">
            <Target className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800 text-lg">
              <strong>Our Revolutionary Mission:</strong> We're building a comprehensive platform that combines 
              statistical analysis, crowdfunding, and investment opportunities to create a revolutionary 
              ecosystem for Black economic empowerment. Through data-driven insights and community investment, 
              we're working to flip the Black-White wealth gap by 2040.
            </AlertDescription>
          </Alert>
        </div>
      </section>

      {/* Key Statistics Overview */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Understanding the Disparities</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Data reveals the systemic inequalities that our community faces. 
              Knowledge is power – understanding these gaps is the first step toward closing them.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {keyStats.map((stat) => (
              <Card key={stat.title} className="text-center">
                <CardHeader className="pb-2">
                  <stat.icon className={`h-8 w-8 mx-auto mb-2 ${stat.color}`} />
                  <CardTitle className="text-lg">{stat.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className={`text-3xl font-bold mb-2 ${stat.color}`}>{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button asChild className="bg-green-700 hover:bg-green-800 text-white font-semibold">
              <Link to="/statistics">
                Explore Full Statistics <BarChart3 className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Charts Section - Enhanced with 3 Charts */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Data-Driven Insights</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our platform provides comprehensive statistical analysis across key areas affecting the Black community.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-8">
            {policeStopsChart && (
              <div className="lg:col-span-1">
                <StatisticChart chartData={policeStopsChart} />
              </div>
            )}
            {educationChart && (
              <div className="lg:col-span-1">
                <StatisticChart chartData={educationChart} />
              </div>
            )}
            {wealthChart && (
              <div className="lg:col-span-1 xl:col-span-1">
                <StatisticChart chartData={wealthChart} />
              </div>
            )}
          </div>
          
          <div className="text-center">
            <Button asChild className="bg-blue-700 hover:bg-blue-800 text-white font-semibold">
              <Link to="/comprehensive-analytics">
                View Comprehensive Analytics <BarChart3 className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Platform Features</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive tools and resources for economic empowerment and community building.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredCategories.map((category) => (
              <Card key={category.title} className={`hover:shadow-lg transition-shadow ${category.color}`}>
                <CardHeader>
                  <category.icon className={`h-8 w-8 mb-2 ${category.iconColor}`} />
                  <CardTitle className="text-xl">{category.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4 text-gray-700">
                    {category.description}
                  </CardDescription>
                  <Button className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold" asChild>
                    <Link to={category.link}>
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Police Discrimination Analysis */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Addressing Systemic Discrimination
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Police discrimination against Black Americans manifests in various ways, rooted in systemic issues 
              and implicit biases within law enforcement. Understanding these patterns is crucial for reform.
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
            <Button asChild className="bg-red-700 hover:bg-red-800 text-white font-semibold">
              <Link to="/statistics?category=crime">
                View Full Police Discrimination Analysis <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Community Impact */}
      <section className="py-16 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-green-800 mb-4">Community Impact</h2>
            <p className="text-xl text-green-700 max-w-3xl mx-auto">
              Together, we're building economic power and creating positive change in our community.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <Card className="text-center bg-white border-green-200">
              <CardHeader>
                <DollarSign className="h-12 w-12 mx-auto text-green-600 mb-2" />
                <CardTitle className="text-2xl text-green-800">$2.3M</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-green-700">Wealth circulated in community</p>
              </CardContent>
            </Card>
            
            <Card className="text-center bg-white border-green-200">
              <CardHeader>
                <Users className="h-12 w-12 mx-auto text-green-600 mb-2" />
                <CardTitle className="text-2xl text-green-800">15,400+</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-green-700">Active community members</p>
              </CardContent>
            </Card>
            
            <Card className="text-center bg-white border-green-200">
              <CardHeader>
                <Briefcase className="h-12 w-12 mx-auto text-green-600 mb-2" />
                <CardTitle className="text-2xl text-green-800">850+</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-green-700">Black-owned businesses supported</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-green-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Start Your Journey Today</h2>
          <p className="text-xl text-green-50 mb-8 max-w-3xl mx-auto">
            Join thousands of community members working together to build economic power and 
            create lasting change. Every action counts toward our 2040 goal.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="bg-white text-green-800 hover:bg-gray-100 font-semibold" asChild>
              <Link to="/forum/new">
                Start a Discussion <MessageSquare className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-green-800 font-semibold" asChild>
              <Link to="/events">
                Find Events <Calendar className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-green-800 font-semibold" asChild>
              <Link to="/resources">
                Get Resources <BookOpen className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;
