
import React from 'react';
import DisparitiesVisualization from "@/components/community/DisparitiesVisualization";

const HostEventStats = () => {
  return (
    <div className="mt-12 mb-12">
      <h2 className="text-2xl font-bold mb-6">Statistical Context for Community Education</h2>
      <p className="mb-6 text-gray-600 max-w-4xl">
        Community-led education and events play a critical role in addressing systemic 
        disparities and creating pathways to economic empowerment. The data below highlights 
        why these initiatives are crucial to our mission.
      </p>
      
      <DisparitiesVisualization />
    </div>
  );
};

export default HostEventStats;
