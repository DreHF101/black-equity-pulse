
import { BarChart3, DollarSign, Users, TrendingUp } from "lucide-react";

const AuthBenefits = () => {
  const benefits = [
    {
      icon: BarChart3,
      title: "Access Exclusive Analytics",
      description: "Get detailed statistical insights into Black community progress and wealth-building opportunities"
    },
    {
      icon: DollarSign,
      title: "Investment Opportunities",
      description: "Discover and invest in Black-owned businesses and community-focused investment funds"
    },
    {
      icon: Users,
      title: "Community Network",
      description: "Connect with like-minded investors and entrepreneurs in our exclusive community forum"
    },
    {
      icon: TrendingUp,
      title: "Wealth Building Tools",
      description: "Access our investment journey assessment and personalized wealth-building strategies"
    }
  ];

  return (
    <div>
      <h3 className="text-2xl font-bold mb-6 text-gray-900">
        Why Join Black Equity Pulse?
      </h3>
      <div className="space-y-6">
        {benefits.map((benefit, index) => {
          const Icon = benefit.icon;
          return (
            <div key={index} className="flex items-start gap-4">
              <div className="bg-green-100 p-3 rounded-full flex-shrink-0">
                <Icon className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2 text-gray-900">{benefit.title}</h4>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AuthBenefits;
