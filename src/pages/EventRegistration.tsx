
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { 
  Form, 
  FormControl, 
  FormDescription, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { ArrowLeft, CalendarIcon, CheckCircle, Users } from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import { eventData } from "@/components/events/EventsData";

// Form schema using zod for validation
const registrationSchema = z.object({
  firstName: z.string().min(2, { message: "First name must be at least 2 characters" }),
  lastName: z.string().min(2, { message: "Last name must be at least 2 characters" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  phone: z.string().min(10, { message: "Please enter a valid phone number" }),
  attendeeType: z.enum(["individual", "organization", "sponsor"], { 
    required_error: "Please select an attendee type" 
  }),
  organization: z.string().optional(),
  dietaryRequirements: z.string().optional(),
  accessibilityNeeds: z.string().optional(),
  hearAbout: z.string().min(1, { message: "Please let us know how you heard about this event" }),
  // Fix: Change from requiring literal true to boolean with refine validation
  agreeToTerms: z.boolean().refine(val => val === true, {
    message: "You must agree to the terms and conditions",
  }),
  optInCommunications: z.boolean().optional(),
});

type RegistrationFormValues = z.infer<typeof registrationSchema>;

const EventRegistration = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Find the event by ID, or use a default if not found
  const event = eventId 
    ? eventData.find(e => e.id.toString() === eventId) 
    : {
        id: 0,
        title: "Black Economic Empowerment Summit",
        date: "July 15-17, 2025",
        time: "9:00 AM - 5:00 PM",
        location: "Atlanta Convention Center",
        category: "finance",
        type: "conference",
        virtual: false,
        description: "A three-day summit bringing together financial experts, community leaders, and policymakers to discuss strategies for closing the racial wealth gap."
      };

  const form = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      attendeeType: "individual",
      organization: "",
      dietaryRequirements: "",
      accessibilityNeeds: "",
      hearAbout: "",
      agreeToTerms: false,
      optInCommunications: true,
    },
  });

  const onSubmit = (data: RegistrationFormValues) => {
    console.log("Form submitted:", data);
    
    // In a real app, you would send this data to a server
    setTimeout(() => {
      toast({
        title: "Registration successful!",
        description: "You have successfully registered for this event.",
      });
      setIsSubmitted(true);
    }, 1000);
  };

  if (isSubmitted) {
    return (
      <div className="container mx-auto px-4 py-12">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle className="text-center text-2xl text-green-700">Registration Complete!</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-6">
            <div className="flex justify-center">
              <CheckCircle className="h-20 w-20 text-green-700" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">Thank you for registering</h3>
              <p className="text-gray-600">Your registration for <span className="font-semibold">{event?.title}</span> has been confirmed.</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <CalendarIcon className="h-4 w-4 text-green-700" />
                  <span>{event?.date} • {event?.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-green-700" />
                  <span>{event?.location}</span>
                </div>
              </div>
            </div>
            <p className="text-gray-600">We've sent a confirmation email with all the details.</p>
          </CardContent>
          <CardFooter className="flex justify-center space-x-4">
            <Button 
              variant="outline" 
              onClick={() => navigate("/events")}
            >
              Return to Events
            </Button>
            <Button 
              className="bg-green-700 hover:bg-green-800" 
              onClick={() => navigate("/")}
            >
              Go to Homepage
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back to Events Link */}
      <div className="mb-6">
        <Button 
          variant="ghost" 
          className="group" 
          onClick={() => navigate("/events")}
        >
          <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Events
        </Button>
      </div>
      
      {/* Event Registration Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Event Registration</h1>
        <div className="flex flex-col md:flex-row md:items-center gap-2 text-gray-600">
          <span className="font-semibold text-green-800">{event?.title}</span>
          <span className="hidden md:inline">•</span>
          <span>{event?.date} • {event?.time}</span>
          <span className="hidden md:inline">•</span>
          <span>{event?.location}</span>
        </div>
      </div>
      
      {/* Registration Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Attendee Information</CardTitle>
              <CardDescription>
                Please fill out the form below to register for this event.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>First Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your first name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Last Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your last name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email Address</FormLabel>
                            <FormControl>
                              <Input type="email" placeholder="you@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <Input placeholder="(123) 456-7890" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>
                  
                  {/* Attendee Type */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Attendee Type</h3>
                    <FormField
                      control={form.control}
                      name="attendeeType"
                      render={({ field }) => (
                        <FormItem className="space-y-3">
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              defaultValue={field.value}
                              className="flex flex-col space-y-1"
                            >
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="individual" />
                                </FormControl>
                                <FormLabel className="font-normal">
                                  Individual
                                </FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="organization" />
                                </FormControl>
                                <FormLabel className="font-normal">
                                  Organization Representative
                                </FormLabel>
                              </FormItem>
                              <FormItem className="flex items-center space-x-3 space-y-0">
                                <FormControl>
                                  <RadioGroupItem value="sponsor" />
                                </FormControl>
                                <FormLabel className="font-normal">
                                  Sponsor
                                </FormLabel>
                              </FormItem>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    {form.watch("attendeeType") !== "individual" && (
                      <FormField
                        control={form.control}
                        name="organization"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Organization Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your organization name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    )}
                  </div>
                  
                  {/* Additional Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-medium">Additional Information</h3>
                    <FormField
                      control={form.control}
                      name="dietaryRequirements"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Dietary Requirements (optional)</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Please let us know if you have any dietary restrictions"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="accessibilityNeeds"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Accessibility Needs (optional)</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Please let us know if you have any accessibility requirements"
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="hearAbout"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>How did you hear about this event?</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select an option" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="email">Email Newsletter</SelectItem>
                              <SelectItem value="social">Social Media</SelectItem>
                              <SelectItem value="website">Website</SelectItem>
                              <SelectItem value="friend">Friend or Colleague</SelectItem>
                              <SelectItem value="organization">Community Organization</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  {/* Terms and Communications */}
                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="agreeToTerms"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel>
                              I agree to the event terms and conditions
                            </FormLabel>
                            <FormDescription>
                              By checking this box, you agree to our{" "}
                              <a href="#" className="text-green-700 underline hover:no-underline">
                                Terms of Service
                              </a>{" "}
                              and{" "}
                              <a href="#" className="text-green-700 underline hover:no-underline">
                                Privacy Policy
                              </a>
                              .
                            </FormDescription>
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="optInCommunications"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel>
                              Stay updated on future events
                            </FormLabel>
                            <FormDescription>
                              I would like to receive updates about similar events and resources
                              related to financial empowerment in the Black community.
                            </FormDescription>
                          </div>
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-green-700 hover:bg-green-800"
                  >
                    Complete Registration
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
        
        {/* Event Summary */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Event Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg">{event?.title}</h3>
                <p className="text-gray-600">{event?.description}</p>
              </div>
              
              <div className="space-y-2 border-t pt-4">
                <div className="flex items-start gap-2">
                  <CalendarIcon className="h-5 w-5 text-green-700 mt-0.5" />
                  <div>
                    <p className="font-medium">Date & Time</p>
                    <p className="text-gray-600">{event?.date}<br />{event?.time}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <Users className="h-5 w-5 text-green-700 mt-0.5" />
                  <div>
                    <p className="font-medium">Location</p>
                    <p className="text-gray-600">{event?.location}</p>
                  </div>
                </div>
              </div>
              
              <div className="border-t pt-4">
                <h4 className="font-medium mb-2">What to expect:</h4>
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  <li>Expert speakers and panel discussions</li>
                  <li>Networking opportunities</li>
                  <li>Workshops and hands-on activities</li>
                  <li>Resource materials and guides</li>
                  <li>Community building</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default EventRegistration;
