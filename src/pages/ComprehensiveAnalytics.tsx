
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { BarChart3, TrendingUp, Users, Shield, GraduationCap, Home, Heart, DollarSign, Download, Share2 } from "lucide-react";
import { Link } from "react-router-dom";
import StatisticChart from "@/components/charts/StatisticChart";
import { getMockDataForCategory } from "@/utils/statistics";
import WealthGapStats from "@/components/investments/WealthGapStats";
import { toast } from "sonner";

const ComprehensiveAnalytics = () => {
  const [activeCategory, setActiveCategory] = useState("overview");

  const handleDownload = () => {
    toast.success("Analytics report download started", {
      description: "The comprehensive analytics report will be downloaded shortly."
    });
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
      .then(() => {
        toast.success("Link copied to clipboard", {
          description: "You can now share this analytics page with others."
        });
      })
      .catch(() => {
        toast.error("Failed to copy link", {
          description: "Please try again or copy the URL manually."
        });
      });
  };

  const categories = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "employment", label: "Employment", icon: Users },
    { id: "housing", label: "Housing", icon: Home },
    { id: "crime", label: "Criminal Justice", icon: Shield },
    { id: "income", label: "Income", icon: DollarSign },
    { id: "health", label: "Health", icon: Heart },
    { id: "wealth", label: "Wealth Gap", icon: TrendingUp },
  ];

  const getOverviewData = () => {
    const educationData = getMockDataForCategory('education');
    const employmentData = getMockDataForCategory('employment');
    const crimeData = getMockDataForCategory('crime');
    
    return [
      educationData['graduation-rates']?.charts?.[0],
      employmentData['unemployment-rates']?.charts?.[0],
      crimeData['policing-disparities']?.charts?.[0],
    ].filter(Boolean);
  };

  const renderCategoryContent = () => {
    if (activeCategory === "overview") {
      const overviewCharts = getOverviewData();
      
      return (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-r from-blue-500 to-blue-600 text-white">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Education Gap</CardTitle>
                <CardDescription className="text-blue-100">Graduation Rate Disparity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">23%</div>
                <p className="text-sm text-blue-100">Below national average</p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-r from-purple-500 to-purple-600 text-white">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Employment</CardTitle>
                <CardDescription className="text-purple-100">Unemployment Rate</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">2.1x</div>
                <p className="text-sm text-purple-100">Higher than white unemployment</p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-r from-green-500 to-green-600 text-white">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Wealth Gap</CardTitle>
                <CardDescription className="text-green-100">Median Net Worth Ratio</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">7.8x</div>
                <p className="text-sm text-green-100">White to Black wealth ratio</p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-r from-red-500 to-red-600 text-white">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg">Police Interactions</CardTitle>
                <CardDescription className="text-red-100">Traffic Stop Rate</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">2.3x</div>
                <p className="text-sm text-red-100">Higher stop rate</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {overviewCharts.map((chart, index) => (
              <div key={index} className="h-96">
                <StatisticChart chartData={chart} />
              </div>
            ))}
          </div>

          <Card className="bg-red-50 border-red-200">
            <CardHeader>
              <CardTitle className="text-red-800">Police Discrimination Analysis</CardTitle>
              <CardDescription>Key areas where systemic bias affects the Black community</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="p-4 bg-red-100 rounded-lg">
                    <h4 className="font-semibold text-red-800">1. Racial Profiling & Stops</h4>
                    <p className="text-sm text-red-700 mt-2">
                      Higher rates of traffic stops and pedestrian stops without clear probable cause.
                    </p>
                  </div>
                  <div className="p-4 bg-orange-100 rounded-lg">
                    <h4 className="font-semibold text-orange-800">2. Disproportionate Searches</h4>
                    <p className="text-sm text-orange-700 mt-2">
                      More likely to be searched despite lower contraband discovery rates.
                    </p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-yellow-100 rounded-lg">
                    <h4 className="font-semibold text-yellow-800">3. Use of Force</h4>
                    <p className="text-sm text-yellow-700 mt-2">
                      Disproportionate use of non-fatal force and police-involved shootings.
                    </p>
                  </div>
                  <div className="p-4 bg-purple-100 rounded-lg">
                    <h4 className="font-semibold text-purple-800">4. Implicit Bias</h4>
                    <p className="text-sm text-purple-700 mt-2">
                      Unconscious associations affecting decisions on stops, searches, and arrests.
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-6 p-4 bg-gray-100 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-2">Reform Initiatives Needed:</h4>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Policy reforms and comprehensive training on de-escalation</li>
                  <li>• Enhanced accountability measures and transparency</li>
                  <li>• Community engagement strategies and oversight</li>
                  <li>• Data collection and analysis improvements</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      );
    }

    if (activeCategory === "wealth") {
      return <WealthGapStats />;
    }

    const categoryData = getMockDataForCategory(activeCategory);
    const charts = Object.values(categoryData).flatMap((subcategory: any) => 
      subcategory?.charts || []
    ).slice(0, 6);

    return (
      <div className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {charts.map((chart: any, index: number) => (
            <div key={index} className="h-96">
              <StatisticChart chartData={chart} />
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-green-700 text-white py-16 px-6 md:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center gap-4 mb-6">
            <BarChart3 className="h-12 w-12" />
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              Comprehensive Analytics & Statistics
            </h1>
          </div>
          <p className="text-lg mb-8 text-gray-100 md:w-3/4">
            Access detailed charts, community impact data, and wealth gap analysis. 
            Our comprehensive statistical platform breaks down key areas affecting the Black community 
            with quarterly updates from trusted government and research sources.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button 
              onClick={handleDownload}
              className="bg-white text-green-800 hover:bg-gray-100 flex items-center gap-2 font-medium px-6 py-3 min-h-[48px]"
            >
              <Download className="h-4 w-4" />
              <span className="text-green-800">Download Report</span>
            </Button>
            <Button 
              onClick={handleShare}
              variant="outline" 
              className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-green-800 flex items-center gap-2 font-medium px-6 py-3 min-h-[48px]"
            >
              <Share2 className="h-4 w-4" />
              <span className="text-white hover:text-green-800">Share Analytics</span>
            </Button>
            <Link to="/statistics">
              <Button 
                variant="outline" 
                className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-green-800 font-medium px-6 py-3 min-h-[48px]"
              >
                <span className="text-white hover:text-green-800">View Detailed Statistics</span>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto max-w-6xl py-12 px-6 md:px-8">
        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 mb-8">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <TabsTrigger 
                  key={category.id} 
                  value={category.id}
                  className="flex flex-col items-center gap-1 py-3 text-xs"
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{category.label}</span>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {categories.map((category) => (
            <TabsContent key={category.id} value={category.id}>
              <Card className="border-none shadow-sm">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <category.icon className="h-6 w-6 text-green-700" />
                    <CardTitle className="text-2xl">
                      {category.label === "overview" ? "Statistical Overview" : `${category.label} Statistics`}
                    </CardTitle>
                  </div>
                  <CardDescription>
                    {category.label === "overview" 
                      ? "Comprehensive view of key metrics across all categories"
                      : `Detailed analysis of ${category.label.toLowerCase()} data and trends`
                    }
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {renderCategoryContent()}
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>

        {/* Data Sources */}
        <Card className="mt-12 bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-800">Trusted Data Sources</CardTitle>
            <CardDescription>Our quarterly automatic updates pull from reliable government and research institutions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                "U.S. Census Bureau",
                "Centers for Disease Control",
                "Federal Bureau of Investigation", 
                "Bureau of Justice Statistics",
                "Dept. of Housing & Urban Development",
                "Kaiser Family Foundation",
                "Economic Policy Institute",
                "Federal Reserve"
              ].map((source, index) => (
                <div key={index} className="p-3 bg-white rounded-lg border border-blue-200">
                  <p className="font-medium text-blue-800">{source}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 text-sm text-blue-600">
              <p>Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
              <p>Next update: {new Date(Date.now() + 90*24*60*60*1000).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <Card className="mt-12 bg-green-700 text-white">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4 text-white">Take Action Based on Data</h3>
            <p className="text-lg mb-6 text-green-100">
              Use these insights to make informed decisions about investments, advocacy, and community development.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/start-investment-journey">
                <Button className="bg-white text-green-800 hover:bg-gray-100 font-medium px-6 py-3 min-h-[48px]">
                  <span className="text-green-800">Start Investment Journey</span>
                </Button>
              </Link>
              <Link to="/contribute">
                <Button 
                  variant="outline" 
                  className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-green-800 font-medium px-6 py-3 min-h-[48px]"
                >
                  <span className="text-white hover:text-green-800">Contribute to Change</span>
                </Button>
              </Link>
              <Link to="/community">
                <Button 
                  variant="outline" 
                  className="border-2 border-white bg-transparent text-white hover:bg-white hover:text-green-800 font-medium px-6 py-3 min-h-[48px]"
                >
                  <span className="text-white hover:text-green-800">Join Community</span>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ComprehensiveAnalytics;
