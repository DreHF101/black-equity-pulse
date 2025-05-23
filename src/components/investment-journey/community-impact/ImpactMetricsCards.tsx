
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Users, 
  DollarSign, 
  Building2, 
  GraduationCap, 
  Home,
  Briefcase
} from "lucide-react";
import { AssessmentFormData } from "../types";

interface ImpactMetricsCardsProps {
  assessmentData: AssessmentFormData;
}

const ImpactMetricsCards = ({ assessmentData }: ImpactMetricsCardsProps) => {
  const investmentAmount = assessmentData.investmentAmount[0] || 1000;
  
  const metrics = [
    {
      title: "Black Business Investment",
      value: `$${(investmentAmount * 0.4).toLocaleString()}`,
      description: "Directly invested in Black-owned businesses",
      icon: Building2,
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      title: "Community Development",
      value: `$${(investmentAmount * 0.25).toLocaleString()}`,
      description: "Supporting community infrastructure and programs",
      icon: Users,
      color: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      title: "Education Funding",
      value: `$${(investmentAmount * 0.2).toLocaleString()}`,
      description: "Scholarships and educational programs",
      icon: GraduationCap,
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      title: "Housing Initiatives",
      value: `$${(investmentAmount * 0.15).toLocaleString()}`,
      description: "Affordable housing and homeownership programs",
      icon: Home,
      color: "text-orange-600",
      bgColor: "bg-orange-50"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric) => (
        <Card key={metric.title} className={`${metric.bgColor} border-none`}>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium">
              <metric.icon className={`h-4 w-4 ${metric.color}`} />
              {metric.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${metric.color} mb-1`}>
              {metric.value}
            </div>
            <p className="text-xs text-gray-600">
              {metric.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default ImpactMetricsCards;
