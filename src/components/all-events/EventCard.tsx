
import { Card, CardContent, CardHeader, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Clock, Users, CalendarIcon } from "lucide-react";

interface EventCardProps {
  event: any;
  displayMode: "grid" | "list";
  onRegister: () => void;
}

const EventCard = ({ event, displayMode, onRegister }: EventCardProps) => {
  if (displayMode === "list") {
    return (
      <Card className="hover:shadow-md transition-shadow">
        <div className="flex flex-col md:flex-row">
          <div className="p-6 flex-grow">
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
            <h3 className="text-xl font-bold mb-3">{event.title}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-600 text-sm mb-4">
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
            <p className="text-gray-600 mb-4">{event.description}</p>
          </div>
          <div className="p-6 md:pl-0 md:flex md:flex-col md:justify-center">
            <Button className="w-full bg-green-700 hover:bg-green-800" onClick={onRegister}>
              Register
            </Button>
          </div>
        </div>
      </Card>
    );
  }
  
  return (
    <Card className="h-full flex flex-col hover:shadow-md transition-shadow">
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
      
      <CardFooter className="pt-4 mt-auto">
        <Button className="w-full bg-green-700 hover:bg-green-800" onClick={onRegister}>
          Register
        </Button>
      </CardFooter>
    </Card>
  );
};

export default EventCard;
