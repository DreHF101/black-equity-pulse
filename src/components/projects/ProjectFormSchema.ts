
import { z } from "zod";

export const ProjectFormSchema = z.object({
  title: z.string().min(5, {
    message: "Project title must be at least 5 characters.",
  }).max(100),
  description: z.string().min(100, {
    message: "Description must be at least 100 characters.",
  }).max(2000),
  category: z.string({
    required_error: "Please select a project category.",
  }),
  fundingGoal: z.number({
    required_error: "Please set a funding goal.",
  }).min(5000, {
    message: "Funding goal must be at least $5,000.",
  }).max(1000000),
  minInvestment: z.number({
    required_error: "Please set a minimum investment amount.",
  }).min(100),
  duration: z.string({
    required_error: "Please select a funding duration.",
  }),
  teamSize: z.number({
    required_error: "Please indicate your team size.",
  }).min(1),
  impact: z.string().min(50, {
    message: "Community impact description must be at least 50 characters.",
  }),
  riskLevel: z.enum(["Low", "Medium", "High"], {
    required_error: "Please select a risk level.",
  }),
  investmentType: z.string({
    required_error: "Please select an investment type.",
  }),
  contactName: z.string().min(2, {
    message: "Contact name must be at least 2 characters.",
  }),
  contactEmail: z.string().email({
    message: "Please enter a valid email address.",
  }),
  contactPhone: z.string().optional(),
  termsAgreed: z.boolean().refine((val) => val === true, {
    message: "You must agree to the terms and conditions to submit your project.",
  }),
});

export type ProjectFormValues = z.infer<typeof ProjectFormSchema>;

export const defaultFormValues: ProjectFormValues = {
  title: "",
  description: "",
  category: "",
  fundingGoal: 50000,
  minInvestment: 500,
  duration: "",
  teamSize: 1,
  impact: "",
  riskLevel: "Medium" as const,
  investmentType: "",
  contactName: "",
  contactEmail: "",
  contactPhone: "",
  termsAgreed: false,
};
