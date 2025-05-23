
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

export interface InvestmentCardProps {
  id: string | number;
  title: string;
  description: string;
  category?: string;
  categoryColor?: string;
  icon?: ReactNode;
  detailsUrl: string;
  investUrl?: string;
  progress?: number;
  stats?: Array<{
    label: string;
    value: string | number;
  }>;
  badges?: Array<{
    label: string;
    variant?: "default" | "outline" | "secondary";
    className?: string;
  }>;
  footerContent?: ReactNode;
  className?: string;
}

const InvestmentCard = ({
  id,
  title,
  description,
  category,
  categoryColor,
  icon,
  detailsUrl,
  investUrl,
  progress,
  stats,
  badges,
  footerContent,
  className,
}: InvestmentCardProps) => {
  return (
    <Card className={cn("h-full flex flex-col hover:shadow-md transition-shadow", className)}>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            {category && (
              <Badge 
                className={cn(
                  "mb-2", 
                  categoryColor || "bg-gray-100 text-gray-800"
                )}
              >
                {category}
              </Badge>
            )}
            <CardTitle className="mb-1">{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </div>
          {icon && <div>{icon}</div>}
        </div>
      </CardHeader>
      
      <CardContent className="flex-grow">
        {progress !== undefined && (
          <div className="mb-4">
            <Progress value={progress} className="h-2 mb-2" />
            <div className="flex justify-between text-sm">
              <span className="font-medium">{progress}% funded</span>
            </div>
          </div>
        )}
        
        {stats && stats.length > 0 && (
          <div className="grid grid-cols-2 gap-4 mb-4">
            {stats.map((stat, index) => (
              <div key={index}>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="font-medium">{stat.value}</p>
              </div>
            ))}
          </div>
        )}
        
        {badges && badges.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {badges.map((badge, index) => (
              <Badge 
                key={index} 
                variant={badge.variant || "default"} 
                className={badge.className}
              >
                {badge.label}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
      
      <CardFooter className="flex flex-col gap-2 pt-2">
        {footerContent}
        
        <div className="flex w-full gap-2">
          <Button variant="outline" className="flex-1 justify-between" asChild>
            <Link to={detailsUrl}>
              <span>View Details</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          
          {investUrl && (
            <Button className="flex-1 justify-between bg-purple-600 hover:bg-purple-700" asChild>
              <Link to={investUrl}>
                <span>Invest Now</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      </CardFooter>
    </Card>
  );
};

export default InvestmentCard;
