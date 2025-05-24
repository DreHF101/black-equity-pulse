
import { UseFormReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import { useNavigate } from "react-router-dom";

interface NewTopicFormData {
  title: string;
  category: string;
  content: string;
  tags?: string;
}

interface NewTopicFormProps {
  form: UseFormReturn<NewTopicFormData>;
  onSubmit: (data: NewTopicFormData) => void;
  isSubmitting: boolean;
}

const NewTopicForm = ({ form, onSubmit, isSubmitting }: NewTopicFormProps) => {
  const navigate = useNavigate();
  
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                  rows={12}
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
            onClick={() => navigate("/forum")}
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
  );
};

export default NewTopicForm;
