
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { ArrowRight, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";

interface StatCardProps {
  title: string;
  description: string;
  category: string;
  icon?: React.ReactNode;
}

const StatCard = ({ title, description, category, icon = <BarChart3 /> }: StatCardProps) => {
  return (
    <Card className="overflow-hidden transition-all hover:shadow-md">
      <CardHeader className="bg-black text-white pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold">{title}</CardTitle>
          <div className="text-white/80">
            {icon}
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-4">
        <CardDescription className="text-gray-600 min-h-[60px]">
          {description}
        </CardDescription>
      </CardContent>
      <CardFooter className="border-t bg-gray-50 flex justify-between">
        <Link to={`/statistics?category=${category}`}>
          <Button variant="ghost" className="text-sm flex items-center gap-1 text-black hover:text-black/70">
            View statistics <ArrowRight size={16} />
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default StatCard;
