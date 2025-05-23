
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { eventData } from "@/components/events/EventsData";
import { toast } from "@/components/ui/use-toast";
import { RegistrationFormValues } from "@/components/event-registration/registrationSchema";
import EventRegistrationForm from "@/components/event-registration/EventRegistrationForm";
import EventSummary from "@/components/event-registration/EventSummary";
import RegistrationSuccess from "@/components/event-registration/RegistrationSuccess";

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

  const handleFormSubmission = (data: RegistrationFormValues) => {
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
        <RegistrationSuccess 
          event={{
            title: event?.title || "",
            date: event?.date || "",
            time: event?.time || "",
            location: event?.location || ""
          }}
          onReturnToEvents={() => navigate("/events")}
          onGoToHomepage={() => navigate("/")}
        />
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
              <EventRegistrationForm 
                onSubmitSuccess={handleFormSubmission}
                eventDate={event?.date || ""}
              />
            </CardContent>
          </Card>
        </div>
        
        {/* Event Summary */}
        <div>
          <EventSummary event={event || {
            id: 0,
            title: "",
            date: "",
            time: "",
            location: "",
            description: ""
          }} />
        </div>
      </div>
    </div>
  );
};

export default EventRegistration;
