
import React from 'react';
import { Button } from "@/components/ui/button";

interface HostEventCTAProps {
  onScrollToForm: () => void;
}

const HostEventCTA: React.FC<HostEventCTAProps> = ({ onScrollToForm }) => {
  return (
    <div className="bg-gradient-to-r from-green-800 to-green-700 rounded-lg p-8 text-center text-white mb-8">
      <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Make an Impact?</h2>
      <p className="mb-6 text-green-100 max-w-3xl mx-auto">
        By sharing your knowledge and expertise, you directly contribute to building economic 
        power in the Black community. Submit your event proposal today.
      </p>
      <Button variant="white" size="lg" onClick={onScrollToForm}>
        Start Your Event Proposal
      </Button>
    </div>
  );
};

export default HostEventCTA;
