
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  DollarSign, 
  Users, 
  GraduationCap, 
  Scale,
  BarChart3
} from 'lucide-react';

const KeyStatistics = () => {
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

  return (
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
  );
};

export default KeyStatistics;
