
import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { ReactNode } from "react";

interface InvestmentTypeCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  backgroundColor: string;
  features: string[];
  buttonText: string;
  buttonLink: string;
  buttonColor?: string;
}

const InvestmentTypeCard = ({
  title,
  description,
  icon,
  backgroundColor,
  features,
  buttonText,
  buttonLink,
  buttonColor = "green"
}: InvestmentTypeCardProps) => {
  const buttonColorClasses = 
    buttonColor === "green" ? "bg-green-600 hover:bg-green-700" : 
    buttonColor === "blue" ? "bg-blue-600 hover:bg-blue-700" : 
    buttonColor === "purple" ? "bg-purple-600 hover:bg-purple-700" : 
    "bg-green-600 hover:bg-green-700";

  return (
    <Card className="border overflow-hidden h-full flex flex-col">
      <div className={`${backgroundColor} px-6 py-6`}>
        <div className="flex mb-3">
          {icon}
        </div>
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="text-gray-600 mt-2">{description}</p>
      </div>
      <CardContent className="flex-grow pt-6">
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <div className="bg-green-100 rounded-full p-1 mt-1">
                <svg className="h-3 w-3 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button className={`w-full flex justify-between items-center text-white ${buttonColorClasses}`} asChild>
          <Link to={buttonLink}>
            <span>{buttonText}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default InvestmentTypeCard;
