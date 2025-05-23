
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const NextStepsCard = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Next Steps</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <Button className="w-full" asChild>
          <Link to="/investments">Start Investing</Link>
        </Button>
        <Button variant="outline" className="w-full" asChild>
          <Link to="/investments?tab=education">Learn More</Link>
        </Button>
        <Button variant="outline" className="w-full" asChild>
          <Link to="/community">Join Community</Link>
        </Button>
      </CardContent>
    </Card>
  );
};

export default NextStepsCard;
