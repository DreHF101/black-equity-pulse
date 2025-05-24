
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const HostEventFAQ = () => {
  return (
    <div className="mb-12">
      <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">What types of events can I host?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              We welcome workshops, panel discussions, seminars, networking events, and training 
              sessions related to financial education, investment opportunities, entrepreneurship, 
              homeownership, and economic advocacy within the Black community.
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Is there funding available for event hosts?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              We offer limited grants for event hosts based on the event type, expected impact, 
              and alignment with our mission. You can indicate your funding needs in the additional 
              information section of the form.
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Can I charge for my event?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Yes, you may charge a reasonable fee for your event, particularly for specialized 
              workshops or multi-day sessions. We encourage offering a sliding scale or 
              scholarship options to ensure accessibility.
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">What resources do you provide to hosts?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              We offer promotional support through our platform, statistical data for context, 
              attendee registration management, and in some cases, venue partnerships for 
              in-person events. Virtual event hosts receive access to our webinar platform.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default HostEventFAQ;
