
import { useState } from "react";
import EventsHero from "@/components/events/EventsHero";
import EventsCalendar from "@/components/events/EventsCalendar";
import EventsList from "@/components/events/EventsList";
import EventFilters from "@/components/events/EventFilters";
import EventsHighlight from "@/components/events/EventsHighlight";
import UpcomingWorkshops from "@/components/events/UpcomingWorkshops";
import EventsCallToAction from "@/components/events/EventsCallToAction";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Events = () => {
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterType, setFilterType] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [viewMode, setViewMode] = useState<"list" | "calendar">("list");
  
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
      <EventsCallToAction />
    </div>
  );
};

export default Events;
