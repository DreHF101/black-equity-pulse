
import { Card, CardContent } from "@/components/ui/card";
import { DollarSign, Users, TrendingUp, Target } from "lucide-react";

const StatisticsCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <Card className="text-center">
        <CardContent className="pt-6">
          <DollarSign className="h-12 w-12 mx-auto mb-4 text-green-600" />
          <h3 className="text-2xl font-bold">$18.2M</h3>
          <p className="text-gray-600">Community Wealth Created</p>
        </CardContent>
      </Card>
      <Card className="text-center">
        <CardContent className="pt-6">
          <Users className="h-12 w-12 mx-auto mb-4 text-blue-600" />
          <h3 className="text-2xl font-bold">12,847</h3>
          <p className="text-gray-600">Active Investors</p>
        </CardContent>
      </Card>
      <Card className="text-center">
        <CardContent className="pt-6">
          <TrendingUp className="h-12 w-12 mx-auto mb-4 text-purple-600" />
          <h3 className="text-2xl font-bold">27%</h3>
          <p className="text-gray-600">Average Annual Return</p>
        </CardContent>
      </Card>
      <Card className="text-center">
        <CardContent className="pt-6">
          <Target className="h-12 w-12 mx-auto mb-4 text-orange-600" />
          <h3 className="text-2xl font-bold">2040</h3>
          <p className="text-gray-600">Wealth Gap Goal</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default StatisticsCards;
