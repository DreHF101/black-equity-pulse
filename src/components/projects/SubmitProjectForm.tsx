
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ProjectFormSchema, defaultFormValues } from "./ProjectFormSchema";
import { ProjectFormSuccess } from "./ProjectFormSuccess";
import { ProjectDetailsForm } from "./forms/ProjectDetailsForm";
import { FundingDetailsForm } from "./forms/FundingDetailsForm";
import { CommunityImpactForm } from "./forms/CommunityImpactForm";
import { ContactInfoForm } from "./forms/ContactInfoForm";
import { Form } from "@/components/ui/form";

type ProjectFormValues = z.infer<typeof ProjectFormSchema>;

export function SubmitProjectForm() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [fundingGoal, setFundingGoal] = useState(50000);
  const [minInvestment, setMinInvestment] = useState(500);
  
  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(ProjectFormSchema),
    defaultValues: defaultFormValues,
  });

  function onSubmit(data: ProjectFormValues) {
    setSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      console.log("Form submitted:", data);
      toast.success("Your project has been submitted successfully!", {
        description: "Our team will review it and get back to you shortly.",
      });
      setSubmitted(true);
      setSubmitting(false);
    }, 1500);
  }

  function resetForm() {
    setSubmitted(false);
    setFundingGoal(50000);
    setMinInvestment(500);
    form.reset(defaultFormValues);
  }

  if (submitted) {
    return <ProjectFormSuccess onReset={resetForm} />;
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 w-full">
        <ProjectDetailsForm form={form} />
        <FundingDetailsForm 
          form={form}
          fundingGoal={fundingGoal}
          setFundingGoal={setFundingGoal}
          minInvestment={minInvestment}
          setMinInvestment={setMinInvestment}
        />
        <CommunityImpactForm form={form} />
        <ContactInfoForm form={form} />
        
        <Button 
          type="submit" 
          className="w-full bg-green-700 hover:bg-green-800"
          disabled={submitting}
        >
          {submitting ? "Submitting..." : "Submit Your Project"}
        </Button>
      </form>
    </Form>
  );
}
