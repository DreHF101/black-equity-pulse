
import { BarChart2 } from "lucide-react";

const EquityHeader = () => {
  return (
    <div className="max-w-4xl mx-auto mb-12">
      <div className="flex items-center gap-4 mb-4">
        <div className="bg-purple-100 p-3 rounded-full">
          <BarChart2 className="h-8 w-8 text-purple-600" />
        </div>
        <h1 className="text-4xl font-bold">Equity Crowdfunding</h1>
      </div>
      
      <p className="text-lg text-gray-600 mb-6">
        Invest in early-stage Black-owned businesses and become a shareholder in the next generation of 
        innovative startups. Our equity crowdfunding platform connects investors with pre-vetted, 
        high-potential startups driving wealth creation within the Black community.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-purple-50 p-5 rounded-lg border border-purple-100">
          <h3 className="font-bold text-xl mb-1">$25</h3>
          <p className="text-sm text-gray-600">Minimum investment</p>
        </div>
        <div className="bg-purple-50 p-5 rounded-lg border border-purple-100">
          <h3 className="font-bold text-xl mb-1">143%</h3>
          <p className="text-sm text-gray-600">Average ROI across portfolio</p>
        </div>
        <div className="bg-purple-50 p-5 rounded-lg border border-purple-100">
          <h3 className="font-bold text-xl mb-1">56</h3>
          <p className="text-sm text-gray-600">Active startup investments</p>
        </div>
      </div>
    </div>
  );
};

export default EquityHeader;
