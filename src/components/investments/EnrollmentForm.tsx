
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Check, AlertCircle } from "lucide-react";

const formSchema = z.object({
  fullName: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }).optional(),
  background: z.string().optional(),
  goals: z.string().optional(),
});

export interface EnrollmentFormProps {
  courseTitle: string;
  courseId: number;
  courseLevel?: string;
  courseDuration?: string;
  courseFormat?: string;
}

const EnrollmentForm = ({ 
  courseTitle, 
  courseId, 
  courseLevel = "", 
  courseDuration = "", 
  courseFormat = ""
}: EnrollmentFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      background: "",
      goals: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      toast.success("Enrollment successful! We'll be in touch soon.", {
        description: "Check your email for course access information."
      });
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2">
            <div className="bg-green-100 p-2 rounded-full">
              <Check className="h-6 w-6 text-green-600" />
            </div>
            <CardTitle>Enrollment Successful!</CardTitle>
          </div>
          <CardDescription>
            Thank you for enrolling in {courseTitle}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p>We've sent an email with course access details to your registered email address.</p>
            <p>Your course will begin shortly, and our team will reach out with next steps and any additional materials you might need.</p>
            
            <div className="rounded-md bg-green-50 p-4 mt-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <AlertCircle className="h-5 w-5 text-green-700" />
                </div>
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-green-700">Next steps</h3>
                  <div className="mt-2 text-sm text-green-600">
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Check your email for login details</li>
                      <li>Complete your student profile</li>
                      <li>Review the course syllabus</li>
                      <li>Join the orientation session</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-2 sm:flex-row justify-between">
          <Button variant="outline" onClick={() => navigate("/investments?tab=education")}>
            Back to Courses
          </Button>
          <Button className="bg-green-700 hover:bg-green-800" onClick={() => window.location.reload()}>
            Enroll in Another Course
          </Button>
        </CardFooter>
      </Card>
    );
  }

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

            <FormField
              control={form.control}
              name="background"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Background Experience (Optional)</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="Briefly describe your current knowledge of this subject..." 
                      className="resize-none" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="goals"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Learning Goals (Optional)</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="What do you hope to accomplish with this course?" 
                      className="resize-none" 
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-2">
              <h3 className="text-sm font-medium">Course Details</h3>
              <div className="rounded-md bg-gray-50 p-4">
                <div className="text-sm"><strong>Course:</strong> {courseTitle}</div>
                {courseLevel && <div className="text-sm"><strong>Level:</strong> {courseLevel}</div>}
                {courseDuration && <div className="text-sm"><strong>Duration:</strong> {courseDuration}</div>}
                {courseFormat && <div className="text-sm"><strong>Format:</strong> {courseFormat}</div>}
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
