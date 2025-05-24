
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { forumCategories } from "@/data/forumData";
import { toast } from "sonner";

const newTopicSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  category: z.string().min(1, "Please select a category"),
  content: z.string().min(20, "Content must be at least 20 characters"),
  tags: z.string().optional()
});

type NewTopicFormData = z.infer<typeof newTopicSchema>;

interface NewTopicFormProps {
  categoryId?: number;
  onTopicCreated: () => void;
  onCancel: () => void;
}

const NewTopicForm = ({ categoryId, onTopicCreated, onCancel }: NewTopicFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const form = useForm<NewTopicFormData>({
    resolver: zodResolver(newTopicSchema),
    defaultValues: {
      title: "",
      category: categoryId ? String(categoryId) : "",
      content: "",
      tags: ""
    }
  });

  const handleSubmit = async (data: NewTopicFormData) => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success("Your topic has been posted successfully!");
      onTopicCreated();
    } catch (error) {
      toast.error("Failed to post topic. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <div className="bg-white p-6 rounded-lg border">
      <h3 className="text-xl font-semibold mb-4">Create New Discussion Topic</h3>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Topic Title</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="Enter a clear, specific title for your topic" 
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  Choose a title that clearly describes what you want to discuss
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="category"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {forumCategories.map(category => (
                      <SelectItem key={category.id} value={String(category.id)}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <FormDescription>
                  Choose the most relevant category for your topic
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="content"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Content</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Share your thoughts, questions, or information in detail. Include any relevant statistics, data, or resources that support your discussion."
                    rows={8}
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  Provide detailed information about your topic. Include context, questions, 
                  or insights that will help community members engage meaningfully.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="tags"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tags (optional)</FormLabel>
                <FormControl>
                  <Input 
                    placeholder="e.g., investing, education, homeownership, police-reform, wealth-building"
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  Separate multiple tags with commas. Use relevant keywords that help others find your topic.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <div className="flex justify-between pt-4">
            <Button 
              type="button" 
              variant="outline" 
              onClick={onCancel}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="bg-green-700 hover:bg-green-800"
            >
              {isSubmitting ? "Posting..." : "Post Topic"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
};

export default NewTopicForm;
