
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import HostEventHero from "@/components/host-event/HostEventHero";
import HostEventForm from "@/components/host-event/HostEventForm";
import HostEventGuidelines from "@/components/host-event/HostEventGuidelines";
import HostEventMetrics from "@/components/host-event/HostEventMetrics";
import HostEventStats from "@/components/host-event/HostEventStats";
import HostEventTestimonials from "@/components/host-event/HostEventTestimonials";
import HostEventFAQ from "@/components/host-event/HostEventFAQ";
import HostEventCTA from "@/components/host-event/HostEventCTA";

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
      <HostEventHero />

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="event-form-section">
        {/* Left Column - Form */}
        <div className="lg:col-span-2">
          <HostEventForm form={form} onSubmit={onSubmit} />
        </div>
        
        {/* Right Column - Guidelines & Stats */}
        <div className="space-y-6">
          <HostEventGuidelines />
          <HostEventMetrics />
        </div>
      </div>
      
      <HostEventStats />
      <HostEventTestimonials />
      <HostEventFAQ />
      <HostEventCTA onScrollToForm={scrollToForm} />
    </div>
  );
};

export default HostEvent;
