
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

const formSchema = z.object({
  fullName: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }).optional(),
});

interface EnrollmentFormProps {
  courseTitle: string;
  courseId: number;
}

const EnrollmentForm = ({ courseTitle, courseId }: EnrollmentFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      toast.success("Enrollment successful! We'll be in touch soon.");
      setIsSubmitting(false);
      navigate("/investments?tab=education");
    }, 1500);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Enroll in {courseTitle}</CardTitle>
        <CardDescription>
          Complete this form to register for this course. Our team will contact you with next steps.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your full name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input placeholder="your.email@example.com" type="email" {...field} />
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
                  <FormLabel>Phone Number (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="(123) 456-7890" type="tel" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-2">
              <h3 className="text-sm font-medium">Course Details</h3>
              <div className="rounded-md bg-gray-50 p-4">
                <div className="text-sm"><strong>Course:</strong> {courseTitle}</div>
                <div className="text-sm"><strong>Course ID:</strong> {courseId}</div>
              </div>
            </div>
            
            <Button type="submit" className="w-full bg-green-700 hover:bg-green-800" disabled={isSubmitting}>
              {isSubmitting ? "Processing..." : "Complete Enrollment"}
            </Button>
          </form>
        </Form>
      </CardContent>
      <CardFooter className="flex justify-between border-t pt-6">
        <Button variant="outline" onClick={() => navigate("/investments?tab=education")}>Cancel</Button>
        <div className="text-sm text-muted-foreground">
          Your information is secure and will not be shared.
        </div>
      </CardFooter>
    </Card>
  );
};

export default EnrollmentForm;
