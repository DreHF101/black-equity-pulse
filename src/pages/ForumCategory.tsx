
import { useParams } from "react-router-dom";
import { useState } from "react";
import ForumHeader from "@/components/forum/ForumHeader";
import ForumNavBreadcrumb from "@/components/forum/ForumNavBreadcrumb";
import TopicList from "@/components/forum/TopicList";
import ForumSidebar from "@/components/forum/ForumSidebar";
import NewTopicForm from "@/components/forum/NewTopicForm";
import { Button } from "@/components/ui/button";
import { 
  forumCategories, 
  getTopicsByCategory, 
  getRecentTopics,
  searchTopics 
} from "@/data/forumData";
import { Plus } from "lucide-react";

const ForumCategory = () => {
  const { categoryId } = useParams<{ categoryId: string }>();
  const [showNewTopicForm, setShowNewTopicForm] = useState(false);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  
  const categoryIdNum = parseInt(categoryId || "1");
  const category = forumCategories.find(c => c.id === categoryIdNum);
  const topics = getTopicsByCategory(categoryIdNum);
  const recentTopics = getRecentTopics(5);
  
  const handleSearch = (query: string) => {
    if (!query.trim()) {
      setIsSearching(false);
      setSearchResults([]);
      return;
    }
    
    setIsSearching(true);
    const results = searchTopics(query);
    // Filter results to only show topics from this category
    const categoryResults = results.filter(topic => topic.categoryId === categoryIdNum);
    setSearchResults(categoryResults);
  };
  
  const handleNewTopic = () => {
    setShowNewTopicForm(true);
  };
  
  const handleTopicCreated = () => {
    setShowNewTopicForm(false);
    // In a real app, you'd refresh the topics list here
  };
  
  if (!category) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Category Not Found</h2>
            <p className="mb-8 text-gray-600">The category you're looking for doesn't exist.</p>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="container mx-auto px-4 py-8">
      <ForumHeader 
        title={category.name} 
        description={category.description}
        onSearch={handleSearch}
        showNewTopicButton={true}
        onNewTopic={handleNewTopic}
      />
      
      <div className="max-w-7xl mx-auto">
        <ForumNavBreadcrumb categoryId={categoryIdNum} />
        
        {showNewTopicForm ? (
          <div className="mb-8">
            <NewTopicForm 
              categoryId={categoryIdNum}
              onTopicCreated={handleTopicCreated}
              onCancel={() => setShowNewTopicForm(false)}
            />
          </div>
        ) : (
          <div className="mb-6 flex justify-between items-center">
            <div>
              <h2 className="text-xl font-semibold">
                {isSearching ? `Search Results (${searchResults.length})` : `Discussions (${topics.length})`}
              </h2>
              <p className="text-gray-600 mt-1">
                {isSearching 
                  ? "Topics matching your search in this category" 
                  : "Join the conversation and share your knowledge"
                }
              </p>
            </div>
            <Button onClick={handleNewTopic} className="bg-green-700 hover:bg-green-800">
              <Plus className="h-4 w-4 mr-2" />
              New Topic
            </Button>
          </div>
        )}
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {!showNewTopicForm && (
              <TopicList 
                title={isSearching ? "Search Results" : "Recent Discussions"} 
                topics={isSearching ? searchResults : topics}
                emptyMessage={
                  isSearching 
                    ? "No topics found matching your search in this category."
                    : "No discussions yet. Be the first to start a conversation!"
                }
              />
            )}
          </div>
          
          <div>
            <ForumSidebar recentTopics={recentTopics} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForumCategory;
