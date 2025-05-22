
import { Button } from "@/components/ui/button";
import { Calendar, Users } from "lucide-react";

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
        <Button variant="outline" size="lg" className="border-2 border-white text-white hover:bg-green-700">
          <Users className="mr-2 h-5 w-5" />
          Host an Event
        </Button>
        <Button size="lg" className="bg-white text-green-800 hover:bg-gray-100 border-2 border-white">
          <Calendar className="mr-2 h-5 w-5" />
          View Hosting Guidelines
        </Button>
      </div>
    </div>
  );
};

export default EventsCallToAction;
