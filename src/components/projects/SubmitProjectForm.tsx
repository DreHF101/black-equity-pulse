
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";
import { toast } from "sonner";
import { CheckCircle, Upload } from "lucide-react";

import { Button } from "@/components/ui/button";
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
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const projectFormSchema = z.object({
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

type ProjectFormValues = z.infer<typeof projectFormSchema>;

const defaultFormValues = {
  title: "",
  description: "",
  category: "",
  fundingGoal: 50000,
  minInvestment: 500,
  duration: "",
  teamSize: 1,
  impact: "",
  riskLevel: "Medium",
  investmentType: "",
  contactName: "",
  contactEmail: "",
  contactPhone: "",
  termsAgreed: false,
};

export function SubmitProjectForm() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [fundingGoal, setFundingGoal] = useState(50000);
  const [minInvestment, setMinInvestment] = useState(500);
  
  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: defaultFormValues,
  });

  function onSubmit(data: ProjectFormValues) {
    setSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      console.log("Form submitted:", data);
      toast.success("Your project has been submitted successfully!", {
        description: "Our team will review it and get back to you shortly.",
      });
      setSubmitted(true);
      setSubmitting(false);
    }, 1500);
  }

  function resetForm() {
    setSubmitted(false);
    setFundingGoal(50000);
    setMinInvestment(500);
    form.reset(defaultFormValues);
  }

  if (submitted) {
    return (
      <Card className="w-full max-w-3xl mx-auto my-8 p-8 text-center">
        <div className="flex flex-col items-center space-y-6">
          <CheckCircle className="h-16 w-16 text-green-600" />
          <h2 className="text-2xl font-bold">Project Submitted Successfully!</h2>
          <p className="text-muted-foreground max-w-lg">
            Thank you for submitting your project. Our team will review your submission and reach out to you within 3-5 business days.
          </p>
          <Button
            onClick={resetForm}
            className="mt-4"
          >
            Submit Another Project
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 w-full">
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold">Project Details</h3>
            <p className="text-sm text-muted-foreground">
              Tell us about your project and how it will benefit the Black community.
            </p>
          </div>
          
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Project Title</FormLabel>
                <FormControl>
                  <Input placeholder="Enter a clear, descriptive title" {...field} />
                </FormControl>
                <FormDescription>
                  Give your project a name that captures its essence and purpose.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Project Description</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Describe your project, its goals, and how it will help circulate wealth in the Black community" 
                    className="min-h-[150px]"
                    {...field} 
                  />
                </FormControl>
                <FormDescription>
                  Be specific about how your project addresses community needs.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Category</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Tech">Technology</SelectItem>
                      <SelectItem value="Real Estate">Real Estate</SelectItem>
                      <SelectItem value="Business">Business</SelectItem>
                      <SelectItem value="Education">Education</SelectItem>
                      <SelectItem value="Health">Healthcare</SelectItem>
                      <SelectItem value="Finance">Financial Services</SelectItem>
                      <SelectItem value="Food">Food & Agriculture</SelectItem>
                      <SelectItem value="Art">Art & Culture</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="investmentType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Investment Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select an investment type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Equity">Equity</SelectItem>
                      <SelectItem value="Debt">Debt</SelectItem>
                      <SelectItem value="Revenue Sharing">Revenue Sharing</SelectItem>
                      <SelectItem value="Donation">Donation-Based</SelectItem>
                      <SelectItem value="Hybrid">Hybrid Model</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
        
        <Separator />
        
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold">Funding Details</h3>
            <p className="text-sm text-muted-foreground">
              Define your funding goals and investment terms.
            </p>
          </div>
          
          <FormField
            control={form.control}
            name="fundingGoal"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Funding Goal: ${fundingGoal.toLocaleString()}</FormLabel>
                <FormControl>
                  <Slider
                    defaultValue={[50000]}
                    min={5000}
                    max={1000000}
                    step={1000}
                    onValueChange={(value) => {
                      setFundingGoal(value[0]);
                      field.onChange(value[0]);
                    }}
                  />
                </FormControl>
                <FormDescription>
                  Set your fundraising target between $5,000 and $1,000,000
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="minInvestment"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Minimum Investment: ${minInvestment}</FormLabel>
                <FormControl>
                  <Slider
                    defaultValue={[500]}
                    min={100}
                    max={10000}
                    step={50}
                    onValueChange={(value) => {
                      setMinInvestment(value[0]);
                      field.onChange(value[0]);
                    }}
                  />
                </FormControl>
                <FormDescription>
                  The minimum amount someone can invest in your project
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="duration"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Funding Duration</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a duration" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="30 days">30 days</SelectItem>
                      <SelectItem value="60 days">60 days</SelectItem>
                      <SelectItem value="90 days">90 days</SelectItem>
                      <SelectItem value="120 days">120 days</SelectItem>
                      <SelectItem value="Custom">Custom</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="riskLevel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Risk Level</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select risk level" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Low">Low</SelectItem>
                      <SelectItem value="Medium">Medium</SelectItem>
                      <SelectItem value="High">High</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormDescription>
                    Be transparent about potential risks
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
        
        <Separator />
        
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold">Community Impact & Team</h3>
            <p className="text-sm text-muted-foreground">
              Describe how your project will benefit the Black community.
            </p>
          </div>
          
          <FormField
            control={form.control}
            name="impact"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Community Impact</FormLabel>
                <FormControl>
                  <Textarea 
                    placeholder="Describe how your project will directly benefit and empower the Black community" 
                    className="min-h-[100px]"
                    {...field} 
                  />
                </FormControl>
                <FormDescription>
                  Be specific about economic impact, jobs created, wealth circulated, etc.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <FormField
            control={form.control}
            name="teamSize"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Team Size</FormLabel>
                <FormControl>
                  <Input 
                    type="number" 
                    min={1}
                    {...field}
                    onChange={event => field.onChange(parseInt(event.target.value))}
                  />
                </FormControl>
                <FormDescription>
                  How many people are part of your core team?
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        
        <Separator />
        
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold">Contact Information</h3>
            <p className="text-sm text-muted-foreground">
              How can we reach you about your project?
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="contactName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Contact Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Your full name" {...field} />
                  </FormControl>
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
                    <Input placeholder="your.email@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          
          <FormField
            control={form.control}
            name="contactPhone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Contact Phone (Optional)</FormLabel>
                <FormControl>
                  <Input placeholder="(555) 555-5555" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          
          <div className="bg-muted/50 p-4 rounded-lg">
            <div className="flex items-start space-x-3">
              <Upload className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <h4 className="text-sm font-medium">Upload Documents (Coming Soon)</h4>
                <p className="text-sm text-muted-foreground">
                  Business plan, financial projections, and team bios will be required before final approval.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <FormField
          control={form.control}
          name="termsAgreed"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
              <FormControl>
                <input
                  type="checkbox"
                  className="h-4 w-4 mt-1 border border-gray-300 rounded"
                  checked={field.value}
                  onChange={field.onChange}
                />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel>
                  I agree to the terms and conditions for project submissions
                </FormLabel>
                <FormDescription>
                  By submitting this project, you acknowledge that all information is accurate and 
                  that your project aligns with our mission of empowering the Black community.
                </FormDescription>
                <FormMessage />
              </div>
            </FormItem>
          )}
        />
        
        <Button 
          type="submit" 
          className="w-full bg-green-700 hover:bg-green-800"
          disabled={submitting}
        >
          {submitting ? "Submitting..." : "Submit Your Project"}
        </Button>
      </form>
    </Form>
  );
}
