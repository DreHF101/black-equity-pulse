
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { MessageSquare, Calendar, BookOpen, Calculator } from 'lucide-react';

const CallToAction = () => {
  return (
    <section className="py-16 bg-green-800 text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Start Your Journey Today</h2>
        <p className="text-xl text-green-50 mb-8 max-w-3xl mx-auto">
          Join thousands of community members working together to build economic power and 
          create lasting change. Every action counts toward our 2040 goal.
        </p>
        
        <div className="flex flex-wrap gap-4 justify-center">
          <Button size="lg" className="bg-white text-green-800 hover:bg-gray-100 font-semibold" asChild>
            <Link to="/investment-calculator">
              Calculate Returns <Calculator className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-green-800 font-semibold" asChild>
            <Link to="/forum/new">
              Start a Discussion <MessageSquare className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-green-800 font-semibold" asChild>
            <Link to="/events">
              Find Events <Calendar className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-green-800 font-semibold" asChild>
            <Link to="/resources">
              Get Resources <BookOpen className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
