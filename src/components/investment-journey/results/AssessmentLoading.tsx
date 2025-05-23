
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const AssessmentLoading = () => {
  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="text-center">Processing Your Results</CardTitle>
        <CardDescription className="text-center">
          We're calculating your personalized investment profile...
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center">
        <div className="w-full max-w-md">
          <Progress value={80} className="h-2 mb-4" />
          <p className="text-center text-gray-500">Please wait while we analyze your responses</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default AssessmentLoading;
