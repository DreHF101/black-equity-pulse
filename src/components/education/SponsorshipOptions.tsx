
import { useState } from "react";
import { GraduationCap, BookOpen, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface SponsorshipOption {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  benefits: string[];
}

const sponsorshipOptions: SponsorshipOption[] = [
  {
    id: "workshops",
    title: "Workshop Sponsorship",
    description: "Fund financial education workshops and courses for community members",
    icon: <GraduationCap className="h-8 w-8 text-green-600" />,
    benefits: [
      "Support 10-20 participants per workshop",
      "Branded materials and recognition",
      "Impact report after completion",
      "Opportunity to provide guest speakers"
    ]
  },
  {
    id: "materials",
    title: "Educational Materials",
    description: "Sponsor the creation and distribution of financial literacy resources",
    icon: <BookOpen className="h-8 w-8 text-green-600" />,
    benefits: [
      "Digital and print resources",
      "Co-branding opportunities",
      "Distribution to schools and community centers",
      "Translation into multiple languages if needed"
    ]
  },
  {
    id: "programs",
    title: "Youth Programs",
    description: "Support ongoing financial education programs for young people",
    icon: <Users className="h-8 w-8 text-green-600" />,
    benefits: [
      "Mentorship opportunities",
      "After-school program support",
      "Summer intensive programs",
      "College preparation with financial focus"
    ]
  }
];

interface SponsorshipOptionsProps {
  onSelectType: (type: string) => void;
  selectedType: string;
}

const SponsorshipOptions = ({ onSelectType, selectedType }: SponsorshipOptionsProps) => {
  return (
    <div className="my-12">
      <h2 className="text-2xl font-bold mb-6 text-center">Sponsorship Opportunities</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sponsorshipOptions.map((option) => (
          <Card 
            key={option.id}
            className={cn(
              "transition-all duration-300", 
              selectedType === option.id 
                ? "border-green-600 shadow-lg" 
                : "hover:shadow-md"
            )}
          >
            <CardHeader className="pb-2">
              <div className="mb-4">{option.icon}</div>
              <CardTitle>{option.title}</CardTitle>
              <CardDescription>{option.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {option.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <div className="h-5 w-5 rounded-full bg-green-100 flex items-center justify-center mr-2 mt-0.5">
                      <svg className="h-3 w-3 text-green-600" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-sm">{benefit}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button 
                onClick={() => onSelectType(option.id)} 
                variant={selectedType === option.id ? "default" : "outline"}
                className={cn(
                  "w-full",
                  selectedType === option.id ? "bg-green-600 hover:bg-green-700" : ""
                )}
              >
                Select This Option
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default SponsorshipOptions;
