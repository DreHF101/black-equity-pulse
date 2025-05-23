
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useFormContext } from "react-hook-form";
import { EnrollmentFormValues } from "./enrollmentSchema";

interface EnrollmentFormFieldsProps {
  isSubmitting: boolean;
  courseDetails: {
    title: string;
    level?: string;
    duration?: string;
    format?: string;
  };
  onCancel: () => void;
}

const EnrollmentFormFields = ({ 
  isSubmitting,
  courseDetails,
  onCancel
}: EnrollmentFormFieldsProps) => {
  const { control } = useFormContext<EnrollmentFormValues>();
  
  return (
    <Form>
      <form className="space-y-6">
        <FormField
          control={control}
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
          control={control}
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
          control={control}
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
          control={control}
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
          control={control}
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
            <div className="text-sm"><strong>Course:</strong> {courseDetails.title}</div>
            {courseDetails.level && <div className="text-sm"><strong>Level:</strong> {courseDetails.level}</div>}
            {courseDetails.duration && <div className="text-sm"><strong>Duration:</strong> {courseDetails.duration}</div>}
            {courseDetails.format && <div className="text-sm"><strong>Format:</strong> {courseDetails.format}</div>}
          </div>
        </div>
        
        <Button type="submit" className="w-full bg-green-700 hover:bg-green-800" disabled={isSubmitting}>
          {isSubmitting ? "Processing..." : "Complete Enrollment"}
        </Button>
      </form>
    </Form>
  );
};

export default EnrollmentFormFields;
