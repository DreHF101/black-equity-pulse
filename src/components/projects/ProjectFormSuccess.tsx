
import { CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ProjectFormSuccessProps {
  onReset: () => void;
}

export function ProjectFormSuccess({ onReset }: ProjectFormSuccessProps) {
  return (
    <Card className="w-full max-w-3xl mx-auto my-8 p-8 text-center">
      <div className="flex flex-col items-center space-y-6">
        <CheckCircle className="h-16 w-16 text-green-600" />
        <h2 className="text-2xl font-bold">Project Submitted Successfully!</h2>
        <p className="text-muted-foreground max-w-lg">
          Thank you for submitting your project. Our team will review your submission and reach out to you within 3-5 business days.
        </p>
        <Button
          onClick={onReset}
          className="mt-4"
        >
          Submit Another Project
        </Button>
      </div>
    </Card>
  );
}
