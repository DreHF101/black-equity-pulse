
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { InvestorInformation } from "./InvestorInformation";
import { InvestmentDetails } from "./InvestmentDetails";
import { TermsAgreement } from "./TermsAgreement";
import { InvestmentFormValues, investmentSchema } from "./schema";

interface InvestmentFormProps {
  projectId: string;
  projectName: string;
}

export const InvestmentForm = ({ projectId, projectName }: InvestmentFormProps) => {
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

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Investment Application</CardTitle>
        <CardDescription>
          Complete this form to invest in {projectName}. All investments are subject to 
          review by our investment committee.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <InvestorInformation form={form} />
            
            <Separator />
            
            <InvestmentDetails form={form} />
            
            <Separator />
            
            <TermsAgreement form={form} />
            
            <div className="pt-4">
              <Button 
                type="submit" 
                className="w-full bg-green-700 hover:bg-green-800"
              >
                Submit Investment Application
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};
