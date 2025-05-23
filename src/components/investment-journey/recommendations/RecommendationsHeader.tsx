
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Star } from "lucide-react";

const RecommendationsHeader = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Star className="h-5 w-5" />
          Personalized Investment Recommendations
        </CardTitle>
        <CardDescription>
          Based on your assessment, here are the investment opportunities that best match your profile and goals
        </CardDescription>
      </CardHeader>
    </Card>
  );
};

export default RecommendationsHeader;
