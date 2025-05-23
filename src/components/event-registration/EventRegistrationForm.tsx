
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { 
  Form,
  FormControl, 
  FormDescription, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { registrationSchema, type RegistrationFormValues } from "./registrationSchema";
import { PersonalInfoSection } from "./PersonalInfoSection";
import { AttendeeTypeSection } from "./AttendeeTypeSection";
import { AdditionalInfoSection } from "./AdditionalInfoSection";
import { TermsSection } from "./TermsSection";

interface EventRegistrationFormProps {
  onSubmitSuccess: (data: RegistrationFormValues) => void;
}

const EventRegistrationForm = ({ onSubmitSuccess }: EventRegistrationFormProps) => {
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

  const handleSubmit = (data: RegistrationFormValues) => {
    console.log("Form submitted:", data);
    onSubmitSuccess(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
        {/* Personal Information */}
        <PersonalInfoSection form={form} />
        
        {/* Attendee Type */}
        <AttendeeTypeSection form={form} />
        
        {/* Additional Information */}
        <AdditionalInfoSection form={form} />
        
        {/* Terms and Communications */}
        <TermsSection form={form} />
        
        <Button 
          type="submit" 
          className="w-full bg-green-700 hover:bg-green-800"
        >
          Complete Registration
        </Button>
      </form>
    </Form>
  );
};

export default EventRegistrationForm;
