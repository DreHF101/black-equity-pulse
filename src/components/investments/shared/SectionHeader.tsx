
import { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface SectionHeaderProps {
  title: string;
  description?: string;
  action?: {
    label: string;
    url: string;
    icon?: ReactNode;
  };
  className?: string;
}

const SectionHeader = ({ title, description, action, className }: SectionHeaderProps) => {
  return (
    <div className={`flex flex-col md:flex-row justify-between items-start md:items-center mb-6 ${className}`}>
      <div>
        <h2 className="text-2xl font-bold">{title}</h2>
        {description && <p className="text-gray-600 mt-1">{description}</p>}
      </div>
      
      {action && (
        <Button variant="outline" className="mt-3 md:mt-0" asChild>
          <Link to={action.url} className="flex items-center gap-2">
            {action.label}
            {action.icon || <ArrowRight className="h-4 w-4" />}
          </Link>
        </Button>
      )}
    </div>
  );
};

export default SectionHeader;
