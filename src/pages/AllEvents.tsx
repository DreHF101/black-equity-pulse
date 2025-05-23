
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

// Import event data
import { eventData } from "@/components/events/EventsData";

// Import new components
import FeaturedEventBanner from "@/components/all-events/FeaturedEventBanner";
import EventFiltersSearch from "@/components/all-events/EventFiltersSearch";
import EventCategoryTabs from "@/components/all-events/EventCategoryTabs";
import CommunityEngagementSection from "@/components/all-events/CommunityEngagementSection";
import EventCalendarPreview from "@/components/all-events/EventCalendarPreview";
import NewsletterSignup from "@/components/all-events/NewsletterSignup";

const AllEvents = () => {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterLocation, setFilterLocation] = useState<string>("all");
  const [events, setEvents] = useState(eventData);
  const [displayMode, setDisplayMode] = useState<"grid" | "list">("grid");
  const navigate = useNavigate();
  
  // Extract unique locations from eventData
  const uniqueLocations = [...new Set(eventData.map(event => 
    event.virtual ? "Virtual" : event.location.split(',')[0].trim()
  ))];
  
  // Filter events based on search query and filters
  useEffect(() => {
    let filteredEvents = [...eventData];
    
    // Apply search filter
    if (searchQuery) {
      filteredEvents = filteredEvents.filter(event => 
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        event.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Apply category filter
    if (filterCategory !== "all") {
      filteredEvents = filteredEvents.filter(event => event.category === filterCategory);
    }
    
    // Apply type filter
    if (filterType !== "all") {
      filteredEvents = filteredEvents.filter(event => event.type === filterType);
    }
    
    // Apply location filter
    if (filterLocation !== "all") {
      filteredEvents = filteredEvents.filter(event => {
        if (filterLocation === "Virtual") {
          return event.virtual;
        } else {
          return !event.virtual && event.location.includes(filterLocation);
        }
      });
    }
    
    setEvents(filteredEvents);
  }, [searchQuery, filterCategory, filterType, filterLocation]);
  
  // Updated handleRegister function to navigate to the event registration page
  const handleRegister = (eventId: number) => {
    navigate(`/event-registration/${eventId}`);
  };
  
  // Categorized events for tabs
  const financialEvents = events.filter(event => event.category === "finance");
  const investmentEvents = events.filter(event => event.category === "investment");
  const communityEvents = events.filter(event => event.category === "community");
  const educationalEvents = events.filter(event => event.category === "education");
  
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">Community Events & Workshops</h1>
        <p className="text-lg text-gray-700 max-w-3xl">
          Explore our upcoming events focused on financial education, community investment, and economic 
          empowerment within the Black community. Join us to learn, network, and participate in initiatives 
          designed to address the wealth gap.
        </p>
      </div>
      
      {/* Featured Event Banner */}
      <FeaturedEventBanner />
      
      {/* Search and Filter Controls */}
      <EventFiltersSearch
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
        filterType={filterType}
        setFilterType={setFilterType}
        filterLocation={filterLocation}
        setFilterLocation={setFilterLocation}
        uniqueLocations={uniqueLocations}
        eventsCount={events.length}
        displayMode={displayMode}
        setDisplayMode={setDisplayMode}
      />
      
      {/* Event Categories Tabs */}
      <EventCategoryTabs
        events={events}
        financialEvents={financialEvents}
        investmentEvents={investmentEvents}
        communityEvents={communityEvents}
        educationalEvents={educationalEvents}
        displayMode={displayMode}
        handleRegister={handleRegister}
      />
      
      {/* Community Engagement Section */}
      <CommunityEngagementSection />
      
      {/* Event Calendar Preview */}
      <EventCalendarPreview />
      
      {/* Newsletter Signup */}
      <NewsletterSignup />
    </div>
  );
};

export default AllEvents;
