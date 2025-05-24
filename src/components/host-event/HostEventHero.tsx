
import React from 'react';

const HostEventHero = () => {
  return (
    <div className="relative bg-green-800 rounded-lg overflow-hidden mb-10">
      <div className="absolute inset-0 bg-[url('/placeholder.svg')] opacity-20 bg-center bg-cover"></div>
      <div className="relative px-6 py-12 md:py-16 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
          Host a Community Event
        </h1>
        <p className="text-green-100 mb-8 text-lg max-w-3xl mx-auto">
          Share your knowledge and expertise with our community. Help build economic power by hosting 
          workshops, panel discussions, or networking events focused on financial education, 
          investment opportunities, or addressing systemic disparities.
        </p>
      </div>
    </div>
  );
};

export default HostEventHero;
