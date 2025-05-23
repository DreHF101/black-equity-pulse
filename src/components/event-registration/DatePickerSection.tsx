
import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { 
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage 
} from "@/components/ui/form";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { UseFormReturn } from "react-hook-form";
import { type RegistrationFormValues } from "./registrationSchema";

interface DatePickerSectionProps {
  form: UseFormReturn<RegistrationFormValues>;
  eventDate: string;
}

export const DatePickerSection = ({ form, eventDate }: DatePickerSectionProps) => {
  const [open, setOpen] = useState(false);
  
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium">Alternative Date Request</h3>
      <p className="text-sm text-gray-500">
        If you can't attend on the scheduled date ({eventDate}), you can request an alternative date.
      </p>
      
      <FormField
        control={form.control}
        name="alternativeDate"
        render={({ field }) => (
          <FormItem className="flex flex-col">
            <FormLabel>Alternative Date (Optional)</FormLabel>
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <FormControl>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full pl-3 text-left font-normal",
                      !field.value && "text-muted-foreground"
                    )}
                  >
                    {field.value ? (
                      format(field.value, "PPP")
                    ) : (
                      <span>Select an alternative date</span>
                    )}
                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                  </Button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={field.value || undefined}
                  onSelect={(date) => {
                    field.onChange(date);
                    setOpen(false);
                  }}
                  initialFocus
                  className={cn("p-3 pointer-events-auto")}
                  disabled={(date) => date < new Date()}
                />
              </PopoverContent>
            </Popover>
            <FormDescription>
              Select a date that would work better for you. The event organizers will try to accommodate your request.
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
};
