
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, MapPin, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const featuredEvent = {
  id: 1,  // Added id for the featured event
  title: "Black Economic Empowerment Summit",
  date: "July 15-17, 2025",
  location: "Atlanta Convention Center",
  time: "9:00 AM - 5:00 PM",
  description: "A three-day summit bringing together financial experts, community leaders, and policymakers to discuss strategies for closing the racial wealth gap and building economic power within the Black community.",
  speakers: [
    "Dr. Alicia Johnson - Economic Policy Expert",
    "Marcus Washington - Community Investment Strategist",
    "Tanya Greene - Financial Literacy Advocate",
    "James Wilson - Urban Development Specialist"
  ],
  image: "/placeholder.svg"
};

const EventsHighlight = () => {
  return (
    <div className="relative">
      <h2 className="text-3xl font-bold mb-6">Featured Event</h2>
      
      <Card className="overflow-hidden border-0 shadow-lg">
        <div className="flex flex-col lg:flex-row">
          <div className="lg:w-1/3 h-60 lg:h-auto bg-gray-200">
            <img 
              src={featuredEvent.image} 
              alt={featuredEvent.title} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:w-2/3">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-green-800 mb-2">{featuredEvent.title}</h3>
                  <div className="flex flex-col sm:flex-row sm:gap-6 text-gray-600">
                    <div className="flex items-center mb-2 sm:mb-0">
                      <Calendar className="h-4 w-4 mr-2" />
                      {featuredEvent.date}
                    </div>
                    <div className="flex items-center mb-2 sm:mb-0">
                      <MapPin className="h-4 w-4 mr-2" />
                      {featuredEvent.location}
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2" />
                      {featuredEvent.time}
                    </div>
                  </div>
                </div>
                <Button className="bg-green-700 hover:bg-green-800 whitespace-nowrap" asChild>
                  <Link to={`/event-registration/${featuredEvent.id}`}>
                    Register Now
                  </Link>
                </Button>
              </div>
              
              <p className="text-gray-600 mb-6">
                {featuredEvent.description}
              </p>
              
              <div>
                <h4 className="font-semibold text-lg mb-2">Featured Speakers:</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {featuredEvent.speakers.map((speaker, index) => (
                    <li key={index} className="flex items-center">
                      <div className="h-2 w-2 rounded-full bg-green-700 mr-2"></div>
                      {speaker}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default EventsHighlight;
