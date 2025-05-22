
import { UseFormReturn } from "react-hook-form";
import {
  FormField,
  FormControl,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { ProjectFormValues } from "../ProjectFormSchema";

interface CommunityImpactFormProps {
  form: UseFormReturn<ProjectFormValues>;
}

export function CommunityImpactForm({ form }: CommunityImpactFormProps) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold">Community Impact & Team</h3>
        <p className="text-sm text-muted-foreground">
          Describe how your project will benefit the Black community.
        </p>
      </div>
      
      <FormField
        control={form.control}
        name="impact"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Community Impact</FormLabel>
            <FormControl>
              <Textarea 
                placeholder="Describe how your project will directly benefit and empower the Black community" 
                className="min-h-[100px]"
                {...field} 
              />
            </FormControl>
            <FormDescription>
              Be specific about economic impact, jobs created, wealth circulated, etc.
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
      
      <FormField
        control={form.control}
        name="teamSize"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Team Size</FormLabel>
            <FormControl>
              <Input 
                type="number" 
                min={1}
                {...field}
                onChange={event => field.onChange(parseInt(event.target.value))}
              />
            </FormControl>
            <FormDescription>
              How many people are part of your core team?
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
      <Separator />
    </div>
  );
}
