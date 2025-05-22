
import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import NewsletterBenefits from "@/components/newsletter/NewsletterBenefits";
import NewsletterStats from "@/components/newsletter/NewsletterStats";
import NewsletterArchive from "@/components/newsletter/NewsletterArchive";
import NewsletterTestimonials from "@/components/newsletter/NewsletterTestimonials";

const formSchema = z.object({
  fullName: z.string().min(2, { message: "Please enter your full name." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  interestGroups: z.array(z.string()).min(1, { message: "Please select at least one interest." }),
});

const Newsletter = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      interestGroups: [],
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    
    // Simulate API request to subscribe to newsletter
    console.log("Subscribing with data:", values);
    
    setTimeout(() => {
      toast.success("You've been successfully subscribed to our newsletter!");
      form.reset();
      setIsSubmitting(false);
    }, 1500);
  };

  const interestOptions = [
    { id: "statistics", label: "Statistical Updates" },
    { id: "investments", label: "Investment Opportunities" },
    { id: "education", label: "Financial Education" },
    { id: "events", label: "Community Events" },
    { id: "policy", label: "Policy Changes" },
  ];

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold mb-3">Black Equity Pulse Newsletter</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay informed with the latest data, investment opportunities, and resources to help 
            build wealth in the Black community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16">
          <div className="md:col-span-7 lg:col-span-8">
            <NewsletterBenefits />
          </div>
          
          <div className="md:col-span-5 lg:col-span-4">
            <Card>
              <CardHeader>
                <CardTitle>Subscribe Now</CardTitle>
                <CardDescription>
                  Join thousands of subscribers receiving our quarterly updates.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your full name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input placeholder="your.email@example.com" type="email" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="interestGroups"
                      render={() => (
                        <FormItem>
                          <div className="mb-4">
                            <FormLabel>Topics of Interest</FormLabel>
                          </div>
                          <div className="space-y-2">
                            {interestOptions.map((option) => (
                              <FormField
                                key={option.id}
                                control={form.control}
                                name="interestGroups"
                                render={({ field }) => {
                                  return (
                                    <FormItem
                                      key={option.id}
                                      className="flex flex-row items-start space-x-3 space-y-0"
                                    >
                                      <FormControl>
                                        <Checkbox
                                          checked={field.value?.includes(option.id)}
                                          onCheckedChange={(checked) => {
                                            return checked
                                              ? field.onChange([...field.value, option.id])
                                              : field.onChange(
                                                  field.value?.filter(
                                                    (value) => value !== option.id
                                                  )
                                                )
                                          }}
                                        />
                                      </FormControl>
                                      <FormLabel className="font-normal">
                                        {option.label}
                                      </FormLabel>
                                    </FormItem>
                                  )
                                }}
                              />
                            ))}
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-green-700 hover:bg-green-800" 
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Processing..." : "Subscribe to Newsletter"}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mb-16">
          <NewsletterStats />
        </div>
        
        <Tabs defaultValue="archive" className="mb-16">
          <TabsList className="mb-8 grid w-full grid-cols-2">
            <TabsTrigger value="archive">Newsletter Archive</TabsTrigger>
            <TabsTrigger value="testimonials">Subscriber Testimonials</TabsTrigger>
          </TabsList>
          
          <TabsContent value="archive">
            <NewsletterArchive />
          </TabsContent>
          
          <TabsContent value="testimonials">
            <NewsletterTestimonials />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Newsletter;
