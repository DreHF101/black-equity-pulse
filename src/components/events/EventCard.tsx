
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { CalendarIcon, Clock, MapPin, Users } from "lucide-react";
import { Link } from "react-router-dom";

interface EventCardProps {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  virtual: boolean;
  type: string;
  attendees?: string;
}

const EventCard = ({
  id,
  title,
  date,
  time,
  location,
  description,
  virtual,
  type,
  attendees
}: EventCardProps) => {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start mb-2">
          <Badge 
            variant={virtual ? "outline" : "default"} 
            className={virtual ? "border-blue-400 text-blue-500" : "bg-green-700"}
          >
            {virtual ? "Virtual" : "In-Person"}
          </Badge>
          <Badge variant="outline" className="border-gray-300">
            {type}
          </Badge>
        </div>
        <h3 className="text-xl font-bold">{title}</h3>
      </CardHeader>
      
      <CardContent className="pb-2 flex-grow">
        <div className="flex flex-col gap-2 text-gray-600 text-sm mb-4">
          <div className="flex items-center">
            <CalendarIcon className="h-4 w-4 mr-2 text-green-700" />
            {date}
          </div>
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-2 text-green-700" />
            {time}
          </div>
          <div className="flex items-center">
            <MapPin className="h-4 w-4 mr-2 text-green-700" />
            {location}
          </div>
          {attendees && (
            <div className="flex items-center">
              <Users className="h-4 w-4 mr-2 text-green-700" />
              {attendees} registered
            </div>
          )}
        </div>
        <p className="text-gray-600 line-clamp-3">{description}</p>
      </CardContent>
      
      <CardFooter className="pt-4">
        <Button className="w-full bg-green-700 hover:bg-green-800" asChild>
          <Link to={`/event-registration/${id}`}>
            Register
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default EventCard;
