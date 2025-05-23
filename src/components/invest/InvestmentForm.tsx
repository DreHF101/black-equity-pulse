
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { InvestorInformation } from "./InvestorInformation";
import { InvestmentDetails } from "./InvestmentDetails";
import { TermsAgreement } from "./TermsAgreement";
import { useInvestmentForm } from "@/hooks/useInvestmentForm";
import { Badge } from "@/components/ui/badge";
import { DollarSign } from "lucide-react";

interface InvestmentFormProps {
  projectId: string;
  projectName: string;
}

export const InvestmentForm = ({ projectId, projectName }: InvestmentFormProps) => {
  const { form, onSubmit } = useInvestmentForm(projectId);
  
  return (
    <Card className="mb-8">
      <CardHeader>
        <div className="flex items-start gap-4">
          <div>
            <CardTitle>Investment Application</CardTitle>
            <CardDescription>
              Complete this form to invest in {projectName}. All investments are subject to 
              review by our investment committee.
            </CardDescription>
          </div>
          <Badge className="bg-green-100 text-green-800 flex items-center gap-1 px-3 py-1">
            <DollarSign className="h-4 w-4" />
            Direct Investment
          </Badge>
        </div>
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
                variant="green"
                className="w-full"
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
