
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useNavigate } from "react-router-dom";
import NewTopicForm from "@/components/forum/NewTopicForm";
import ForumHeader from "@/components/forum/ForumHeader";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Info, TrendingUp, Users, Target } from "lucide-react";
import { toast } from "sonner";

const newTopicSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  category: z.string().min(1, "Please select a category"),
  content: z.string().min(20, "Content must be at least 20 characters"),
  tags: z.string().optional()
});

type NewTopicFormData = z.infer<typeof newTopicSchema>;

const NewTopic = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const form = useForm<NewTopicFormData>({
    resolver: zodResolver(newTopicSchema),
    defaultValues: {
      title: "",
      category: "",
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
      navigate("/forum");
    } catch (error) {
      toast.error("Failed to post topic. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <ForumHeader 
        title="Create New Discussion Topic" 
        description="Share your knowledge, ask questions, or start a conversation that helps build economic power in our community."
        showNewTopicButton={false}
      />
      
      <div className="max-w-4xl mx-auto">
        {/* Mission Statement Alert */}
        <Alert className="mb-8 border-green-200 bg-green-50">
          <Target className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">
            <strong>Our Mission:</strong> Building a revolutionary platform focused on empowering Black people to invest 
            and circulate wealth within our community. Every discussion contributes to our goal of flipping the 
            Black-White wealth gap by 2040.
          </AlertDescription>
        </Alert>

        {/* Community Impact Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-green-50 border-green-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                Economic Impact
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-green-700">$2.3M</p>
              <p className="text-sm text-green-600">Wealth circulated through community discussions</p>
            </CardContent>
          </Card>
          
          <Card className="bg-blue-50 border-blue-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                Community Growth
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-blue-700">15,400+</p>
              <p className="text-sm text-blue-600">Active community members engaged</p>
            </CardContent>
          </Card>
          
          <Card className="bg-purple-50 border-purple-200">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Info className="h-5 w-5 text-purple-600" />
                Knowledge Shared
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-bold text-purple-700">8,250+</p>
              <p className="text-sm text-purple-600">Educational resources exchanged</p>
            </CardContent>
          </Card>
        </div>

        {/* New Topic Form */}
        <Card>
          <CardHeader>
            <CardTitle>Start a New Discussion</CardTitle>
            <CardDescription>
              Help build our community's knowledge base by sharing insights on financial strategies, 
              investment opportunities, or addressing systemic disparities.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <NewTopicForm 
              form={form}
              onSubmit={handleSubmit}
              isSubmitting={isSubmitting}
            />
          </CardContent>
        </Card>

        {/* Guidelines */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Community Guidelines</CardTitle>
            <CardDescription>
              Help us maintain a productive and respectful environment
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3 text-green-700">Encouraged Topics:</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Financial education and literacy</li>
                  <li>• Investment strategies and opportunities</li>
                  <li>• Black-owned business support</li>
                  <li>• Homeownership and real estate</li>
                  <li>• Addressing systemic disparities</li>
                  <li>• Community economic development</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3 text-blue-700">Best Practices:</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Use clear, descriptive titles</li>
                  <li>• Provide detailed context and background</li>
                  <li>• Include relevant statistics or data when available</li>
                  <li>• Tag your posts appropriately</li>
                  <li>• Be respectful and constructive</li>
                  <li>• Share credible sources and resources</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default NewTopic;
