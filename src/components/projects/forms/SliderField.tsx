
import { UseFormReturn } from "react-hook-form";
import {
  FormField,
  FormControl,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Slider } from "@/components/ui/slider";
import { ProjectFormValues } from "../ProjectFormSchema";

interface SliderFieldProps {
  form: UseFormReturn<ProjectFormValues>;
  name: keyof ProjectFormValues;
  label: string;
  description: string;
  min: number;
  max: number;
  step: number;
  value: number;
  setValue: (value: number) => void;
  formatValue?: (value: number) => string;
}

export function SliderField({
  form,
  name,
  label,
  description,
  min,
  max,
  step,
  value,
  setValue,
  formatValue = (val) => val.toString(),
}: SliderFieldProps) {
  return (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}: {formatValue(value)}</FormLabel>
          <FormControl>
            <Slider
              defaultValue={[value]}
              min={min}
              max={max}
              step={step}
              onValueChange={(values) => {
                setValue(values[0]);
                field.onChange(values[0]);
              }}
            />
          </FormControl>
          <FormDescription>
            {description}
          </FormDescription>
          <FormMessage />
        </FormItem>
      )}
    />
  );
}
