
import React from 'react';

const Homepage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Building Economic Power in the Black Community
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Empowering Black people to invest and circulate wealth within our community. 
          Together, we're working to flip the Black-White wealth gap by 2040.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Community Investment</h3>
            <p className="text-gray-600">
              Discover investment opportunities focused on Black-owned businesses and community development.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Financial Education</h3>
            <p className="text-gray-600">
              Access resources and tools to build financial literacy and wealth-building strategies.
            </p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Statistical Analysis</h3>
            <p className="text-gray-600">
              Data-driven insights on economic disparities and community progress tracking.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
