
import { DollarSign, Briefcase, BarChart2 } from "lucide-react";
import InvestmentTypeCard from "@/components/investments/InvestmentTypeCard";

const InvestmentOptions = () => {
  const investmentTypes = [
    {
      id: "direct",
      title: "Direct Investment",
      description: "Directly invest in community projects and Black-owned businesses",
      icon: <DollarSign className="h-10 w-10 text-green-600" />,
      backgroundColor: "bg-green-50",
      features: [
        "Minimum investment: $100",
        "Choose specific projects",
        "Potential returns on investment"
      ],
      buttonText: "Invest Now",
      buttonLink: "/invest-now"
    },
    {
      id: "fund",
      title: "Community Fund",
      description: "Invest in a diversified portfolio of Black-owned businesses and community development",
      icon: <Briefcase className="h-10 w-10 text-blue-600" />,
      backgroundColor: "bg-blue-50",
      features: [
        "Minimum investment: $50",
        "Professionally managed portfolio",
        "Quarterly dividend payments"
      ],
      buttonText: "Explore Funds",
      buttonLink: "/explore-funds",
      buttonColor: "blue"
    },
    {
      id: "equity",
      title: "Equity Crowdfunding",
      description: "Become a shareholder in early-stage Black-owned startups with growth potential",
      icon: <BarChart2 className="h-10 w-10 text-purple-600" />,
      backgroundColor: "bg-purple-50",
      features: [
        "Minimum investment: $25",
        "Access to pre-vetted startups",
        "Potential for high returns"
      ],
      buttonText: "View Startups",
      buttonLink: "/investments/startups",
      buttonColor: "purple"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto mb-16">
      <h2 className="text-2xl font-bold mb-6">Investment Options</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {investmentTypes.map((type) => (
          <InvestmentTypeCard 
            key={type.id}
            title={type.title}
            description={type.description}
            icon={type.icon}
            backgroundColor={type.backgroundColor}
            features={type.features}
            buttonText={type.buttonText}
            buttonLink={type.buttonLink}
            buttonColor={type.buttonColor}
          />
        ))}
      </div>
    </div>
  );
};

export default InvestmentOptions;
