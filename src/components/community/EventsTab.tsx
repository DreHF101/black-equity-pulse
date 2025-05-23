
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

// Events data for the community page
const upcomingEvents = [
  {
    id: 1,
    title: "Financial Literacy Workshop",
    date: "June 15, 2025",
    time: "6:00 PM - 8:00 PM",
    location: "Community Center",
    type: "In-Person"
  },
  {
    id: 2,
    title: "Investment Basics for Beginners",
    date: "June 22, 2025",
    time: "7:00 PM - 9:00 PM",
    location: "Zoom",
    type: "Virtual"
  },
  {
    id: 3,
    title: "Real Estate Investing Masterclass",
    date: "July 5, 2025",
    time: "10:00 AM - 12:00 PM",
    location: "Public Library, Room 204",
    type: "In-Person"
  },
  {
    id: 4,
    title: "Entrepreneurship Panel Discussion",
    date: "July 12, 2025",
    time: "5:30 PM - 7:30 PM",
    location: "Zoom",
    type: "Virtual"
  }
];

const EventsTab = () => {
  return (
    <div className="grid grid-cols-1 gap-6">
      <h3 className="text-2xl font-semibold">Upcoming Community Events</h3>
      <p className="text-gray-600 mb-4">
        Join us for workshops, networking events, and educational sessions to build knowledge and community connections.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {upcomingEvents.map((event) => (
          <Card key={event.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl">{event.title}</CardTitle>
                  <CardDescription className="mt-2">{event.date} • {event.time}</CardDescription>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full ${event.type === "Virtual" ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"}`}>
                  {event.type}
                </span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600">Location: {event.location}</p>
            </CardContent>
            <CardFooter className="flex justify-end border-t pt-4">
              <Button variant="outline" className="text-green-700 border-green-700 hover:bg-green-50" asChild>
                <Link to={`/event-registration/${event.id}`}>
                  Register
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      <div className="mt-4">
        <Card className="bg-green-50">
          <CardHeader>
            <CardTitle>Host a Community Event</CardTitle>
            <CardDescription>Share your knowledge and expertise with our community</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              If you have expertise in finance, investing, entrepreneurship, or advocacy, consider 
              hosting a workshop or discussion for our community. We provide support with promotion,
              registration, and facilitation.
            </p>
          </CardContent>
          <CardFooter>
            <Button className="bg-green-700 hover:bg-green-800" asChild>
              <Link to="/host-event">
                Propose an Event
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
      
      <div className="flex justify-center mt-4">
        <Button className="bg-green-700 hover:bg-green-800" asChild>
          <Link to="/all-events">
            View Full Calendar <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default EventsTab;
