
import { FormProvider } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useEnrollmentForm } from "./useEnrollmentForm";
import EnrollmentFormFields from "./EnrollmentFormFields";
import EnrollmentSuccess from "./EnrollmentSuccess";

export interface EnrollmentFormContainerProps {
  courseTitle: string;
  courseId: number;
  courseLevel?: string;
  courseDuration?: string;
  courseFormat?: string;
}

const EnrollmentFormContainer = ({
  courseTitle,
  courseId,
  courseLevel = "",
  courseDuration = "",
  courseFormat = ""
}: EnrollmentFormContainerProps) => {
  const navigate = useNavigate();
  const { form, onSubmit, isSubmitting, isSuccess } = useEnrollmentForm();

  const courseDetails = {
    title: courseTitle,
    level: courseLevel,
    duration: courseDuration,
    format: courseFormat
  };

  const handleCancel = () => {
    navigate("/investments?tab=education");
  };

  if (isSuccess) {
    return <EnrollmentSuccess courseTitle={courseTitle} />;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Enroll in {courseTitle}</CardTitle>
        <CardDescription>
          Complete this form to register for this course. Our team will contact you with next steps.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <EnrollmentFormFields 
              isSubmitting={isSubmitting}
              courseDetails={courseDetails}
              onCancel={handleCancel}
            />
          </form>
        </FormProvider>
      </CardContent>
      <CardFooter className="flex justify-between border-t pt-6">
        <Button variant="outline" onClick={handleCancel}>Cancel</Button>
        <div className="text-sm text-muted-foreground">
          Your information is secure and will not be shared.
        </div>
      </CardFooter>
    </Card>
  );
};

export default EnrollmentFormContainer;
