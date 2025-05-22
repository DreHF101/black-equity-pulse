
import { ForumTopic } from "@/types/forum";
import { formatDistanceToNow } from "date-fns";
import { Link } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageSquare, Eye, Users, PinIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface TopicRowProps {
  topic: ForumTopic;
}

const TopicRow = ({ topic }: TopicRowProps) => {
  const formattedDate = formatDistanceToNow(new Date(topic.createdAt), { addSuffix: true });
  
  // Get first letter of author name for avatar fallback
  const authorInitial = topic.author.name.charAt(0).toUpperCase();
  
  return (
    <div className="flex flex-col md:flex-row gap-4 py-4 border-b last:border-0">
      <div className="flex-shrink-0">
        <Avatar className="h-10 w-10">
          <AvatarImage src={topic.author.avatar} alt={topic.author.name} />
          <AvatarFallback>{authorInitial}</AvatarFallback>
        </Avatar>
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          {topic.pinned && (
            <PinIcon className="h-4 w-4 text-amber-500" />
          )}
          <Link to={`/forum/${topic.id}`}>
            <h3 className="font-medium line-clamp-1 hover:text-green-700 transition-colors">
              {topic.title}
            </h3>
          </Link>
        </div>
        
        <p className="text-sm text-gray-600 line-clamp-1 mb-2">{topic.description}</p>
        
        <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-gray-500">
          <span>Started by <span className="font-medium">{topic.author.name}</span> {formattedDate}</span>
          {topic.lastPost && (
            <span>Last post by <span className="font-medium">{topic.lastPost.author}</span> {formatDistanceToNow(new Date(topic.lastPost.date), { addSuffix: true })}</span>
          )}
        </div>
        
        <div className="flex flex-wrap gap-1 mt-2">
          {topic.tags?.map(tag => (
            <Badge key={tag} variant="outline" className="text-xs bg-gray-50">
              {tag}
            </Badge>
          ))}
        </div>
      </div>
      
      <div className="flex md:flex-col items-center md:items-end gap-4 md:gap-1 text-sm text-gray-500">
        <div className="flex items-center">
          <MessageSquare className="mr-1 h-4 w-4" />
          <span>{topic.stats.posts}</span>
        </div>
        <div className="flex items-center">
          <Eye className="mr-1 h-4 w-4" />
          <span>{topic.stats.views}</span>
        </div>
        <div className="flex items-center">
          <Users className="mr-1 h-4 w-4" />
          <span>{topic.stats.participants}</span>
        </div>
      </div>
    </div>
  );
};

export default TopicRow;
