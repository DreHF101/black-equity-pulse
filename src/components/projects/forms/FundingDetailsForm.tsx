
import { UseFormReturn } from "react-hook-form";
import {
  FormField,
  FormControl,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { Slider } from "@/components/ui/slider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProjectFormValues } from "../ProjectFormSchema";

interface FundingDetailsFormProps {
  form: UseFormReturn<ProjectFormValues>;
  fundingGoal: number;
  setFundingGoal: (value: number) => void;
  minInvestment: number;
  setMinInvestment: (value: number) => void;
}

export function FundingDetailsForm({
  form,
  fundingGoal,
  setFundingGoal,
  minInvestment,
  setMinInvestment,
}: FundingDetailsFormProps) {
  return (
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
      <Separator />
    </div>
  );
}
