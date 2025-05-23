
import { 
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage 
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UseFormReturn } from "react-hook-form";
import { type RegistrationFormValues } from "./registrationSchema";

interface AdditionalInfoSectionProps {
  form: UseFormReturn<RegistrationFormValues>;
}

export const AdditionalInfoSection = ({ form }: AdditionalInfoSectionProps) => {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">Additional Information</h3>
      <FormField
        control={form.control}
        name="dietaryRequirements"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Dietary Requirements (optional)</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="Please let us know if you have any dietary restrictions"
                {...field} 
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      
      <FormField
        control={form.control}
        name="accessibilityNeeds"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Accessibility Needs (optional)</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="Please let us know if you have any accessibility requirements"
                {...field} 
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      
      <FormField
        control={form.control}
        name="hearAbout"
        render={({ field }) => (
          <FormItem>
            <FormLabel>How did you hear about this event?</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder="Select an option" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="email">Email Newsletter</SelectItem>
                <SelectItem value="social">Social Media</SelectItem>
                <SelectItem value="website">Website</SelectItem>
                <SelectItem value="friend">Friend or Colleague</SelectItem>
                <SelectItem value="organization">Community Organization</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
};
