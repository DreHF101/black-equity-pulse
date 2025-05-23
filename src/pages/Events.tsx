
import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import EventsHero from "@/components/events/EventsHero";
import EventsCalendar from "@/components/events/EventsCalendar";
import EventsList from "@/components/events/EventsList";
import EventFilters from "@/components/events/EventFilters";
import EventsHighlight from "@/components/events/EventsHighlight";
import UpcomingWorkshops from "@/components/events/UpcomingWorkshops";
import EventsCallToAction from "@/components/events/EventsCallToAction";
import StatisticalInsights from "@/components/events/StatisticalInsights";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { ArrowRight, Calendar, Users } from "lucide-react";

const Events = () => {
  const [searchParams] = useSearchParams();
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterType, setFilterType] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [viewMode, setViewMode] = useState<"list" | "calendar">("list");
  
  // Check URL parameters on component mount
  useEffect(() => {
    const viewParam = searchParams.get("view");
    if (viewParam === "calendar") {
      setViewMode("calendar");
    }
  }, [searchParams]);
  
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <EventsHero />
      
      {/* Featured Events Highlight */}
      <div className="my-12">
        <EventsHighlight />
      </div>
      
      {/* Filters and View Toggle */}
      <div className="mb-8">
        <EventFilters 
          searchQuery={searchQuery} 
          setSearchQuery={setSearchQuery}
          filterCategory={filterCategory} 
          setFilterCategory={setFilterCategory}
          filterType={filterType} 
          setFilterType={setFilterType}
          viewMode={viewMode}
          setViewMode={setViewMode}
        />
      </div>
      
      {/* Events Display (List or Calendar) */}
      <div className="mb-12">
        {viewMode === "list" ? (
          <EventsList 
            searchQuery={searchQuery}
            filterCategory={filterCategory}
            filterType={filterType}
          />
        ) : (
          <EventsCalendar 
            filterCategory={filterCategory}
            filterType={filterType}
          />
        )}
        
        {/* View All Events Button */}
        <div className="mt-8 text-center">
          <Button asChild size="lg" className="bg-green-700 hover:bg-green-800">
            <Link to="/all-events">
              View All Events <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
      
      {/* Statistical Context Section */}
      <div className="mb-16 pt-8 border-t border-gray-200">
        <StatisticalInsights />
      </div>
      
      {/* Specialized Workshops Section */}
      <div className="mb-16">
        <h2 className="text-3xl font-bold mb-4">Financial Education Workshops</h2>
        <p className="text-gray-600 mb-6">
          Join our specialized workshops designed to address wealth disparities and provide actionable 
          financial strategies for the Black community.
        </p>
        
        <Tabs defaultValue="investing" className="w-full">
          <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 mb-6">
            <TabsTrigger value="investing">Investment Basics</TabsTrigger>
            <TabsTrigger value="homeownership">Homeownership</TabsTrigger>
            <TabsTrigger value="entrepreneurship">Entrepreneurship</TabsTrigger>
          </TabsList>
          
          <TabsContent value="investing">
            <UpcomingWorkshops category="investing" />
          </TabsContent>
          
          <TabsContent value="homeownership">
            <UpcomingWorkshops category="homeownership" />
          </TabsContent>
          
          <TabsContent value="entrepreneurship">
            <UpcomingWorkshops category="entrepreneurship" />
          </TabsContent>
        </Tabs>
      </div>
      
      {/* Call to Action */}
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
          <Button variant="white" size="lg" asChild>
            <Link to="/event-registration">
              <Calendar className="mr-2 h-5 w-5" />
              Register for an Event
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Events;
