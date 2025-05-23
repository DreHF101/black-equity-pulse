
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { enrollmentFormSchema, EnrollmentFormValues } from "./enrollmentSchema";

export const useEnrollmentForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const form = useForm<EnrollmentFormValues>({
    resolver: zodResolver(enrollmentFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      background: "",
      goals: "",
    },
  });

  const onSubmit = async (values: EnrollmentFormValues) => {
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

  return {
    form,
    onSubmit,
    isSubmitting,
    isSuccess,
    setIsSuccess,
  };
};
