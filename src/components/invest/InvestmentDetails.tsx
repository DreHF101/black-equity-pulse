
import { DollarSign } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FormField, FormItem, FormLabel, FormControl, FormDescription, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UseFormReturn } from "react-hook-form";
import { InvestmentFormValues } from "./schema";

interface InvestmentDetailsProps {
  form: UseFormReturn<InvestmentFormValues>;
}

export const InvestmentDetails = ({ form }: InvestmentDetailsProps) => {
  return (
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
  );
};
