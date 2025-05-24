
import { Card, CardContent } from "@/components/ui/card";

const AuthStats = () => {
  return (
    <Card className="bg-green-700 text-white border-none">
      <CardContent className="p-6">
        <h4 className="text-xl font-bold mb-4 text-white">Platform Impact</h4>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">10K+</div>
            <div className="text-sm text-green-100">Active Members</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">$5M+</div>
            <div className="text-sm text-green-100">Invested Capital</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">150+</div>
            <div className="text-sm text-green-100">Funded Projects</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">95%</div>
            <div className="text-sm text-green-100">Success Rate</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AuthStats;
