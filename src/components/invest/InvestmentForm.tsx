
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { InvestorInformation } from "./InvestorInformation";
import { InvestmentDetails } from "./InvestmentDetails";
import { TermsAgreement } from "./TermsAgreement";
import { useInvestmentForm } from "@/hooks/useInvestmentForm";

interface InvestmentFormProps {
  projectId: string;
  projectName: string;
}

export const InvestmentForm = ({ projectId, projectName }: InvestmentFormProps) => {
  const { form, onSubmit } = useInvestmentForm(projectId);
  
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
