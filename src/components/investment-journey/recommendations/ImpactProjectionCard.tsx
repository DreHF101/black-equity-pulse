
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign } from "lucide-react";

const ImpactProjectionCard = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="h-5 w-5" />
          Impact Projection
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-sm">1 Year</span>
            <span className="font-medium">$1,080</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm">5 Years</span>
            <span className="font-medium">$1,469</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm">10 Years</span>
            <span className="font-medium">$2,159</span>
          </div>
          <div className="pt-3 border-t text-center">
            <div className="text-sm text-gray-600">Community wealth created</div>
            <div className="text-lg font-bold text-green-600">$159,000</div>
            <div className="text-xs text-gray-500">by 2040 goal</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ImpactProjectionCard;
