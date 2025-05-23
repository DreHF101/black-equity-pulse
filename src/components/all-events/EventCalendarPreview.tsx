
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, CalendarIcon, Clock, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { eventData } from "@/components/events/EventsData";
import { Badge } from "@/components/ui/badge";

const EventCalendarPreview = () => {
  // Get next 3 upcoming events for preview
  const upcomingEvents = eventData.slice(0, 3);
  
  return (
    <div className="mb-16">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Upcoming Events Calendar</h2>
        <Button variant="outline" className="border-green-700 text-green-700 hover:bg-green-50" asChild>
          <Link to="/events?view=calendar">
            View Full Calendar
          </Link>
        </Button>
      </div>
      <Card className="border-gray-200">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Calendar Preview Section */}
            <div className="text-center p-6 border border-dashed border-gray-300 rounded-lg">
              <Calendar className="h-12 w-12 mx-auto text-green-700 mb-4" />
              <h3 className="text-lg font-medium text-gray-700 mb-2">Interactive Calendar</h3>
              <p className="text-gray-500 mb-4">
                View all events in calendar format with filtering options by category, type, and location.
              </p>
              <Button className="bg-green-700 hover:bg-green-800" asChild>
                <Link to="/events?view=calendar">
                  View Calendar
                </Link>
              </Button>
            </div>
            
            {/* Upcoming Events List */}
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Next 3 Events</h3>
              <div className="space-y-3">
                {upcomingEvents.map((event) => (
                  <div key={event.id} className="p-3 border border-gray-200 rounded-lg hover:border-green-300 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-gray-900 text-sm">{event.title}</h4>
                      <Badge 
                        variant={event.virtual ? "outline" : "default"} 
                        className={event.virtual ? "border-blue-400 text-blue-500 text-xs" : "bg-green-700 text-xs"}
                      >
                        {event.virtual ? "Virtual" : "In-Person"}
                      </Badge>
                    </div>
                    <div className="flex flex-col gap-1 text-xs text-gray-600">
                      <div className="flex items-center">
                        <CalendarIcon className="h-3 w-3 mr-1 text-green-700" />
                        {event.date}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-3 w-3 mr-1 text-green-700" />
                        {event.time}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-3 w-3 mr-1 text-green-700" />
                        {event.location}
                      </div>
                      {event.attendees && (
                        <div className="flex items-center">
                          <Users className="h-3 w-3 mr-1 text-green-700" />
                          {event.attendees} registered
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm" className="border-green-700 text-green-700 hover:bg-green-50" asChild>
                  <Link to="/events">
                    View All Events
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EventCalendarPreview;
