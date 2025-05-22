
import { z } from "zod";

export const investmentSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid phone number is required"),
  investmentAmount: z.string().min(1, "Investment amount is required"),
  investmentType: z.enum(["equity", "loan", "donation"]),
  projectId: z.string().optional(),
  investorType: z.enum(["individual", "organization"]),
  organizationName: z.string().optional(),
  referralSource: z.string().optional(),
  additionalInfo: z.string().optional(),
  termsAgreed: z.boolean().refine((val) => val === true, {
    message: "You must agree to the terms",
  }),
});

export type InvestmentFormValues = z.infer<typeof investmentSchema>;
