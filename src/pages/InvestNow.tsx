
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, Building, DollarSign, User, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const investmentSchema = z.object({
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

type InvestmentFormValues = z.infer<typeof investmentSchema>;

const InvestNow = () => {
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get("projectId") || "";
  const projectName = searchParams.get("projectName") || "Community Project";
  
  const form = useForm<InvestmentFormValues>({
    resolver: zodResolver(investmentSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      investmentAmount: "100",
      investmentType: "equity",
      projectId: projectId,
      investorType: "individual",
      organizationName: "",
      referralSource: "",
      additionalInfo: "",
      termsAgreed: false,
    },
  });
  
  const investorType = form.watch("investorType");
  
  const onSubmit = (data: InvestmentFormValues) => {
    console.log("Form submitted:", data);
    
    // In a real application, this would send the data to a server
    toast.success("Investment application submitted successfully! We'll contact you shortly.", {
      duration: 5000,
    });
    
    // Reset form after submission
    form.reset();
  };

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center mb-6">
          <Link to="/investments" className="mr-4">
            <Button variant="outline" size="sm">
              <ArrowLeft className="mr-1 h-4 w-4" /> Back to Investments
            </Button>
          </Link>
          <h1 className="text-3xl font-bold">Invest Now</h1>
        </div>
        
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Investment Application</CardTitle>
            <CardDescription>
              Complete this form to invest in {projectName}. All investments are subject to 
              review by our investment committee.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Investor Information</h3>
                  
                  <FormField
                    control={form.control}
                    name="investorType"
                    render={({ field }) => (
                      <FormItem className="space-y-3">
                        <FormLabel>Investor Type</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex flex-col space-y-1"
                          >
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="individual" id="individual" />
                              <Label htmlFor="individual">Individual Investor</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                              <RadioGroupItem value="organization" id="organization" />
                              <Label htmlFor="organization">Organization/Business</Label>
                            </div>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  {investorType === "organization" && (
                    <FormField
                      control={form.control}
                      name="organizationName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Organization Name</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Building className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                              <Input className="pl-10" placeholder="Your organization name" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  )}
                  
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Full Name</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input className="pl-10" placeholder="Your full name" {...field} />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                              <Input className="pl-10" placeholder="you@example.com" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl>
                            <div className="relative">
                              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                              <Input className="pl-10" placeholder="Your phone number" {...field} />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-4">
                  <h3 className="text-lg font-medium">Investment Details</h3>
                  
                  <input type="hidden" {...form.register("projectId")} />
                  
                  <FormField
                    control={form.control}
                    name="investmentAmount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Investment Amount (USD)</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input 
                              className="pl-10" 
                              type="number" 
                              min="100" 
                              step="100" 
                              placeholder="Enter amount" 
                              {...field} 
                            />
                          </div>
                        </FormControl>
                        <FormDescription>
                          Minimum investment: $100
                        </FormDescription>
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
                              <SelectValue placeholder="Select investment type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="equity">Equity Investment</SelectItem>
                            <SelectItem value="loan">Community Loan</SelectItem>
                            <SelectItem value="donation">Donation (No Return)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormDescription>
                          How would you like to structure your investment?
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="referralSource"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>How did you hear about us?</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select an option" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="social">Social Media</SelectItem>
                            <SelectItem value="friend">Friend or Family</SelectItem>
                            <SelectItem value="event">Community Event</SelectItem>
                            <SelectItem value="website">Website</SelectItem>
                            <SelectItem value="news">News Article</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="additionalInfo"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Additional Comments</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Any additional information you'd like to share" 
                            className="h-24" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <Separator />
                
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
                          I agree to the terms and conditions for community investments
                        </FormLabel>
                        <FormDescription>
                          By checking this box, you acknowledge that investments carry risk and 
                          returns are not guaranteed. View our full{" "}
                          <Link to="#" className="text-green-700 hover:underline">
                            investment terms and conditions
                          </Link>.
                        </FormDescription>
                        <FormMessage />
                      </div>
                    </FormItem>
                  )}
                />
                
                <div className="pt-4">
                  <Button 
                    type="submit" 
                    className="w-full bg-green-700 hover:bg-green-800"
                  >
                    Submit Investment Application
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
        
        <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
          <h3 className="text-lg font-medium mb-4">What happens next?</h3>
          <ol className="space-y-3 list-decimal list-inside text-gray-600">
            <li>Our investment committee will review your application within 3 business days</li>
            <li>You'll receive an email confirmation with investment details and next steps</li>
            <li>For amounts over $1,000, we'll schedule a brief consultation call</li>
            <li>Once approved, you'll receive secure payment instructions</li>
            <li>After funding, you'll get access to our investor portal with project updates</li>
          </ol>
          
          <div className="mt-6 text-center">
            <p className="text-gray-500">
              Questions? Contact our investment team at{" "}
              <span className="text-green-700">invest@blackequitypulse.org</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestNow;
