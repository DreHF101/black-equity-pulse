
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, TrendingUp, Briefcase, Users, GraduationCap } from "lucide-react";
import EventCard from "./EventCard";

interface EventCategoryTabsProps {
  events: any[];
  financialEvents: any[];
  investmentEvents: any[];
  communityEvents: any[];
  educationalEvents: any[];
  displayMode: "grid" | "list";
  handleRegister: (eventId: number) => void;
}

const EventCategoryTabs = ({
  events,
  financialEvents,
  investmentEvents,
  communityEvents,
  educationalEvents,
  displayMode,
  handleRegister
}: EventCategoryTabsProps) => {
  const renderEventGrid = (eventList: any[], emptyMessage: string, emptyDescription: string) => (
    <div className={displayMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-6"}>
      {eventList.length > 0 ? (
        eventList.map((event) => (
          <EventCard 
            key={event.id} 
            event={event} 
            displayMode={displayMode}
            onRegister={() => handleRegister(event.id)} 
          />
        ))
      ) : (
        <div className="col-span-full text-center py-12">
          <h3 className="text-xl font-medium mb-2">{emptyMessage}</h3>
          <p className="text-gray-500">{emptyDescription}</p>
        </div>
      )}
    </div>
  );

  return (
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
        {renderEventGrid(events, "No events found", "Try adjusting your filters or search query to find events.")}
      </TabsContent>
      
      <TabsContent value="financial">
        {renderEventGrid(financialEvents, "No financial education events found", "Check back soon for upcoming financial education events.")}
      </TabsContent>
      
      <TabsContent value="investment">
        {renderEventGrid(investmentEvents, "No investment workshops found", "Check back soon for upcoming investment workshops.")}
      </TabsContent>
      
      <TabsContent value="community">
        {renderEventGrid(communityEvents, "No community events found", "Check back soon for upcoming community events.")}
      </TabsContent>
      
      <TabsContent value="education">
        {renderEventGrid(educationalEvents, "No educational events found", "Check back soon for upcoming educational events.")}
      </TabsContent>
    </Tabs>
  );
};

export default EventCategoryTabs;
