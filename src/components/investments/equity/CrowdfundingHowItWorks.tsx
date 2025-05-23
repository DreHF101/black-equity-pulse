
import { 
  BarChart,
  Users,
  Search,
  ClipboardCheck,
  CreditCard,
  ChartLineUp,
  Award 
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const CrowdfundingHowItWorks = () => {
  const steps = [
    {
      icon: <Search className="h-10 w-10 text-purple-600" />,
      title: "Browse Startups",
      description: "Explore pre-vetted Black-owned startups looking for investors. Each listing includes detailed information about the company, team, financials, and growth potential."
    },
    {
      icon: <ClipboardCheck className="h-10 w-10 text-purple-600" />,
      title: "Due Diligence",
      description: "Review the startup's pitch deck, financial projections, team background, and market opportunity. All startups undergo rigorous vetting by our investment team."
    },
    {
      icon: <CreditCard className="h-10 w-10 text-purple-600" />,
      title: "Make Your Investment",
      description: "Decide how much to invest, starting from as little as $25. Complete the secure investment process online and receive confirmation of your shares."
    },
    {
      icon: <ChartLineUp className="h-10 w-10 text-purple-600" />,
      title: "Track Performance",
      description: "Stay updated with quarterly reports and key milestones. Monitor your investment portfolio and track the growth of the startups you've invested in."
    },
    {
      icon: <Award className="h-10 w-10 text-purple-600" />,
      title: "Returns & Exit",
      description: "Realize returns when the startup gets acquired, goes public, or through dividend distributions. Your investment directly supports Black entrepreneurship and economic growth."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <BarChart className="h-12 w-12 text-purple-600 mx-auto mb-4" />
        <h2 className="text-3xl font-bold mb-2">How Equity Crowdfunding Works</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Our platform makes it easy to invest in promising Black-owned startups, even if you're new to investing. 
          Here's how the process works:
        </p>
      </div>
      
      <div className="space-y-6">
        {steps.map((step, index) => (
          <Card key={index} className="border-l-4 border-l-purple-400">
            <CardHeader className="flex flex-row items-start gap-4 pb-2">
              <div className="bg-purple-50 p-3 rounded-lg">
                {step.icon}
              </div>
              <div>
                <CardTitle className="text-xl">Step {index + 1}: {step.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">{step.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <Card className="mt-10 bg-purple-50">
        <CardHeader>
          <CardTitle>Why Equity Crowdfunding?</CardTitle>
          <CardDescription>The benefits of investing in startups through our platform</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex gap-3">
            <div className="bg-white p-2 rounded-lg h-fit">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium mb-1">Community Impact</h3>
              <p className="text-sm text-gray-600">Your investment directly supports Black entrepreneurs and helps close the funding gap that Black-owned startups face.</p>
            </div>
          </div>
          <div className="flex gap-3">
            <div className="bg-white p-2 rounded-lg h-fit">
              <BarChart className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h3 className="font-medium mb-1">Growth Potential</h3>
              <p className="text-sm text-gray-600">Early-stage investments can yield significant returns as startups grow and succeed in the market.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CrowdfundingHowItWorks;
