import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Clock, Users, Filter, Search, CalendarIcon, TrendingUp, GraduationCap, Briefcase } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// Import event data
import { eventData } from "@/components/events/EventsData";

// Event Card Component
interface EventCardProps {
  event: any;
  displayMode: "grid" | "list";
  onRegister: () => void;
}

const EventCard = ({ event, displayMode, onRegister }: EventCardProps) => {
  if (displayMode === "list") {
    return (
      <Card className="hover:shadow-md transition-shadow">
        <div className="flex flex-col md:flex-row">
          <div className="p-6 flex-grow">
            <div className="flex justify-between items-start mb-2">
              <Badge 
                variant={event.virtual ? "outline" : "default"} 
                className={event.virtual ? "border-blue-400 text-blue-500" : "bg-green-700"}
              >
                {event.virtual ? "Virtual" : "In-Person"}
              </Badge>
              <Badge variant="outline" className="border-gray-300">
                {event.type}
              </Badge>
            </div>
            <h3 className="text-xl font-bold mb-3">{event.title}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-gray-600 text-sm mb-4">
              <div className="flex items-center">
                <CalendarIcon className="h-4 w-4 mr-2 text-green-700" />
                {event.date}
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2 text-green-700" />
                {event.time}
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-green-700" />
                {event.location}
              </div>
              {event.attendees && (
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-2 text-green-700" />
                  {event.attendees} registered
                </div>
              )}
            </div>
            <p className="text-gray-600 mb-4">{event.description}</p>
          </div>
          <div className="p-6 md:pl-0 md:flex md:flex-col md:justify-center">
            <Button className="w-full bg-green-700 hover:bg-green-800" onClick={onRegister}>
              Register
            </Button>
          </div>
        </div>
      </Card>
    );
  }
  
  return (
    <Card className="h-full flex flex-col hover:shadow-md transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start mb-2">
          <Badge 
            variant={event.virtual ? "outline" : "default"} 
            className={event.virtual ? "border-blue-400 text-blue-500" : "bg-green-700"}
          >
            {event.virtual ? "Virtual" : "In-Person"}
          </Badge>
          <Badge variant="outline" className="border-gray-300">
            {event.type}
          </Badge>
        </div>
        <h3 className="text-xl font-bold">{event.title}</h3>
      </CardHeader>
      
      <CardContent className="pb-2 flex-grow">
        <div className="flex flex-col gap-2 text-gray-600 text-sm mb-4">
          <div className="flex items-center">
            <CalendarIcon className="h-4 w-4 mr-2 text-green-700" />
            {event.date}
          </div>
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-2 text-green-700" />
            {event.time}
          </div>
          <div className="flex items-center">
            <MapPin className="h-4 w-4 mr-2 text-green-700" />
            {event.location}
          </div>
          {event.attendees && (
            <div className="flex items-center">
              <Users className="h-4 w-4 mr-2 text-green-700" />
              {event.attendees} registered
            </div>
          )}
        </div>
        <p className="text-gray-600 line-clamp-3">{event.description}</p>
      </CardContent>
      
      <CardFooter className="pt-4 mt-auto">
        <Button className="w-full bg-green-700 hover:bg-green-800" onClick={onRegister}>
          Register
        </Button>
      </CardFooter>
    </Card>
  );
};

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
      
      {/* Search and Filter Controls */}
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 h-4 w-4" />
            <Input
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger>
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="finance">Financial Education</SelectItem>
              <SelectItem value="investment">Investment Opportunities</SelectItem>
              <SelectItem value="community">Community Building</SelectItem>
              <SelectItem value="education">Educational Resources</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger>
              <SelectValue placeholder="Event Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="workshop">Workshop</SelectItem>
              <SelectItem value="seminar">Seminar</SelectItem>
              <SelectItem value="networking">Networking</SelectItem>
              <SelectItem value="panel">Panel Discussion</SelectItem>
              <SelectItem value="conference">Conference</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={filterLocation} onValueChange={setFilterLocation}>
            <SelectTrigger>
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Locations</SelectItem>
              <SelectItem value="Virtual">Virtual Events</SelectItem>
              {uniqueLocations.filter(loc => loc !== "Virtual").map((location, index) => (
                <SelectItem key={index} value={location}>{location}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex justify-between items-center mt-4">
          <div className="text-sm text-gray-600">
            Showing {events.length} events
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-600 mr-2">View:</span>
            <Button 
              variant={displayMode === "grid" ? "default" : "outline"} 
              size="sm"
              onClick={() => setDisplayMode("grid")}
              className={displayMode === "grid" ? "bg-green-700 hover:bg-green-800" : ""}
            >
              Grid
            </Button>
            <Button 
              variant={displayMode === "list" ? "default" : "outline"} 
              size="sm"
              onClick={() => setDisplayMode("list")}
              className={displayMode === "list" ? "bg-green-700 hover:bg-green-800" : ""}
            >
              List
            </Button>
          </div>
        </div>
      </div>
      
      {/* Event Categories Tabs */}
      <Tabs defaultValue="all" className="mb-12">
        <TabsList className="w-full flex overflow-x-auto bg-white border border-gray-200 rounded-lg p-1 shadow-sm mb-6">
          <TabsTrigger 
            value="all"
            className="flex items-center gap-2 py-2 px-4 rounded-md data-[state=active]:bg-green-50 data-[state=active]:text-green-700 data-[state=active]:border-b-2 data-[state=active]:border-green-700 transition-all"
          >
            <Calendar className="h-5 w-5" />
            <span className="font-medium">All Events</span>
          </TabsTrigger>
          <TabsTrigger 
            value="financial"
            className="flex items-center gap-2 py-2 px-4 rounded-md data-[state=active]:bg-green-50 data-[state=active]:text-green-700 data-[state=active]:border-b-2 data-[state=active]:border-green-700 transition-all"
          >
            <TrendingUp className="h-5 w-5" />
            <span className="font-medium">Financial Education</span>
          </TabsTrigger>
          <TabsTrigger 
            value="investment"
            className="flex items-center gap-2 py-2 px-4 rounded-md data-[state=active]:bg-green-50 data-[state=active]:text-green-700 data-[state=active]:border-b-2 data-[state=active]:border-green-700 transition-all"
          >
            <Briefcase className="h-5 w-5" />
            <span className="font-medium">Investment Workshops</span>
          </TabsTrigger>
          <TabsTrigger 
            value="community"
            className="flex items-center gap-2 py-2 px-4 rounded-md data-[state=active]:bg-green-50 data-[state=active]:text-green-700 data-[state=active]:border-b-2 data-[state=active]:border-green-700 transition-all"
          >
            <Users className="h-5 w-5" />
            <span className="font-medium">Community Events</span>
          </TabsTrigger>
          <TabsTrigger 
            value="education"
            className="flex items-center gap-2 py-2 px-4 rounded-md data-[state=active]:bg-green-50 data-[state=active]:text-green-700 data-[state=active]:border-b-2 data-[state=active]:border-green-700 transition-all"
          >
            <GraduationCap className="h-5 w-5" />
            <span className="font-medium">Educational Resources</span>
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="all">
          <div className={displayMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-6"}>
            {events.length > 0 ? (
              events.map((event) => (
                <EventCard 
                  key={event.id} 
                  event={event} 
                  displayMode={displayMode}
                  onRegister={() => handleRegister(event.id)} 
                />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <h3 className="text-xl font-medium mb-2">No events found</h3>
                <p className="text-gray-500">
                  Try adjusting your filters or search query to find events.
                </p>
              </div>
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="financial">
          <div className={displayMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-6"}>
            {financialEvents.length > 0 ? (
              financialEvents.map((event) => (
                <EventCard 
                  key={event.id} 
                  event={event} 
                  displayMode={displayMode}
                  onRegister={() => handleRegister(event.id)} 
                />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <h3 className="text-xl font-medium mb-2">No financial education events found</h3>
                <p className="text-gray-500">
                  Check back soon for upcoming financial education events.
                </p>
              </div>
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="investment">
          <div className={displayMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-6"}>
            {investmentEvents.length > 0 ? (
              investmentEvents.map((event) => (
                <EventCard 
                  key={event.id} 
                  event={event} 
                  displayMode={displayMode}
                  onRegister={() => handleRegister(event.id)} 
                />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <h3 className="text-xl font-medium mb-2">No investment workshops found</h3>
                <p className="text-gray-500">
                  Check back soon for upcoming investment workshops.
                </p>
              </div>
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="community">
          <div className={displayMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-6"}>
            {communityEvents.length > 0 ? (
              communityEvents.map((event) => (
                <EventCard 
                  key={event.id} 
                  event={event} 
                  displayMode={displayMode}
                  onRegister={() => handleRegister(event.id)} 
                />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <h3 className="text-xl font-medium mb-2">No community events found</h3>
                <p className="text-gray-500">
                  Check back soon for upcoming community events.
                </p>
              </div>
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="education">
          <div className={displayMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-6"}>
            {educationalEvents.length > 0 ? (
              educationalEvents.map((event) => (
                <EventCard 
                  key={event.id} 
                  event={event} 
                  displayMode={displayMode}
                  onRegister={() => handleRegister(event.id)} 
                />
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <h3 className="text-xl font-medium mb-2">No educational events found</h3>
                <p className="text-gray-500">
                  Check back soon for upcoming educational events.
                </p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
      
      {/* Community Engagement Section */}
      <div className="mb-16">
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 md:p-8">
          <div className="md:flex md:justify-between md:items-center">
            <div className="md:max-w-2xl">
              <h2 className="text-2xl md:text-3xl font-bold text-green-800 mb-4">
                Host Your Own Community Event
              </h2>
              <p className="text-gray-700 mb-6">
                Are you passionate about economic empowerment in the Black community? Propose an event or workshop 
                to share your expertise in finance, investing, entrepreneurship, or community building. We provide 
                support with promotion, registration, and facilitation.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-green-700 hover:bg-green-800" asChild>
                  <Link to="/host-event">
                    Submit Your Event Proposal
                  </Link>
                </Button>
                <Button variant="outline" className="border-green-700 text-green-700 hover:bg-green-50" asChild>
                  <Link to="/host-event">
                    Learn More
                  </Link>
                </Button>
              </div>
            </div>
            <div className="hidden md:block bg-white p-6 rounded-lg shadow-md mt-6 md:mt-0">
              <h3 className="font-semibold text-gray-900 mb-2">Popular Event Types:</h3>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <div className="h-2 w-2 rounded-full bg-green-600 mr-2"></div>
                  <span>Financial Literacy Workshops</span>
                </li>
                <li className="flex items-center">
                  <div className="h-2 w-2 rounded-full bg-green-600 mr-2"></div>
                  <span>Investment Strategy Sessions</span>
                </li>
                <li className="flex items-center">
                  <div className="h-2 w-2 rounded-full bg-green-600 mr-2"></div>
                  <span>Entrepreneurship Panels</span>
                </li>
                <li className="flex items-center">
                  <div className="h-2 w-2 rounded-full bg-green-600 mr-2"></div>
                  <span>Community Forum Discussions</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      {/* Event Calendar Preview */}
      <div className="mb-16">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Upcoming Events Calendar</h2>
          <Button variant="outline" className="border-green-700 text-green-700 hover:bg-green-50">
            View Full Calendar
          </Button>
        </div>
        <Card className="border-gray-200">
          <CardContent className="p-6">
            <div className="text-center p-8 border border-dashed border-gray-300 rounded-lg">
              <Calendar className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-700 mb-2">Calendar Preview</h3>
              <p className="text-gray-500 mb-4">
                Interactive calendar view with all upcoming events would be displayed here.
              </p>
              <Button>View Calendar</Button>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Newsletter Signup */}
      <div className="mb-8">
        <Card className="bg-gradient-to-r from-green-800 to-green-700 border-none">
          <CardContent className="p-8">
            <div className="md:flex md:items-center md:justify-between">
              <div className="mb-6 md:mb-0 md:mr-6">
                <h2 className="text-2xl font-bold text-white mb-2">
                  Stay Updated on Community Events
                </h2>
                <p className="text-green-100">
                  Subscribe to our newsletter to receive notifications about upcoming events, 
                  workshops, and investment opportunities.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Input 
                  placeholder="Enter your email" 
                  className="bg-white border-transparent focus:border-green-300"
                />
                <Button variant="white" className="whitespace-nowrap">
                  Subscribe
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AllEvents;
