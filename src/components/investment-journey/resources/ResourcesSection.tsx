
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BarChart3, BookOpen, TrendingUp } from "lucide-react";

const ResourcesSection = () => {
  return (
    <div className="mt-16">
      <h2 className="text-3xl font-bold text-center mb-8">Essential Resources</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <BarChart3 className="h-12 w-12 text-blue-600 mb-4" />
            <CardTitle>Statistical Analysis</CardTitle>
            <CardDescription>
              Comprehensive data on Black community statistics across education, employment, housing, and more
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link to="/statistics">View Statistics</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <BookOpen className="h-12 w-12 text-green-600 mb-4" />
            <CardTitle>Financial Education</CardTitle>
            <CardDescription>
              Learn investment strategies, financial literacy, and wealth-building techniques
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link to="/investments?tab=education">Start Learning</Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader>
            <TrendingUp className="h-12 w-12 text-purple-600 mb-4" />
            <CardTitle>Investment Opportunities</CardTitle>
            <CardDescription>
              Browse active investment opportunities in Black-owned businesses and community projects
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild className="w-full">
              <Link to="/investments/all">Explore Investments</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ResourcesSection;
