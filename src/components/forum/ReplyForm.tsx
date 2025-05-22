
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { MessageSquarePlus } from "lucide-react";

interface ReplyFormProps {
  topicId: number;
  onReplyAdded?: () => void;
}

const ReplyForm = ({ topicId, onReplyAdded }: ReplyFormProps) => {
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!content.trim()) {
      toast.error("Please enter a reply before submitting.");
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate submission
    setTimeout(() => {
      toast.success("Your reply has been posted!");
      setContent("");
      setIsSubmitting(false);
      
      if (onReplyAdded) {
        onReplyAdded();
      }
    }, 1000);
  };
  
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">Post a Reply</CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent>
          <Textarea
            placeholder="Share your thoughts or ask a question..."
            value={content}
            onChange={e => setContent(e.target.value)}
            rows={6}
            className="mb-4"
          />
        </CardContent>
        <CardFooter className="flex justify-between">
          <div className="text-xs text-gray-500">
            Please keep community guidelines in mind when posting
          </div>
          <Button type="submit" disabled={isSubmitting}>
            <MessageSquarePlus className="mr-2 h-4 w-4" />
            {isSubmitting ? "Posting..." : "Post Reply"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
};

export default ReplyForm;
