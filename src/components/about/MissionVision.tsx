
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const MissionVision = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      <div>
        <h3 className="text-2xl font-bold mb-4 text-green-700">Our Mission</h3>
        <p className="text-gray-700 mb-6">
          Black Equity Pulse is dedicated to empowering the Black community through 
          comprehensive statistical analysis and investment opportunities. We aim to 
          promote equity, facilitate wealth circulation within the community, and provide 
          the tools and resources needed to make informed financial decisions.
        </p>
        <p className="text-gray-700 mb-6">
          By gathering and analyzing data across key areas affecting the Black community—including 
          education, employment, housing, crime, and income—we provide insights that 
          drive meaningful change and inform strategic investments.
        </p>
        <p className="text-gray-700">
          Our mission is to serve as a financial guide, offering crowdfunding, equity 
          investment opportunities, and educational resources that contribute to flipping 
          the Black-White wealth gap by 2040.
        </p>
      </div>
      
      <div>
        <h3 className="text-2xl font-bold mb-4 text-green-700">Our Vision</h3>
        <p className="text-gray-700 mb-6">
          We envision a future where the Black community has equal access to economic 
          opportunities, financial resources, and the knowledge needed to build generational 
          wealth. Our vision is to create a world where the wealth gap is eliminated, and 
          economic disparities based on race no longer exist.
        </p>
        <p className="text-gray-700 mb-6">
          Through our data-driven approach, we work to identify and address systemic 
          barriers to economic prosperity, while highlighting opportunities for growth, 
          investment, and community development.
        </p>
        <div className="mt-8">
          <Link to="/methodology" className="text-green-700 hover:text-green-800 font-medium inline-flex items-center">
            Learn more about our methodology <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MissionVision;
