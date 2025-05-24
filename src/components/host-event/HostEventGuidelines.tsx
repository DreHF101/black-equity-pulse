
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const HostEventGuidelines = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Event Hosting Guidelines</CardTitle>
        <CardDescription>
          Recommendations for creating impactful community events
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="font-semibold text-green-800">Focus Areas</h4>
          <ul className="ml-6 list-disc text-gray-700 space-y-1 mt-1 text-sm">
            <li>Financial literacy and education</li>
            <li>Investment strategies and opportunities</li>
            <li>Business development and entrepreneurship</li>
            <li>Homeownership and generational wealth</li>
            <li>Policy advocacy and systemic change</li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold text-green-800">Best Practices</h4>
          <ul className="ml-6 list-disc text-gray-700 space-y-1 mt-1 text-sm">
            <li>Include actionable, practical takeaways</li>
            <li>Allocate time for Q&A and discussion</li>
            <li>Provide handouts or digital resources</li>
            <li>Consider accessibility needs of all attendees</li>
            <li>Incorporate relevant statistical context</li>
          </ul>
        </div>
        
        <div className="bg-green-50 p-4 rounded-md border border-green-200 mt-4">
          <h4 className="font-semibold text-green-800">Event Review Process</h4>
          <p className="text-gray-700 text-sm mt-1">
            All event proposals are reviewed by our community team within 3-5 business days. 
            We may reach out for additional information or to schedule a brief discussion 
            about your proposed event.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default HostEventGuidelines;
