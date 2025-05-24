
import React from 'react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Target } from 'lucide-react';

const MissionStatement = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <Alert className="max-w-4xl mx-auto border-green-200 bg-green-50">
          <Target className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800 text-lg">
            <strong>Our Revolutionary Mission:</strong> We're building a comprehensive platform that combines 
            statistical analysis, crowdfunding, and investment opportunities to create a revolutionary 
            ecosystem for Black economic empowerment. Through data-driven insights and community investment, 
            we're working to flip the Black-White wealth gap by 2040.
          </AlertDescription>
        </Alert>
      </div>
    </section>
  );
};

export default MissionStatement;
