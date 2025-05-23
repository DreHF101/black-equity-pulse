
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, CalendarIcon, Users } from "lucide-react";

interface RegistrationSuccessProps {
  event: {
    title: string;
    date: string;
    time: string;
    location: string;
  };
  onReturnToEvents: () => void;
  onGoToHomepage: () => void;
}

const RegistrationSuccess = ({ event, onReturnToEvents, onGoToHomepage }: RegistrationSuccessProps) => {
  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-center text-2xl text-green-700">Registration Complete!</CardTitle>
      </CardHeader>
      <CardContent className="text-center space-y-6">
        <div className="flex justify-center">
          <CheckCircle className="h-20 w-20 text-green-700" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-semibold">Thank you for registering</h3>
          <p className="text-gray-600">Your registration for <span className="font-semibold">{event.title}</span> has been confirmed.</p>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <div className="flex items-center gap-2">
              <CalendarIcon className="h-4 w-4 text-green-700" />
              <span>{event.date} • {event.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-green-700" />
              <span>{event.location}</span>
            </div>
          </div>
        </div>
        <p className="text-gray-600">We've sent a confirmation email with all the details.</p>
      </CardContent>
      <CardFooter className="flex justify-center space-x-4">
        <Button 
          variant="outline" 
          onClick={onReturnToEvents}
        >
          Return to Events
        </Button>
        <Button 
          className="bg-green-700 hover:bg-green-800" 
          onClick={onGoToHomepage}
        >
          Go to Homepage
        </Button>
      </CardFooter>
    </Card>
  );
};

export default RegistrationSuccess;
