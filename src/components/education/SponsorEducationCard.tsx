
import { GraduationCap, ArrowRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface SponsorEducationCardProps {
  className?: string;
  variant?: 'default' | 'compact';
}

const SponsorEducationCard = ({ className, variant = 'default' }: SponsorEducationCardProps) => {
  if (variant === 'compact') {
    return (
      <Button asChild className="w-full md:w-auto bg-green-600 hover:bg-green-700">
        <Link to="/education-sponsorship" className="flex items-center justify-center gap-2">
          Sponsor Education
          <ArrowRight className="h-4 w-4" />
        </Link>
      </Button>
    );
  }
  
  return (
    <Card className={className}>
      <CardHeader className="pb-2">
        <div className="mb-3">
          <GraduationCap className="h-10 w-10 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold">Education Sponsorship</h3>
        <CardDescription className="text-base">
          Sponsor financial literacy and investment education programs
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          <li className="flex items-start">
            <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center mr-2 mt-0.5">
              <svg className="h-3 w-3 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span>Fund workshops and courses</span>
          </li>
          <li className="flex items-start">
            <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center mr-2 mt-0.5">
              <svg className="h-3 w-3 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span>Sponsor educational materials</span>
          </li>
          <li className="flex items-start">
            <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center mr-2 mt-0.5">
              <svg className="h-3 w-3 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span>Support youth financial programs</span>
          </li>
        </ul>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full bg-green-600 hover:bg-green-700">
          <Link to="/education-sponsorship" className="flex items-center justify-center gap-2">
            Sponsor Education
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default SponsorEducationCard;
