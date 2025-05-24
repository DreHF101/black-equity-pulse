
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar, Clock, MapPin, Users, CalendarDays } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import DisparitiesVisualization from "@/components/community/DisparitiesVisualization";

// Form schema
const hostEventSchema = z.object({
  eventName: z.string().min(5, "Event name must be at least 5 characters"),
  eventType: z.string().min(1, "Please select an event type"),
  category: z.string().min(1, "Please select a category"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  date: z.string().min(1, "Please provide a date"),
  time: z.string().min(1, "Please provide a time"),
  duration: z.string().min(1, "Please provide a duration"),
  location: z.string().min(1, "Please provide a location"),
  format: z.string().min(1, "Please select a format"),
  capacity: z.string().min(1, "Please provide an expected capacity"),
  facilitatorName: z.string().min(2, "Facilitator name is required"),
  facilitatorBio: z.string().min(20, "Please provide some background about the facilitator"),
  contactEmail: z.string().email("Please provide a valid email"),
  contactPhone: z.string().optional(),
  additionalInfo: z.string().optional(),
});

type HostEventFormValues = z.infer<typeof hostEventSchema>;

const HostEvent = () => {
  const [formStep, setFormStep] = useState(0);
  const navigate = useNavigate();

  // Default form values
  const defaultValues: Partial<HostEventFormValues> = {
    eventType: "",
    category: "",
    format: "",
  };

  // Initialize form
  const form = useForm<HostEventFormValues>({
    resolver: zodResolver(hostEventSchema),
    defaultValues,
    mode: "onChange",
  });

  // Form submission handler
  const onSubmit = async (values: HostEventFormValues) => {
    console.log("Form values:", values);
    
    // Simulating submission success
    toast.success("Event submission received", {
      description: "Your event proposal will be reviewed by our team.",
    });
    
    // Navigate back to events page after submission
    setTimeout(() => navigate("/events"), 2000);
  };

  // Function to scroll to the form section
  const scrollToForm = () => {
    const formElement = document.getElementById('event-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="relative bg-green-800 rounded-lg overflow-hidden mb-10">
        <div className="absolute inset-0 bg-[url('/placeholder.svg')] opacity-20 bg-center bg-cover"></div>
        <div className="relative px-6 py-12 md:py-16 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Host a Community Event
          </h1>
          <p className="text-green-100 mb-8 text-lg max-w-3xl mx-auto">
            Share your knowledge and expertise with our community. Help build economic power by hosting 
            workshops, panel discussions, or networking events focused on financial education, 
            investment opportunities, or addressing systemic disparities.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="event-form-section">
        {/* Left Column - Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Event Proposal Form</CardTitle>
              <CardDescription>
                Complete this form to propose a community event. All submissions will be reviewed 
                by our team within 3-5 business days.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="info" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="info" className="flex gap-2 items-center">
                    <CalendarDays className="h-4 w-4" />
                    <span>Event Info</span>
                  </TabsTrigger>
                  <TabsTrigger value="location" className="flex gap-2 items-center">
                    <MapPin className="h-4 w-4" />
                    <span>Location & Format</span>
                  </TabsTrigger>
                  <TabsTrigger value="facilitator" className="flex gap-2 items-center">
                    <Users className="h-4 w-4" />
                    <span>Facilitator Details</span>
                  </TabsTrigger>
                </TabsList>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <TabsContent value="info" className="space-y-6 pt-4">
                      <FormField
                        control={form.control}
                        name="eventName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Event Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Financial Literacy Workshop" {...field} />
                            </FormControl>
                            <FormDescription>
                              Choose a descriptive name for your event.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="eventType"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Event Type</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select event type" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="workshop">Workshop</SelectItem>
                                <SelectItem value="panel">Panel Discussion</SelectItem>
                                <SelectItem value="seminar">Seminar</SelectItem>
                                <SelectItem value="training">Training Session</SelectItem>
                                <SelectItem value="networking">Networking Event</SelectItem>
                                <SelectItem value="conference">Conference</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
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
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="financial">Financial Education</SelectItem>
                                <SelectItem value="investment">Investment</SelectItem>
                                <SelectItem value="entrepreneurship">Entrepreneurship</SelectItem>
                                <SelectItem value="homeownership">Homeownership</SelectItem>
                                <SelectItem value="policy">Policy & Advocacy</SelectItem>
                                <SelectItem value="professional">Professional Development</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Event Description</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Describe your event, its goals, and what attendees can expect to learn..."
                                className="min-h-[120px]"
                                {...field} 
                              />
                            </FormControl>
                            <FormDescription>
                              Provide a detailed description of your event, including objectives and expected outcomes.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <FormField
                          control={form.control}
                          name="date"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Date</FormLabel>
                              <FormControl>
                                <Input type="date" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        
                        <FormField
                          control={form.control}
                          name="time"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Start Time</FormLabel>
                              <FormControl>
                                <Input type="time" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      
                      <FormField
                        control={form.control}
                        name="duration"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Duration</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select duration" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="1hour">1 hour</SelectItem>
                                <SelectItem value="2hours">2 hours</SelectItem>
                                <SelectItem value="3hours">3 hours</SelectItem>
                                <SelectItem value="halfday">Half day (4 hours)</SelectItem>
                                <SelectItem value="fullday">Full day (8 hours)</SelectItem>
                                <SelectItem value="multiday">Multiple days</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <div className="flex justify-end">
                        <Button 
                          type="button" 
                          className="bg-green-700 hover:bg-green-800"
                          onClick={() => document.getElementById('location-tab')?.click()}
                        >
                          Next Step
                        </Button>
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="location" className="space-y-6 pt-4">
                      <FormField
                        control={form.control}
                        name="location"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Location/Venue</FormLabel>
                            <FormControl>
                              <Input placeholder="Community Center, 123 Main St." {...field} />
                            </FormControl>
                            <FormDescription>
                              For virtual events, enter "Online" or the platform name.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="format"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Event Format</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select format" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="in-person">In-Person</SelectItem>
                                <SelectItem value="virtual">Virtual (Online)</SelectItem>
                                <SelectItem value="hybrid">Hybrid (In-Person & Online)</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="capacity"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Expected Capacity</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select capacity" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="small">Small (1-15 attendees)</SelectItem>
                                <SelectItem value="medium">Medium (16-30 attendees)</SelectItem>
                                <SelectItem value="large">Large (31-50 attendees)</SelectItem>
                                <SelectItem value="xlarge">Very Large (50+ attendees)</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <div className="flex justify-between">
                        <Button 
                          type="button" 
                          variant="outline"
                          onClick={() => document.getElementById('info-tab')?.click()}
                        >
                          Previous
                        </Button>
                        <Button 
                          type="button" 
                          className="bg-green-700 hover:bg-green-800"
                          onClick={() => document.getElementById('facilitator-tab')?.click()}
                        >
                          Next Step
                        </Button>
                      </div>
                    </TabsContent>
                    
                    <TabsContent value="facilitator" className="space-y-6 pt-4">
                      <FormField
                        control={form.control}
                        name="facilitatorName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Facilitator/Speaker Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Jane Smith" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="facilitatorBio"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Facilitator Bio/Background</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Brief background, qualifications, and expertise..."
                                className="min-h-[100px]"
                                {...field} 
                              />
                            </FormControl>
                            <FormDescription>
                              Highlight relevant experience and qualifications.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="contactEmail"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Contact Email</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="your.email@example.com" {...field} />
                            </FormControl>
                            <FormDescription>
                              This will be used for communication about your event.
                            </FormDescription>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="contactPhone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Contact Phone (Optional)</FormLabel>
                            <FormControl>
                              <Input placeholder="(123) 456-7890" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="additionalInfo"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Additional Information (Optional)</FormLabel>
                            <FormControl>
                              <Textarea 
                                placeholder="Any additional details or requirements for your event..."
                                className="min-h-[80px]"
                                {...field} 
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <div className="flex justify-between">
                        <Button 
                          type="button" 
                          variant="outline"
                          onClick={() => document.getElementById('location-tab')?.click()}
                        >
                          Previous
                        </Button>
                        <Button type="submit" className="bg-green-700 hover:bg-green-800">
                          Submit Event Proposal
                        </Button>
                      </div>
                    </TabsContent>
                  </form>
                </Form>
              </Tabs>
            </CardContent>
          </Card>
        </div>
        
        {/* Right Column - Guidelines & Stats */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Event Hosting Guidelines</CardTitle>
              <CardDescription>
                Recommendations for creating impactful community events
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-green-800">Focus Areas</h4>
                <ul className="ml-6 list-disc text-gray-700 space-y-1 mt-1 text-sm">
                  <li>Financial literacy and education</li>
                  <li>Investment strategies and opportunities</li>
                  <li>Business development and entrepreneurship</li>
                  <li>Homeownership and generational wealth</li>
                  <li>Policy advocacy and systemic change</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold text-green-800">Best Practices</h4>
                <ul className="ml-6 list-disc text-gray-700 space-y-1 mt-1 text-sm">
                  <li>Include actionable, practical takeaways</li>
                  <li>Allocate time for Q&A and discussion</li>
                  <li>Provide handouts or digital resources</li>
                  <li>Consider accessibility needs of all attendees</li>
                  <li>Incorporate relevant statistical context</li>
                </ul>
              </div>
              
              <div className="bg-green-50 p-4 rounded-md border border-green-200 mt-4">
                <h4 className="font-semibold text-green-800">Event Review Process</h4>
                <p className="text-gray-700 text-sm mt-1">
                  All event proposals are reviewed by our community team within 3-5 business days. 
                  We may reach out for additional information or to schedule a brief discussion 
                  about your proposed event.
                </p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle>Event Impact Metrics</CardTitle>
              <CardDescription>
                How community events contribute to our mission
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <span className="text-gray-700">Events Hosted (2024)</span>
                <span className="text-green-700 font-semibold">124</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <span className="text-gray-700">Total Participants</span>
                <span className="text-green-700 font-semibold">3,450+</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <span className="text-gray-700">Investment Knowledge Gain</span>
                <span className="text-green-700 font-semibold">62%</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <span className="text-gray-700">New Investors Created</span>
                <span className="text-green-700 font-semibold">875</span>
              </div>
              
              <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                <div className="bg-green-600 h-full rounded-full" style={{ width: "67%" }}></div>
              </div>
              <p className="text-xs text-center text-gray-500">
                67% progress toward our 2024 goal of 5,000 participants
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
      
      {/* Statistical Context Section */}
      <div className="mt-12 mb-12">
        <h2 className="text-2xl font-bold mb-6">Statistical Context for Community Education</h2>
        <p className="mb-6 text-gray-600 max-w-4xl">
          Community-led education and events play a critical role in addressing systemic 
          disparities and creating pathways to economic empowerment. The data below highlights 
          why these initiatives are crucial to our mission.
        </p>
        
        <DisparitiesVisualization />
      </div>
      
      {/* Testimonials */}
      <div className="mb-12 bg-gray-50 p-8 rounded-lg">
        <h2 className="text-2xl font-bold mb-6 text-center">Host Testimonials</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="bg-white">
            <CardContent className="pt-6">
              <p className="italic text-gray-600 mb-4">
                "Hosting financial literacy workshops allowed me to share knowledge that wasn't available 
                in my community growing up. Seeing participants open their first investment accounts was 
                incredibly rewarding."
              </p>
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-green-200 flex items-center justify-center text-green-800 font-semibold">
                  MJ
                </div>
                <div className="ml-3">
                  <p className="font-medium">Marcus Johnson</p>
                  <p className="text-sm text-gray-500">Financial Advisor & Workshop Host</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white">
            <CardContent className="pt-6">
              <p className="italic text-gray-600 mb-4">
                "Our entrepreneurship panel connected aspiring business owners with successful Black entrepreneurs 
                who provided practical advice and mentorship opportunities that continue today."
              </p>
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-green-200 flex items-center justify-center text-green-800 font-semibold">
                  TW
                </div>
                <div className="ml-3">
                  <p className="font-medium">Tanya Williams</p>
                  <p className="text-sm text-gray-500">Business Incubator Director</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white">
            <CardContent className="pt-6">
              <p className="italic text-gray-600 mb-4">
                "The homeownership workshop series we hosted resulted in 12 families purchasing their first 
                homes within six months. This is how we build generational wealth in our community."
              </p>
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-green-200 flex items-center justify-center text-green-800 font-semibold">
                  DR
                </div>
                <div className="ml-3">
                  <p className="font-medium">David Robinson</p>
                  <p className="text-sm text-gray-500">Community Housing Advocate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      {/* FAQ Section */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">What types of events can I host?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                We welcome workshops, panel discussions, seminars, networking events, and training 
                sessions related to financial education, investment opportunities, entrepreneurship, 
                homeownership, and economic advocacy within the Black community.
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Is there funding available for event hosts?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                We offer limited grants for event hosts based on the event type, expected impact, 
                and alignment with our mission. You can indicate your funding needs in the additional 
                information section of the form.
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Can I charge for my event?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Yes, you may charge a reasonable fee for your event, particularly for specialized 
                workshops or multi-day sessions. We encourage offering a sliding scale or 
                scholarship options to ensure accessibility.
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">What resources do you provide to hosts?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                We offer promotional support through our platform, statistical data for context, 
                attendee registration management, and in some cases, venue partnerships for 
                in-person events. Virtual event hosts receive access to our webinar platform.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
      
      {/* Call to Action */}
      <div className="bg-gradient-to-r from-green-800 to-green-700 rounded-lg p-8 text-center text-white mb-8">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Make an Impact?</h2>
        <p className="mb-6 text-green-100 max-w-3xl mx-auto">
          By sharing your knowledge and expertise, you directly contribute to building economic 
          power in the Black community. Submit your event proposal today.
        </p>
        <Button variant="white" size="lg" onClick={scrollToForm}>
          Start Your Event Proposal
        </Button>
      </div>
    </div>
  );
};

export default HostEvent;
