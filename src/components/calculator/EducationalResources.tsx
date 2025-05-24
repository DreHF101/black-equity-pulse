
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, TrendingUp, Users, Shield, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const EducationalResources = () => {
  const investmentTopics = [
    {
      title: "Understanding Investment Returns",
      description: "Learn about compound interest, risk vs return, and how different investment types perform over time.",
      icon: TrendingUp,
      level: "Beginner",
      duration: "15 min read"
    },
    {
      title: "Building Wealth in the Black Community",
      description: "Strategies for creating generational wealth and supporting Black-owned businesses through investment.",
      icon: Users,
      level: "Intermediate",
      duration: "20 min read"
    },
    {
      title: "Risk Management and Diversification",
      description: "How to balance risk and reward in your investment portfolio while supporting community growth.",
      icon: Shield,
      level: "Intermediate",
      duration: "18 min read"
    },
    {
      title: "Tax-Advantaged Investment Accounts",
      description: "Maximize your returns through 401(k)s, IRAs, and other tax-efficient investment vehicles.",
      icon: BookOpen,
      level: "Advanced",
      duration: "25 min read"
    }
  ];

  const externalResources = [
    {
      title: "SEC Investor.gov",
      description: "Official government resources for investment education and protection.",
      url: "https://investor.gov",
    },
    {
      title: "National Endowment for Financial Education",
      description: "Comprehensive financial literacy resources and tools.",
      url: "https://www.nefe.org",
    },
    {
      title: "Black Enterprise Investment Guide",
      description: "Investment strategies specifically for the Black community.",
      url: "https://blackenterprise.com",
    }
  ];

  const calculatorTips = [
    {
      title: "Start Early",
      tip: "Even small amounts invested early can grow significantly due to compound interest."
    },
    {
      title: "Consistency Matters",
      tip: "Regular monthly contributions often matter more than the initial amount."
    },
    {
      title: "Understand Risk",
      tip: "Higher returns typically come with higher risk. Balance based on your timeline."
    },
    {
      title: "Consider Inflation",
      tip: "Your investments need to outpace inflation to maintain purchasing power."
    },
    {
      title: "Diversify",
      tip: "Don't put all your money in one investment type or company."
    },
    {
      title: "Think Long-term",
      tip: "Market volatility smooths out over longer time periods."
    }
  ];

  return (
    <div className="space-y-8">
      {/* Investment Education Topics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Investment Education
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {investmentTopics.map((topic, index) => (
              <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start gap-3">
                  <topic.icon className="h-6 w-6 text-green-600 mt-1" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">{topic.title}</h4>
                    <p className="text-sm text-gray-600 mb-2">{topic.description}</p>
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">{topic.level}</span>
                      <span>{topic.duration}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Calculator Tips */}
      <Card>
        <CardHeader>
          <CardTitle>Investment Calculator Tips</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {calculatorTips.map((item, index) => (
              <div key={index} className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h4 className="font-semibold text-green-800 mb-2">{item.title}</h4>
                <p className="text-sm text-green-700">{item.tip}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* External Resources */}
      <Card>
        <CardHeader>
          <CardTitle>Additional Resources</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {externalResources.map((resource, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div>
                  <h4 className="font-semibold text-gray-900">{resource.title}</h4>
                  <p className="text-sm text-gray-600">{resource.description}</p>
                </div>
                <Button variant="outline" size="sm" asChild>
                  <a href={resource.url} target="_blank" rel="noopener noreferrer">
                    Visit <ExternalLink className="ml-1 h-3 w-3" />
                  </a>
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Call to Action */}
      <Card className="bg-gradient-to-r from-green-600 to-green-700 text-white">
        <CardContent className="py-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Start Investing?</h3>
          <p className="text-green-100 mb-6 max-w-2xl mx-auto">
            Use our calculator to plan your investment strategy, then explore our investment opportunities 
            to support Black-owned businesses and build community wealth.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild className="bg-white text-green-700 hover:bg-gray-100">
              <Link to="/investments">
                Explore Investment Opportunities
              </Link>
            </Button>
            <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-green-700">
              <Link to="/investment-journey">
                Start Investment Assessment
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EducationalResources;
