
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CalendarIcon, MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";

const FeaturedEventBanner = () => {
  const navigate = useNavigate();

  return (
    <div className="relative bg-green-800 rounded-lg overflow-hidden mb-10">
      <div className="absolute inset-0 bg-[url('/placeholder.svg')] opacity-20 bg-center bg-cover"></div>
      <div className="relative px-6 py-8 md:py-12 md:flex md:items-center md:justify-between">
        <div className="md:max-w-2xl">
          <Badge variant="outline" className="bg-white text-green-700 mb-4">Featured Event</Badge>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Black Economic Empowerment Summit 2025
          </h2>
          <p className="text-green-100 mb-6">
            A three-day virtual conference featuring expert panels, workshops, and networking opportunities 
            focused on wealth-building strategies, investment opportunities, and economic empowerment 
            within the Black community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-4 md:mb-6 text-green-100">
            <div className="flex items-center gap-2">
              <CalendarIcon className="h-5 w-5" />
              <span>June 15-17, 2025</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              <span>Virtual Event</span>
            </div>
          </div>
          <Button variant="white" size="lg" onClick={() => navigate('/event-registration/1')}>
            Register Now
          </Button>
        </div>
        <div className="hidden md:block">
          <div className="bg-white/95 p-6 rounded-lg shadow-lg mt-8 md:mt-0 text-center">
            <h3 className="font-bold text-green-800 text-lg mb-2">Early Bird Registration</h3>
            <p className="text-gray-700 mb-2">Ends May 15, 2025</p>
            <div className="text-3xl font-bold text-green-700">$149</div>
            <p className="text-sm text-gray-600 mt-1">Regular price: $249</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedEventBanner;
