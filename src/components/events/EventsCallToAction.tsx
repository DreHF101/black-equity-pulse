
import { Button } from "@/components/ui/button";
import { Calendar, Users } from "lucide-react";
import { Link } from "react-router-dom";

const EventsCallToAction = () => {
  return (
    <div className="bg-gradient-to-r from-green-800 to-green-700 rounded-lg p-8 text-white text-center mb-8">
      <h2 className="text-2xl md:text-3xl font-bold mb-4">Host a Community Event</h2>
      <p className="mb-6 text-green-100 max-w-3xl mx-auto">
        Help build economic power in our community by hosting a workshop, panel discussion, 
        or networking event focused on financial education, investment opportunities, 
        or addressing systemic disparities.
      </p>
      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <Button variant="whiteOutline" size="lg" asChild>
          <Link to="/host-event">
            <Users className="mr-2 h-5 w-5" />
            Host an Event
          </Link>
        </Button>
        <Button variant="white" size="lg">
          <Calendar className="mr-2 h-5 w-5" />
          View Hosting Guidelines
        </Button>
      </div>
    </div>
  );
};

export default EventsCallToAction;
