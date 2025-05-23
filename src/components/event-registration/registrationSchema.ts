
import * as z from "zod";

// Form schema using zod for validation
export const registrationSchema = z.object({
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
  agreeToTerms: z.boolean().refine(val => val === true, {
    message: "You must agree to the terms and conditions",
  }),
  optInCommunications: z.boolean().optional(),
  alternativeDate: z.date().optional().nullable(),
});

export type RegistrationFormValues = z.infer<typeof registrationSchema>;
