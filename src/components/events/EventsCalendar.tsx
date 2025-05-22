
import { useState } from "react";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CalendarIcon, Clock, MapPin, Users } from "lucide-react";
import { eventData } from "./EventsData";
import { addDays, format, isSameDay, parseISO } from "date-fns";

interface EventsCalendarProps {
  filterCategory: string;
  filterType: string;
}

const EventsCalendar = ({ filterCategory, filterType }: EventsCalendarProps) => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  // Filter events based on category and type
  const filteredEvents = eventData.filter((event) => {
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

  // Convert event dates from strings to Date objects
  const eventsByDate = filteredEvents.map((event) => {
    const eventDate = parseISO(event.dateISO);
    return { ...event, eventDate };
  });

  // Get events for the selected date
  const eventsOnSelectedDate = eventsByDate.filter(
    (event) => selectedDate && isSameDay(event.eventDate, selectedDate)
  );

  // Function to highlight dates with events
  const isDayWithEvent = (day: Date) => {
    return eventsByDate.some((event) => isSameDay(event.eventDate, day));
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      <div className="lg:w-1/2 xl:w-2/5 bg-white p-4 rounded-lg shadow-md">
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={setSelectedDate}
          className="rounded-md"
          modifiersStyles={{
            selected: {
              backgroundColor: "#15803d", // green-700
              color: "white"
            }
          }}
          modifiers={{
            hasEvent: (date) => isDayWithEvent(date)
          }}
          modifiersClassNames={{
            hasEvent: "font-bold border border-green-500"
          }}
        />
        
        <div className="mt-4 text-sm text-gray-600">
          <div className="flex items-center mb-2">
            <div className="h-3 w-3 rounded-full bg-green-700 mr-2"></div>
            <span>Selected date</span>
          </div>
          <div className="flex items-center">
            <div className="h-3 w-3 border border-green-500 mr-2"></div>
            <span>Date with events</span>
          </div>
        </div>
      </div>
      
      <div className="lg:w-1/2 xl:w-3/5">
        <div className="bg-white rounded-lg shadow-md p-4">
          <h3 className="text-xl font-bold mb-4">
            {selectedDate ? (
              <>Events on {format(selectedDate, "MMMM d, yyyy")}</>
            ) : (
              <>Select a date</>
            )}
          </h3>
          
          {eventsOnSelectedDate.length > 0 ? (
            <div className="space-y-4">
              {eventsOnSelectedDate.map((event) => (
                <div key={event.id} className="border rounded-lg p-4 hover:border-green-500">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold">{event.title}</h4>
                    <Badge 
                      variant={event.virtual ? "outline" : "default"} 
                      className={event.virtual ? "border-blue-400 text-blue-500" : "bg-green-700"}
                    >
                      {event.virtual ? "Virtual" : "In-Person"}
                    </Badge>
                  </div>
                  <div className="flex flex-col gap-2 text-gray-600 text-sm mb-3">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2 text-green-700" />
                      {event.time}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2 text-green-700" />
                      {event.location}
                    </div>
                  </div>
                  <Button 
                    size="sm" 
                    className="bg-green-700 hover:bg-green-800"
                  >
                    Register
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              {selectedDate ? "No events scheduled for this date." : "Please select a date to view events."}
            </div>
          )}
        </div>
      </div>
      
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Event Details</DialogTitle>
          </DialogHeader>
          <DialogDescription>
            View full event details and registration options.
          </DialogDescription>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default EventsCalendar;
