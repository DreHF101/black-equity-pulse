
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const HostEventMetrics = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Event Impact Metrics</CardTitle>
        <CardDescription>
          How community events contribute to our mission
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
          <span className="text-gray-700">Events Hosted (2024)</span>
          <span className="text-green-700 font-semibold">124</span>
        </div>
        
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
          <span className="text-gray-700">Total Participants</span>
          <span className="text-green-700 font-semibold">3,450+</span>
        </div>
        
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
          <span className="text-gray-700">Investment Knowledge Gain</span>
          <span className="text-green-700 font-semibold">62%</span>
        </div>
        
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
          <span className="text-gray-700">New Investors Created</span>
          <span className="text-green-700 font-semibold">875</span>
        </div>
        
        <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
          <div className="bg-green-600 h-full rounded-full" style={{ width: "67%" }}></div>
        </div>
        <p className="text-xs text-center text-gray-500">
          67% progress toward our 2024 goal of 5,000 participants
        </p>
      </CardContent>
    </Card>
  );
};

export default HostEventMetrics;
