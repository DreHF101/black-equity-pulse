
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

interface EventFiltersSearchProps {
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  filterCategory: string;
  setFilterCategory: (value: string) => void;
  filterType: string;
  setFilterType: (value: string) => void;
  filterLocation: string;
  setFilterLocation: (value: string) => void;
  uniqueLocations: string[];
  eventsCount: number;
  displayMode: "grid" | "list";
  setDisplayMode: (mode: "grid" | "list") => void;
}

const EventFiltersSearch = ({
  searchQuery,
  setSearchQuery,
  filterCategory,
  setFilterCategory,
  filterType,
  setFilterType,
  filterLocation,
  setFilterLocation,
  uniqueLocations,
  eventsCount,
  displayMode,
  setDisplayMode
}: EventFiltersSearchProps) => {
  return (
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
          Showing {eventsCount} events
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
  );
};

export default EventFiltersSearch;
