
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

const EventCalendarPreview = () => {
  return (
    <div className="mb-16">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Upcoming Events Calendar</h2>
        <Button variant="outline" className="border-green-700 text-green-700 hover:bg-green-50">
          View Full Calendar
        </Button>
      </div>
      <Card className="border-gray-200">
        <CardContent className="p-6">
          <div className="text-center p-8 border border-dashed border-gray-300 rounded-lg">
            <Calendar className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-700 mb-2">Calendar Preview</h3>
            <p className="text-gray-500 mb-4">
              Interactive calendar view with all upcoming events would be displayed here.
            </p>
            <Button>View Calendar</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EventCalendarPreview;
