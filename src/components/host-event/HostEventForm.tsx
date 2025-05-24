
import React from 'react';
import { UseFormReturn } from 'react-hook-form';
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

interface HostEventFormValues {
  eventName?: string;
  eventType?: string;
  category?: string;
  description?: string;
  date?: string;
  time?: string;
  duration?: string;
  location?: string;
  format?: string;
  capacity?: string;
  facilitatorName?: string;
  facilitatorBio?: string;
  contactEmail?: string;
  contactPhone?: string;
  additionalInfo?: string;
}

interface HostEventFormProps {
  form: UseFormReturn<HostEventFormValues>;
  onSubmit: (values: HostEventFormValues) => void;
}

const HostEventForm: React.FC<HostEventFormProps> = ({ form, onSubmit }) => {
  return (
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
  );
};

export default HostEventForm;
