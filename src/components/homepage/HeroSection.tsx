
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-r from-green-800 to-green-700 text-white py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">
            Building Economic Power in the Black Community
          </h1>
          <p className="text-xl text-green-50 mb-8 max-w-3xl mx-auto">
            Empowering Black people to invest and circulate wealth within our community. 
            Together, we're working to flip the Black-White wealth gap by 2040.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="bg-white text-green-800 hover:bg-gray-100 font-semibold" asChild>
              <Link to="/investment-journey">
                Start Investing <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-green-800 font-semibold" asChild>
              <Link to="/statistics">
                View Statistics
              </Link>
            </Button>
            <Button size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-green-800 font-semibold" asChild>
              <Link to="/forum">
                Join Community
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
