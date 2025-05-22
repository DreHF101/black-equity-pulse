
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ForumHeader from "@/components/forum/ForumHeader";
import ForumNavBreadcrumb from "@/components/forum/ForumNavBreadcrumb";
import PostCard from "@/components/forum/PostCard";
import ReplyForm from "@/components/forum/ReplyForm";
import ForumSidebar from "@/components/forum/ForumSidebar";
import { 
  forumTopics, 
  getPostsByTopicId, 
  getRecentTopics 
} from "@/data/forumData";
import type { ForumPost, ForumTopic as ForumTopicType } from "@/types/forum";

const ForumTopic = () => {
  const { topicId } = useParams<{ topicId: string }>();
  const [topic, setTopic] = useState<ForumTopicType | null>(null);
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    if (topicId) {
      // Simulate API call to fetch topic
      setIsLoading(true);
      
      const numericTopicId = parseInt(topicId);
      const foundTopic = forumTopics.find(t => t.id === numericTopicId);
      
      if (foundTopic) {
        setTopic(foundTopic);
        const topicPosts = getPostsByTopicId(numericTopicId);
        setPosts(topicPosts);
      }
      
      setIsLoading(false);
    }
  }, [topicId]);
  
  // Handle new reply - in a real app, you'd add the reply to the database
  const handleReplyAdded = () => {
    console.log("Reply added");
  };
  
  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading topic...</p>
          </div>
        </div>
      </div>
    );
  }
  
  if (!topic) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-4">Topic Not Found</h2>
            <p className="mb-8 text-gray-600">The topic you're looking for doesn't exist or has been removed.</p>
          </div>
        </div>
      </div>
    );
  }
  
  const categoryId = topic.categoryId;
  
  return (
    <div className="container mx-auto px-4 py-8">
      <ForumHeader 
        title={topic.title} 
        showNewTopicButton={false}
      />
      
      <div className="max-w-7xl mx-auto">
        <ForumNavBreadcrumb 
          categoryId={categoryId} 
          topicTitle={topic.title} 
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="mb-6">
              <div className="bg-muted/30 p-4 rounded-lg mb-8">
                <h2 className="text-xl font-semibold mb-2">{topic.title}</h2>
                <p className="text-gray-600">{topic.description}</p>
              </div>
              
              {posts.map((post, index) => (
                <PostCard 
                  key={post.id} 
                  post={post} 
                  isFirstPost={index === 0}
                />
              ))}
            </div>
            
            <ReplyForm 
              topicId={topic.id} 
              onReplyAdded={handleReplyAdded} 
            />
          </div>
          
          <div>
            <ForumSidebar recentTopics={getRecentTopics(5)} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForumTopic;
