
import { DollarSign } from "lucide-react";

const WhyInvest = () => {
  return (
    <div className="max-w-4xl mx-auto mb-12 p-6 bg-green-50 rounded-lg border border-green-100">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-green-800">Why Invest in the Black Community?</h2>
        <div className="bg-white rounded-full p-3 shadow-md">
          <DollarSign className="h-8 w-8 text-green-700" />
        </div>
      </div>
      <p className="mb-6 text-gray-700">
        By investing in Black-owned businesses and community projects, you're helping to address historical 
        inequities and create sustainable wealth within the Black community. Our goal is to flip the Black-White 
        wealth gap by 2040 through strategic investments and community empowerment.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-bold mb-1">7.8x</h3>
          <p className="text-sm text-gray-600">Current Black-White wealth gap ratio</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-bold mb-1">$24,100</h3>
          <p className="text-sm text-gray-600">Median Black household net worth</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-bold mb-1">$188,200</h3>
          <p className="text-sm text-gray-600">Median White household net worth</p>
        </div>
      </div>
    </div>
  );
};

export default WhyInvest;
