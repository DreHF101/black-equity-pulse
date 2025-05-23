
import { useState } from "react";
import { eventData } from "./EventsData";
import EventCard from "./EventCard";
import LoadMoreButton from "./LoadMoreButton";
import NoEventsFound from "./NoEventsFound";

interface EventsListProps {
  searchQuery: string;
  filterCategory: string;
  filterType: string;
}

const EventsList = ({ searchQuery, filterCategory, filterType }: EventsListProps) => {
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredEvents = eventData.filter((event) => {
    // Apply search filter
    if (searchQuery && !event.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !event.description.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }

    // Apply category filter
    if (filterCategory !== "all" && event.category !== filterCategory) {
      return false;
    }
    
    // Apply type filter
    if (filterType !== "all" && event.type !== filterType) {
      return false;
    }
    
    return true;
  });

  const visibleEvents = filteredEvents.slice(0, visibleCount);
  
  const loadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 6, filteredEvents.length));
  };

  if (filteredEvents.length === 0) {
    return <NoEventsFound />;
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleEvents.map((event) => (
          <EventCard
            key={event.id}
            id={event.id.toString()}
            title={event.title}
            date={event.date}
            time={event.time}
            location={event.location}
            description={event.description}
            virtual={event.virtual}
            type={event.type}
            attendees={event.attendees ? event.attendees.toString() : undefined}
          />
        ))}
      </div>
      
      <LoadMoreButton
        onClick={loadMore}
        visible={filteredEvents.length > visibleCount}
      />
    </>
  );
};

export default EventsList;
