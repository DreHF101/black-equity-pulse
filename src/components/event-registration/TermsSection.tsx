
import { 
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage 
} from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import { UseFormReturn } from "react-hook-form";
import { type RegistrationFormValues } from "./registrationSchema";

interface TermsSectionProps {
  form: UseFormReturn<RegistrationFormValues>;
}

export const TermsSection = ({ form }: TermsSectionProps) => {
  return (
    <div className="space-y-4">
      <FormField
        control={form.control}
        name="agreeToTerms"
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
                I agree to the event terms and conditions
              </FormLabel>
              <FormDescription>
                By checking this box, you agree to our{" "}
                <a href="#" className="text-green-700 underline hover:no-underline">
                  Terms of Service
                </a>{" "}
                and{" "}
                <a href="#" className="text-green-700 underline hover:no-underline">
                  Privacy Policy
                </a>
                .
              </FormDescription>
            </div>
            <FormMessage />
          </FormItem>
        )}
      />
      
      <FormField
        control={form.control}
        name="optInCommunications"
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
                Stay updated on future events
              </FormLabel>
              <FormDescription>
                I would like to receive updates about similar events and resources
                related to financial empowerment in the Black community.
              </FormDescription>
            </div>
          </FormItem>
        )}
      />
    </div>
  );
};
