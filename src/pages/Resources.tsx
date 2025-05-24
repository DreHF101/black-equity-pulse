
import React from 'react';

const Resources = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Educational Resources
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Comprehensive resources to support your financial education and wealth-building journey.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Investment Guides</h3>
            <p className="text-gray-600 mb-4">
              Learn the fundamentals of investing, portfolio management, and risk assessment.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Getting Started with Investing</li>
              <li>• Portfolio Diversification Strategies</li>
              <li>• Understanding Market Risks</li>
              <li>• Building Long-term Wealth</li>
            </ul>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Community Economics</h3>
            <p className="text-gray-600 mb-4">
              Understand how economic circulation within the Black community builds collective wealth.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Supporting Black-Owned Businesses</li>
              <li>• Community Development Finance</li>
              <li>• Cooperative Economics</li>
              <li>• Wealth Gap Analysis</li>
            </ul>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Financial Planning</h3>
            <p className="text-gray-600 mb-4">
              Tools and strategies for personal financial management and planning.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Budgeting and Expense Tracking</li>
              <li>• Emergency Fund Building</li>
              <li>• Retirement Planning</li>
              <li>• Tax Optimization</li>
            </ul>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-4">Statistical Resources</h3>
            <p className="text-gray-600 mb-4">
              Data and research on economic disparities and community progress.
            </p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>• Wealth Gap Statistics</li>
              <li>• Employment Data Analysis</li>
              <li>• Housing Market Trends</li>
              <li>• Educational Achievement Data</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;
