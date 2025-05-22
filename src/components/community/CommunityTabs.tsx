
import { Link } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MessageSquare, Calendar, BookOpen, ArrowRight } from "lucide-react";
import ForumsTab from "./ForumsTab";
import EventsTab from "./EventsTab";
import ResourcesTab from "./ResourcesTab";
import { Button } from "@/components/ui/button";

interface CommunityTabsProps {
  activeTab: string;
  setActiveTab: (value: string) => void;
}

const CommunityTabs = ({ activeTab, setActiveTab }: CommunityTabsProps) => {
  return (
    <Tabs defaultValue={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList className="grid w-full grid-cols-1 md:grid-cols-3">
        <TabsTrigger value="forums">
          <MessageSquare className="mr-2 h-4 w-4" />
          Discussion Forums
        </TabsTrigger>
        <TabsTrigger value="events">
          <Calendar className="mr-2 h-4 w-4" />
          Upcoming Events
        </TabsTrigger>
        <TabsTrigger value="resources">
          <BookOpen className="mr-2 h-4 w-4" />
          Resources
        </TabsTrigger>
      </TabsList>
      
      <TabsContent value="forums" className="mt-6">
        <ForumsTab />
      </TabsContent>
      
      <TabsContent value="events" className="mt-6">
        <EventsTab />
        <div className="flex justify-center mt-8">
          <Button asChild className="bg-green-700 hover:bg-green-800 text-white">
            <Link to="/events">
              View All Events <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </TabsContent>
      
      <TabsContent value="resources" className="mt-6">
        <ResourcesTab />
      </TabsContent>
    </Tabs>
  );
};

export default CommunityTabs;
