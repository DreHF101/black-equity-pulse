
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Share2, TrendingUp, BookOpen, Users } from "lucide-react";

const CallToAction = () => {
  return (
    <div className="bg-green-50 p-8 rounded-lg">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-green-800 mb-4">
          Maximize Your Community Impact
        </h2>
        <p className="text-green-700 text-lg">
          Take these actions to amplify your investment's effect on the community
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-800">
              <Share2 className="h-5 w-5" />
              Share Your Journey
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              Encourage friends and family to join the movement
            </p>
            <Button className="w-full bg-green-700 hover:bg-green-800" asChild>
              <Link to="/forum">
                Share Impact
              </Link>
            </Button>
          </CardContent>
        </Card>
        
        <Card className="border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-800">
              <TrendingUp className="h-5 w-5" />
              Increase Investment
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              Double your community impact with additional investments
            </p>
            <Button className="w-full bg-green-700 hover:bg-green-800" asChild>
              <Link to="/investments">
                Invest More
              </Link>
            </Button>
          </CardContent>
        </Card>
        
        <Card className="border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-800">
              <Users className="h-5 w-5" />
              Community Advocacy
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              Support policy changes that benefit the Black community
            </p>
            <Button className="w-full bg-green-700 hover:bg-green-800" asChild>
              <Link to="/community">
                Learn More
              </Link>
            </Button>
          </CardContent>
        </Card>
        
        <Card className="border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-800">
              <BookOpen className="h-5 w-5" />
              Educational Resources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              Access tools to improve financial literacy
            </p>
            <Button className="w-full bg-green-700 hover:bg-green-800" asChild>
              <Link to="/resources">
                Access Resources
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CallToAction;
