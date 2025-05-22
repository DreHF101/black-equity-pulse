
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { InvestmentFormValues, investmentSchema } from "@/components/invest/schema";

export function useInvestmentForm(projectId: string) {
  const form = useForm<InvestmentFormValues>({
    resolver: zodResolver(investmentSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      investmentAmount: "100",
      investmentType: "equity",
      projectId: projectId,
      investorType: "individual",
      organizationName: "",
      referralSource: "",
      additionalInfo: "",
      termsAgreed: false,
    },
  });
  
  const onSubmit = (data: InvestmentFormValues) => {
    console.log("Form submitted:", data);
    
    // In a real application, this would send the data to a server
    toast.success("Investment application submitted successfully! We'll contact you shortly.", {
      duration: 5000,
    });
    
    // Reset form after submission
    form.reset();
  };

  return {
    form,
    onSubmit,
  };
}
