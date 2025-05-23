
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { TrendingUp, Target, BookOpen, Users, DollarSign, BarChart } from "lucide-react";

const InvestmentJourney = () => {
  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Start Your Investment Journey</h1>
        <p className="text-xl text-gray-600 max-w-4xl">
          Take the first step towards building wealth and supporting Black-owned businesses. 
          Our guided journey will help you understand your financial health, set goals, 
          and make informed investment decisions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <Card className="text-center">
          <CardHeader>
            <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <CardTitle>Build Wealth</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              Create long-term wealth through strategic investments in Black-owned businesses
            </p>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <Users className="h-8 w-8 text-blue-500 mx-auto mb-2" />
            <CardTitle>Support Community</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              Keep wealth circulating within the Black community while earning returns
            </p>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <BookOpen className="h-8 w-8 text-purple-500 mx-auto mb-2" />
            <CardTitle>Learn & Grow</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              Access educational resources and build your financial literacy
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart className="h-5 w-5" />
              Financial Health Check
            </CardTitle>
            <CardDescription>Assess your current financial situation</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2 text-sm">
              <li>• Evaluate your income and expenses</li>
              <li>• Assess your emergency fund</li>
              <li>• Review your debt situation</li>
              <li>• Understand your risk tolerance</li>
            </ul>
            <Button className="w-full" asChild>
              <Link to="/start-investment-journey">Start Assessment</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Set Investment Goals
            </CardTitle>
            <CardDescription>Define what you want to achieve</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2 text-sm">
              <li>• Short-term vs long-term objectives</li>
              <li>• Target investment amounts</li>
              <li>• Expected timeline for returns</li>
              <li>• Community impact goals</li>
            </ul>
            <Button className="w-full" asChild>
              <Link to="/start-investment-journey?step=goals">Set Goals</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5" />
              Investment Options
            </CardTitle>
            <CardDescription>Explore different ways to invest</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2 text-sm">
              <li>• Equity crowdfunding opportunities</li>
              <li>• Community development funds</li>
              <li>• Direct business investments</li>
              <li>• Real estate opportunities</li>
            </ul>
            <Button className="w-full" asChild>
              <Link to="/investments">Explore Options</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Educational Resources
            </CardTitle>
            <CardDescription>Learn before you invest</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2 text-sm">
              <li>• Investment fundamentals</li>
              <li>• Risk management strategies</li>
              <li>• Due diligence checklists</li>
              <li>• Success stories and case studies</li>
            </ul>
            <Button className="w-full" asChild>
              <Link to="/investments?tab=education">Learn More</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gradient-to-r from-purple-50 to-pink-50">
        <CardHeader>
          <CardTitle className="text-purple-800">Ready to Begin?</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-purple-700 mb-6">
            Join thousands of investors who are building wealth while supporting Black businesses. 
            Start with our comprehensive assessment to understand your investment readiness.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" asChild>
              <Link to="/start-investment-journey">Start Assessment Now</Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/investments?tab=education">Learn First</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InvestmentJourney;
