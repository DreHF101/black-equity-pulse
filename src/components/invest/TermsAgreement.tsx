
import { Link } from "react-router-dom";
import { FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from "@/components/ui/form";
import { UseFormReturn } from "react-hook-form";
import { InvestmentFormValues } from "./schema";

interface TermsAgreementProps {
  form: UseFormReturn<InvestmentFormValues>;
}

export const TermsAgreement = ({ form }: TermsAgreementProps) => {
  return (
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
  );
};
