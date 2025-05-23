
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { CalendarIcon, Clock, MapPin, Users, ExternalLink } from "lucide-react";
import { useState } from "react";
import { eventData } from "./EventsData";
import { Link } from "react-router-dom";

interface EventsListProps {
  searchQuery: string;
  filterCategory: string;
  filterType: string;
}

const EventsList = ({ searchQuery, filterCategory, filterType }: EventsListProps) => {
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredEvents = eventData.filter((event) => {
    // Apply search filter
    if (searchQuery && !event.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !event.description.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }

    // Apply category filter
    if (filterCategory !== "all" && event.category !== filterCategory) {
      return false;
    }
    
    // Apply type filter
    if (filterType !== "all" && event.type !== filterType) {
      return false;
    }
    
    return true;
  });

  const visibleEvents = filteredEvents.slice(0, visibleCount);
  
  const loadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 6, filteredEvents.length));
  };

  if (filteredEvents.length === 0) {
    return (
      <div className="text-center py-12">
        <h3 className="text-xl font-medium mb-2">No events found</h3>
        <p className="text-gray-500">
          Try adjusting your filters or search query to find events.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleEvents.map((event) => (
          <Card key={event.id} className="h-full flex flex-col">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start mb-2">
                <Badge 
                  variant={event.virtual ? "outline" : "default"} 
                  className={event.virtual ? "border-blue-400 text-blue-500" : "bg-green-700"}
                >
                  {event.virtual ? "Virtual" : "In-Person"}
                </Badge>
                <Badge variant="outline" className="border-gray-300">
                  {event.type}
                </Badge>
              </div>
              <h3 className="text-xl font-bold">{event.title}</h3>
            </CardHeader>
            
            <CardContent className="pb-2 flex-grow">
              <div className="flex flex-col gap-2 text-gray-600 text-sm mb-4">
                <div className="flex items-center">
                  <CalendarIcon className="h-4 w-4 mr-2 text-green-700" />
                  {event.date}
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-2 text-green-700" />
                  {event.time}
                </div>
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2 text-green-700" />
                  {event.location}
                </div>
                {event.attendees && (
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-2 text-green-700" />
                    {event.attendees} registered
                  </div>
                )}
              </div>
              <p className="text-gray-600 line-clamp-3">{event.description}</p>
            </CardContent>
            
            <CardFooter className="pt-4">
              <Button className="w-full bg-green-700 hover:bg-green-800" asChild>
                <Link to={`/event-registration/${event.id}`}>
                  Register
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      {filteredEvents.length > visibleCount && (
        <div className="text-center mt-8">
          <Button onClick={loadMore} variant="outline">
            Load More Events
          </Button>
        </div>
      )}
    </>
  );
};

export default EventsList;
