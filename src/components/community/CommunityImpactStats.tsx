
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, TrendingUp, Shield } from "lucide-react";

const CommunityImpactStats = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
      <Card className="text-center">
        <CardHeader className="pb-2">
          <div className="mx-auto bg-green-100 w-12 h-12 flex items-center justify-center rounded-full mb-2">
            <Users className="h-6 w-6 text-green-700" />
          </div>
          <CardTitle className="text-4xl font-bold">5,280+</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">Active Community Members</p>
        </CardContent>
      </Card>
      
      <Card className="text-center">
        <CardHeader className="pb-2">
          <div className="mx-auto bg-green-100 w-12 h-12 flex items-center justify-center rounded-full mb-2">
            <TrendingUp className="h-6 w-6 text-green-700" />
          </div>
          <CardTitle className="text-4xl font-bold">$4.2M</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">Community Investments Made</p>
        </CardContent>
      </Card>
      
      <Card className="text-center">
        <CardHeader className="pb-2">
          <div className="mx-auto bg-green-100 w-12 h-12 flex items-center justify-center rounded-full mb-2">
            <Shield className="h-6 w-6 text-green-700" />
          </div>
          <CardTitle className="text-4xl font-bold">73</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">Policy Advocacy Initiatives</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default CommunityImpactStats;
