
import { Button } from "@/components/ui/button";
import { Calendar, Users } from "lucide-react";
import { Link } from "react-router-dom";

const EventsHero = () => {
  return (
    <div className="relative bg-green-800 rounded-lg overflow-hidden">
      <div className="absolute inset-0 bg-[url('/placeholder.svg')] opacity-20 bg-center bg-cover"></div>
      <div className="relative px-6 py-12 md:py-20 text-center md:text-left md:flex md:items-center md:justify-between">
        <div className="md:max-w-2xl">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Community Events & Workshops
          </h1>
          <p className="text-green-100 mb-8 text-lg">
            Join us for educational workshops, networking opportunities, and community 
            gatherings focused on building economic power within the Black community.
          </p>
          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
            <Button variant="white" size="lg" asChild>
              <Link to="/all-events">
                <Calendar className="mr-2 h-5 w-5" />
                View All Events
              </Link>
            </Button>
            <Button variant="whiteOutline" size="lg" asChild>
              <Link to="/event-registration">
                <Users className="mr-2 h-5 w-5" />
                Register for an Event
              </Link>
            </Button>
          </div>
        </div>
        <div className="hidden md:block">
          <div className="bg-white/95 p-6 rounded-lg shadow-lg mt-8 md:mt-0 max-w-xs">
            <h3 className="font-bold text-green-800 text-lg mb-2">Upcoming this month</h3>
            <div className="text-gray-800">
              <div className="flex justify-between mb-2 font-medium">
                <span>Financial workshops</span>
                <span>7</span>
              </div>
              <div className="flex justify-between mb-2 font-medium">
                <span>Networking events</span>
                <span>4</span>
              </div>
              <div className="flex justify-between mb-2 font-medium">
                <span>Community forums</span>
                <span>3</span>
              </div>
              <div className="flex justify-between font-medium">
                <span>Investment sessions</span>
                <span>5</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventsHero;
