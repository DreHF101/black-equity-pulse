
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Heart, Users, Clock, Award } from "lucide-react";

const Volunteer = () => {
  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Volunteer with Us</h1>
        <p className="text-xl text-gray-600 max-w-4xl">
          Join our mission to empower the Black community through data, investment opportunities, 
          and economic education. Your skills and passion can make a real difference.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <Card className="text-center">
          <CardHeader>
            <Heart className="h-8 w-8 text-red-500 mx-auto mb-2" />
            <CardTitle>Community Impact</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              Make a direct impact on Black wealth building and community empowerment
            </p>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <Users className="h-8 w-8 text-blue-500 mx-auto mb-2" />
            <CardTitle>Build Networks</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              Connect with like-minded individuals committed to social change
            </p>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <Clock className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <CardTitle>Flexible Hours</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              Contribute on your schedule with both remote and in-person opportunities
            </p>
          </CardContent>
        </Card>

        <Card className="text-center">
          <CardHeader>
            <Award className="h-8 w-8 text-purple-500 mx-auto mb-2" />
            <CardTitle>Skill Development</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600">
              Gain experience in data analysis, finance, and community organizing
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        <Card>
          <CardHeader>
            <CardTitle>Data & Research</CardTitle>
            <CardDescription>Help us collect and analyze community statistics</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2 text-sm">
              <li>• Research and verify statistical data sources</li>
              <li>• Create data visualizations and reports</li>
              <li>• Fact-check community impact metrics</li>
              <li>• Develop methodology documentation</li>
            </ul>
            <Button className="w-full" asChild>
              <Link to="/volunteer/apply/data-roles">Apply for Data Roles</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Investment Education</CardTitle>
            <CardDescription>Share financial literacy and investment knowledge</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2 text-sm">
              <li>• Create educational content and guides</li>
              <li>• Lead investment workshops and webinars</li>
              <li>• Mentor new investors</li>
              <li>• Review and vet investment opportunities</li>
            </ul>
            <Button className="w-full" asChild>
              <Link to="/volunteer/apply/education-roles">Apply for Education Roles</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Community Outreach</CardTitle>
            <CardDescription>Help spread awareness and build our community</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2 text-sm">
              <li>• Organize community events and workshops</li>
              <li>• Manage social media and communications</li>
              <li>• Build partnerships with organizations</li>
              <li>• Support forum moderation</li>
            </ul>
            <Button className="w-full" asChild>
              <Link to="/volunteer/apply/outreach-roles">Apply for Outreach Roles</Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Technical Support</CardTitle>
            <CardDescription>Help maintain and improve our platform</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <ul className="space-y-2 text-sm">
              <li>• Web development and maintenance</li>
              <li>• User experience testing</li>
              <li>• Data automation and tools</li>
              <li>• Technical documentation</li>
            </ul>
            <Button className="w-full" asChild>
              <Link to="/volunteer/apply/tech-roles">Apply for Tech Roles</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gradient-to-r from-green-50 to-emerald-50">
        <CardHeader>
          <CardTitle className="text-green-800">Ready to Get Started?</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-green-700 mb-4">
            Join our volunteer community and help us build a more equitable financial future 
            for Black Americans. Every contribution matters, no matter the size.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild>
              <Link to="/contribute">Get Started</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/community">Join Our Community</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Volunteer;
