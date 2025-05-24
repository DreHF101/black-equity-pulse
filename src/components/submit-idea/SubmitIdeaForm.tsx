
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";

const SubmitIdeaSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  category: z.string().min(1, "Please select a category"),
  description: z.string().min(50, "Description must be at least 50 characters"),
  problem: z.string().min(30, "Problem statement must be at least 30 characters"),
  solution: z.string().min(30, "Solution must be at least 30 characters"),
  communityImpact: z.string().min(30, "Community impact description required"),
  fundingNeeded: z.array(z.number()).length(1),
  timeline: z.string().min(1, "Please select a timeline"),
  experience: z.string().min(1, "Please select your experience level"),
  resources: z.array(z.string()).min(1, "Please select at least one resource needed"),
  contactName: z.string().min(2, "Name must be at least 2 characters"),
  contactEmail: z.string().email("Valid email required"),
  contactPhone: z.string().min(10, "Valid phone number required"),
  agreeTerms: z.boolean().refine(val => val, "You must agree to terms"),
  wealthGapFocus: z.boolean(),
  statisticalAnalysis: z.boolean(),
});

type SubmitIdeaFormValues = z.infer<typeof SubmitIdeaSchema>;

const SubmitIdeaForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fundingAmount, setFundingAmount] = useState([25000]);

  const form = useForm<SubmitIdeaFormValues>({
    resolver: zodResolver(SubmitIdeaSchema),
    defaultValues: {
      title: "",
      category: "",
      description: "",
      problem: "",
      solution: "",
      communityImpact: "",
      fundingNeeded: [25000],
      timeline: "",
      experience: "",
      resources: [],
      contactName: "",
      contactEmail: "",
      contactPhone: "",
      agreeTerms: false,
      wealthGapFocus: false,
      statisticalAnalysis: false,
    },
  });

  const onSubmit = async (data: SubmitIdeaFormValues) => {
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log("Idea submitted:", data);
      toast.success("Your revolutionary idea has been submitted!", {
        description: "Our team will review it and contact you within 48 hours.",
      });
      form.reset();
      setIsSubmitting(false);
    }, 2000);
  };

  const categories = [
    "Wealth Building & Investment",
    "Education & Financial Literacy",
    "Community Development",
    "Technology & Innovation",
    "Healthcare & Wellness",
    "Criminal Justice Reform",
    "Housing & Real Estate",
    "Small Business Support",
    "Arts & Culture",
    "Environmental Justice",
    "Statistical Analysis Platform",
    "Other"
  ];

  const resourceOptions = [
    "Funding",
    "Mentorship",
    "Technical Support",
    "Legal Assistance",
    "Marketing Support",
    "Community Connections",
    "Data & Analytics",
    "Educational Resources"
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Submit Your Revolutionary Idea</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Basic Information</h3>
              
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Idea Title *</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your revolutionary idea title" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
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
                    <FormLabel>Detailed Description *</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe your idea in detail..."
                        className="min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Minimum 50 characters. Be specific about your vision.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Problem & Solution */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Problem & Solution</h3>
              
              <FormField
                control={form.control}
                name="problem"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What problem does this solve? *</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Describe the specific problem in the Black community..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="solution"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Proposed Solution *</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="How will your idea solve this problem..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="communityImpact"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Expected Community Impact *</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="How will this impact the Black community and help close the wealth gap..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Project Details */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Project Details</h3>
              
              <FormField
                control={form.control}
                name="fundingNeeded"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Estimated Funding Needed: ${fundingAmount[0].toLocaleString()}</FormLabel>
                    <FormControl>
                      <Slider
                        min={1000}
                        max={1000000}
                        step={1000}
                        value={fundingAmount}
                        onValueChange={(value) => {
                          setFundingAmount(value);
                          field.onChange(value);
                        }}
                        className="w-full"
                      />
                    </FormControl>
                    <FormDescription>
                      Range: $1,000 - $1,000,000
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="timeline"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Expected Timeline *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select timeline" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="3-months">3 months</SelectItem>
                        <SelectItem value="6-months">6 months</SelectItem>
                        <SelectItem value="1-year">1 year</SelectItem>
                        <SelectItem value="2-years">2 years</SelectItem>
                        <SelectItem value="3-years">3+ years</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="experience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Experience Level *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select experience level" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner (First project)</SelectItem>
                        <SelectItem value="intermediate">Intermediate (Some experience)</SelectItem>
                        <SelectItem value="experienced">Experienced (Multiple projects)</SelectItem>
                        <SelectItem value="expert">Expert (Industry leader)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="resources"
                render={() => (
                  <FormItem>
                    <FormLabel>Resources Needed *</FormLabel>
                    <div className="grid grid-cols-2 gap-4">
                      {resourceOptions.map((resource) => (
                        <FormField
                          key={resource}
                          control={form.control}
                          name="resources"
                          render={({ field }) => (
                            <FormItem
                              key={resource}
                              className="flex flex-row items-start space-x-3 space-y-0"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(resource)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...field.value, resource])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== resource
                                          )
                                        );
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="text-sm font-normal">
                                {resource}
                              </FormLabel>
                            </FormItem>
                          )}
                        />
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Mission Alignment */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Mission Alignment</h3>
              
              <FormField
                control={form.control}
                name="wealthGapFocus"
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
                        This idea specifically addresses the Black-White wealth gap
                      </FormLabel>
                      <FormDescription>
                        Check if your idea directly contributes to closing the wealth gap by 2040
                      </FormDescription>
                    </div>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="statisticalAnalysis"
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
                        This idea involves statistical analysis or data-driven insights
                      </FormLabel>
                      <FormDescription>
                        Check if your idea uses data to highlight community challenges or opportunities
                      </FormDescription>
                    </div>
                  </FormItem>
                )}
              />
            </div>

            {/* Contact Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Contact Information</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="contactName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="Your full name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="contactPhone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number *</FormLabel>
                      <FormControl>
                        <Input placeholder="(555) 123-4567" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="contactEmail"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address *</FormLabel>
                    <FormControl>
                      <Input placeholder="your.email@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Terms Agreement */}
            <FormField
              control={form.control}
              name="agreeTerms"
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
                      I agree to the terms and conditions *
                    </FormLabel>
                    <FormDescription>
                      By submitting, you agree to our review process and potential collaboration
                    </FormDescription>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button 
              type="submit" 
              className="w-full bg-green-600 hover:bg-green-700"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting Your Revolutionary Idea..." : "Submit Your Idea"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};

export default SubmitIdeaForm;
