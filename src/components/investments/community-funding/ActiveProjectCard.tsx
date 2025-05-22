
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";

interface ActiveProjectProps {
  id: number;
  title: string;
  description: string;
  goal: number;
  raised: number;
  backers: number;
  daysLeft: number;
  category: string;
}

const ActiveProjectCard = ({ 
  id, 
  title, 
  description, 
  goal, 
  raised, 
  backers, 
  daysLeft, 
  category 
}: ActiveProjectProps) => {
  const percentComplete = Math.round((raised / goal) * 100);
  
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-medium bg-green-100 text-green-800 px-2 py-0.5 rounded">
            {category}
          </span>
          <span className="text-sm text-gray-500">{daysLeft} days left</span>
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <Progress value={percentComplete} className="h-2" />
          
          <div className="flex justify-between text-sm">
            <span className="font-bold">${raised.toLocaleString()}</span>
            <span className="text-gray-500">raised of ${goal.toLocaleString()}</span>
          </div>
          
          <div className="flex justify-between text-sm">
            <div>
              <span className="font-bold">{backers}</span>
              <span className="text-gray-500 ml-1">backers</span>
            </div>
            <div>
              <span className="font-bold">{percentComplete}%</span>
              <span className="text-gray-500 ml-1">funded</span>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Link 
          to={`/investments/invest-now?projectId=${id}&projectName=${encodeURIComponent(title)}`}
          className="w-full"
        >
          <Button className="w-full bg-green-700 hover:bg-green-800">
            Invest Now
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
};

export default ActiveProjectCard;
