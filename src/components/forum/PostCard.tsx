
import { ForumPost } from "@/types/forum";
import { formatDistanceToNow } from "date-fns";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ThumbsUp, Flag, MessageSquare, Award } from "lucide-react";
import { Separator } from "@/components/ui/separator";

interface PostCardProps {
  post: ForumPost;
  isFirstPost?: boolean;
}

const PostCard = ({ post, isFirstPost = false }: PostCardProps) => {
  const formattedDate = formatDistanceToNow(new Date(post.createdAt), { addSuffix: true });
  const authorInitial = post.author.name.charAt(0).toUpperCase();
  
  return (
    <Card className="mb-6">
      <CardHeader className="border-b bg-muted/30 flex flex-row items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={post.author.avatar} alt={post.author.name} />
            <AvatarFallback>{authorInitial}</AvatarFallback>
          </Avatar>
          
          <div>
            <div className="font-medium">
              {post.author.name}
              {isFirstPost && (
                <span className="ml-2 inline-flex items-center rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700">
                  <Award className="mr-1 h-3 w-3" />
                  Topic Author
                </span>
              )}
            </div>
            <div className="text-xs text-gray-500">{post.author.role}</div>
          </div>
        </div>
        
        <div className="text-sm text-gray-500">
          {formattedDate}
        </div>
      </CardHeader>
      
      <CardContent className="p-6">
        <div className="prose prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
      </CardContent>
      
      <CardFooter className="flex flex-col border-t p-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full gap-4">
          <div className="flex items-center text-sm text-gray-500">
            <div className="flex items-center mr-4">
              <ThumbsUp className={`mr-1 h-4 w-4 ${post.isLiked ? "text-green-600 fill-green-600" : ""}`} />
              <span>{post.likes} likes</span>
            </div>
            
            <div className="flex items-center">
              <MessageSquare className="mr-1 h-4 w-4" />
              <span>{post.author.postCount} posts</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="h-8">
              <ThumbsUp className="mr-1 h-4 w-4" />
              Like
            </Button>
            <Button variant="outline" size="sm" className="h-8">
              <Flag className="mr-1 h-4 w-4" />
              Report
            </Button>
          </div>
        </div>
        
        <Separator className="my-4" />
        
        <div className="w-full flex items-center justify-between text-xs text-gray-500">
          <div>Member since {post.author.joinDate}</div>
          <div>Post #{post.id}</div>
        </div>
      </CardFooter>
    </Card>
  );
};

export default PostCard;
