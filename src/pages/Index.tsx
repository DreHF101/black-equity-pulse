
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import StatCard from "@/components/StatCard";
import { ArrowUpRight, BarChart3, BookOpen, BriefcaseBusiness, Building2, GraduationCap, LineChart, PieChart, Scale, Wallet } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const categories = [
    {
      id: "education",
      title: "Education",
      description: "Educational attainment, achievement gaps, college enrollment, and graduation rates.",
      icon: <GraduationCap />
    },
    {
      id: "employment",
      title: "Employment",
      description: "Employment rates, job sectors, income disparities, and workplace discrimination.",
      icon: <BriefcaseBusiness />
    },
    {
      id: "income",
      title: "Income & Wealth",
      description: "Income levels, wealth accumulation, asset ownership, and financial disparities.",
      icon: <Wallet />
    },
    {
      id: "housing",
      title: "Housing",
      description: "Homeownership rates, housing affordability, redlining patterns, and neighborhood segregation.",
      icon: <Building2 />
    },
    {
      id: "crime",
      title: "Criminal Justice",
      description: "Arrest rates, sentencing disparities, incarceration patterns, and police interactions.",
      icon: <Scale />
    },
    {
      id: "health",
      title: "Health",
      description: "Health outcomes, insurance coverage, healthcare access, and treatment disparities.",
      icon: <LineChart />
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-green-700 text-white py-16 px-6 md:px-8">
          <div className="container mx-auto max-w-6xl">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-2/3">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                  Data-Driven Insights for Black Community Empowerment
                </h1>
                <p className="text-lg mb-8 text-gray-100">
                  Comprehensive statistics and analysis to inform decisions, drive investments, and promote equity 
                  and economic empowerment within the Black community.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button className="bg-white text-green-800 hover:bg-gray-100" size="lg" asChild>
                    <Link to="/start-investment-journey">Start Your Investment Journey</Link>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-white text-white bg-transparent hover:bg-white/10" 
                    size="lg" 
                    asChild
                  >
                    <Link to="/methodology">Our Methodology</Link>
                  </Button>
                </div>
              </div>
              <div className="md:w-1/3 flex justify-center">
                <div className="relative w-full max-w-sm">
                  <div className="absolute -top-4 -left-4 w-32 h-32 bg-green-800 rounded-full opacity-30"></div>
                  <div className="absolute -bottom-4 -right-4 w-48 h-48 bg-green-600 rounded-full opacity-20"></div>
                  <Card className="w-full relative z-10 bg-white/90 backdrop-blur">
                    <CardHeader>
                      <CardTitle className="text-green-800">Latest Insights</CardTitle>
                      <CardDescription>Updated quarterly with the most recent data</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">Homeownership Rate</p>
                          <p className="text-2xl font-bold text-black">44.7%</p>
                        </div>
                        <PieChart className="text-green-700" />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">Median Household Income</p>
                          <p className="text-2xl font-bold text-black">$45,870</p>
                        </div>
                        <BarChart3 className="text-green-700" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Join Our Mission Section */}
        <section className="py-16 px-6 md:px-8 bg-gray-50">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold mb-6">Join Our Mission</h2>
            <p className="text-lg text-gray-600 mb-8 max-w-3xl mx-auto">
              Together, we can close the racial wealth gap and create a more equitable economic future. Join our
              community of investors, entrepreneurs, and advocates working toward lasting change.
            </p>
            <Button className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 text-lg" asChild>
              <Link to="/start-investment-journey">Start Your Investment Journey</Link>
            </Button>
          </div>
        </section>
        
        {/* Category Cards */}
        <section className="py-16 px-6 md:px-8">
          <div className="container mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold mb-4">Statistical Categories</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Explore comprehensive data across key areas affecting the Black community, providing valuable insights for awareness, advocacy, and action.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((category) => (
                <StatCard 
                  key={category.id}
                  title={category.title}
                  description={category.description}
                  category={category.id}
                  icon={category.icon}
                />
              ))}
            </div>
          </div>
        </section>
        
        {/* Featured Reports */}
        <section className="py-16 px-6 md:px-8">
          <div className="container mx-auto max-w-6xl">
            <div className="mb-12">
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold">Featured Reports</h2>
                <Button variant="ghost" className="flex items-center gap-1" asChild>
                  <Link to="/reports">
                    View all reports <ArrowUpRight size={16} />
                  </Link>
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>The Black-White Wealth Gap: Current Data and Historical Context</CardTitle>
                  <CardDescription>Published: April 2023</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    An analysis of the persistent wealth disparity between Black and White households,
                    examining historical factors and current economic impacts.
                  </p>
                  <Button variant="outline" className="flex items-center gap-1" asChild>
                    <Link to="/reports/wealth-gap">
                      Read report <BookOpen size={16} />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Educational Achievement Gaps: Challenges and Solutions</CardTitle>
                  <CardDescription>Published: January 2023</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">
                    A comprehensive look at educational disparities, from K-12 through higher education,
                    with policy recommendations for addressing systemic barriers.
                  </p>
                  <Button variant="outline" className="flex items-center gap-1" asChild>
                    <Link to="/reports/education-gaps">
                      Read report <BookOpen size={16} />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;
