
import { useState } from "react";
import ForumHeader from "@/components/forum/ForumHeader";
import ForumStats from "@/components/forum/ForumStats";
import CategoryCard from "@/components/forum/CategoryCard";
import TopicList from "@/components/forum/TopicList";
import ForumSidebar from "@/components/forum/ForumSidebar";
import ForumNavBreadcrumb from "@/components/forum/ForumNavBreadcrumb";
import ForumCommunityStats from "@/components/forum/ForumCommunityStats";
import { 
  forumCategories, 
  getTopicsByCategory, 
  getRecentTopics, 
  getPinnedTopics, 
  searchTopics 
} from "@/data/forumData";

const Forum = () => {
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  
  const handleSearch = (query: string) => {
    if (!query.trim()) {
      setIsSearching(false);
      setSearchResults([]);
      return;
    }
    
    setIsSearching(true);
    const results = searchTopics(query);
    setSearchResults(results);
  };
  
  // Get topics for display
  const pinnedTopics = getPinnedTopics();
  const recentTopics = getRecentTopics(5);
  
  // Calculate topic counts for each category
  const getCategoryTopicCount = (categoryId: number) => {
    return getTopicsByCategory(categoryId).length;
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <ForumHeader 
        title="Community Forum" 
        description="Connect with members of our community to discuss financial strategies, share knowledge, and work together on initiatives that build economic power."
        onSearch={handleSearch}
      />
      
      <div className="max-w-7xl mx-auto">
        <ForumNavBreadcrumb />
        
        {!isSearching ? (
          <>
            <ForumStats />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              {forumCategories.map(category => (
                <CategoryCard 
                  key={category.id}
                  category={category}
                  topicCount={getCategoryTopicCount(category.id)}
                />
              ))}
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                {pinnedTopics.length > 0 && (
                  <div className="mb-8">
                    <TopicList 
                      title="Pinned Discussions" 
                      topics={pinnedTopics}
                    />
                  </div>
                )}
                
                <div className="mb-8">
                  <TopicList 
                    title="Recent Discussions" 
                    topics={recentTopics} 
                  />
                </div>
                
                <ForumCommunityStats />
              </div>
              
              <div>
                <ForumSidebar recentTopics={recentTopics} />
              </div>
            </div>
          </>
        ) : (
          <div className="mt-8">
            <TopicList 
              title={`Search Results (${searchResults.length})`} 
              topics={searchResults}
              emptyMessage="No topics found matching your search terms."
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Forum;
