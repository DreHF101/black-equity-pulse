
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarIcon, Users } from "lucide-react";

interface EventSummaryProps {
  event: {
    id: number;
    title: string;
    date: string;
    time: string;
    location: string;
    description: string;
    category?: string;
    type?: string;
    virtual?: boolean;
  };
}

const EventSummary = ({ event }: EventSummaryProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Event Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h3 className="font-semibold text-lg">{event.title}</h3>
          <p className="text-gray-600">{event.description}</p>
        </div>
        
        <div className="space-y-2 border-t pt-4">
          <div className="flex items-start gap-2">
            <CalendarIcon className="h-5 w-5 text-green-700 mt-0.5" />
            <div>
              <p className="font-medium">Date & Time</p>
              <p className="text-gray-600">{event.date}<br />{event.time}</p>
            </div>
          </div>
          
          <div className="flex items-start gap-2">
            <Users className="h-5 w-5 text-green-700 mt-0.5" />
            <div>
              <p className="font-medium">Location</p>
              <p className="text-gray-600">{event.location}</p>
            </div>
          </div>
        </div>
        
        <div className="border-t pt-4">
          <h4 className="font-medium mb-2">What to expect:</h4>
          <ul className="list-disc list-inside space-y-1 text-gray-600">
            <li>Expert speakers and panel discussions</li>
            <li>Networking opportunities</li>
            <li>Workshops and hands-on activities</li>
            <li>Resource materials and guides</li>
            <li>Community building</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default EventSummary;
