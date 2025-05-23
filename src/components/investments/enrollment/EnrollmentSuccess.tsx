
import { useNavigate } from "react-router-dom";
import { Check, AlertCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface EnrollmentSuccessProps {
  courseTitle: string;
}

const EnrollmentSuccess = ({ courseTitle }: EnrollmentSuccessProps) => {
  const navigate = useNavigate();

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2">
          <div className="bg-green-100 p-2 rounded-full">
            <Check className="h-6 w-6 text-green-600" />
          </div>
          <CardTitle>Enrollment Successful!</CardTitle>
        </div>
        <CardDescription>
          Thank you for enrolling in {courseTitle}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <p>We've sent an email with course access details to your registered email address.</p>
          <p>Your course will begin shortly, and our team will reach out with next steps and any additional materials you might need.</p>
          
          <div className="rounded-md bg-green-50 p-4 mt-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <AlertCircle className="h-5 w-5 text-green-700" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-green-700">Next steps</h3>
                <div className="mt-2 text-sm text-green-600">
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Check your email for login details</li>
                    <li>Complete your student profile</li>
                    <li>Review the course syllabus</li>
                    <li>Join the orientation session</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-2 sm:flex-row justify-between">
        <Button variant="outline" onClick={() => navigate("/investments?tab=education")}>
          Back to Courses
        </Button>
        <Button className="bg-green-700 hover:bg-green-800" onClick={() => window.location.reload()}>
          Enroll in Another Course
        </Button>
      </CardFooter>
    </Card>
  );
};

export default EnrollmentSuccess;
