
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  TrendingUp, 
  BarChart3, 
  BookOpen, 
  Calendar,
  MessageSquare,
  Home,
  ArrowRight
} from 'lucide-react';

const PlatformFeatures = () => {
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

  return (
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
  );
};

export default PlatformFeatures;
