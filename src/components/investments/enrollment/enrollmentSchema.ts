
import { z } from "zod";

export const enrollmentFormSchema = z.object({
  fullName: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }).optional(),
  background: z.string().optional(),
  goals: z.string().optional(),
});

export type EnrollmentFormValues = z.infer<typeof enrollmentFormSchema>;
