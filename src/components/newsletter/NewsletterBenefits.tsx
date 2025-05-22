
import { BookOpen, ChartBar, Calendar, DollarSign, Lightbulb } from "lucide-react";

const benefits = [
  {
    icon: ChartBar,
    title: "Data-Driven Insights",
    description: "Receive the latest statistics on Black economic progress, with analysis that goes beyond raw numbers."
  },
  {
    icon: DollarSign,
    title: "Investment Opportunities",
    description: "Learn about vetted investment and crowdfunding opportunities to build wealth in Black communities."
  },
  {
    icon: BookOpen,
    title: "Financial Education",
    description: "Access educational resources to improve financial literacy and build generational wealth."
  },
  {
    icon: Calendar,
    title: "Event Notifications",
    description: "Stay informed about upcoming workshops, webinars, and networking events in your area."
  },
  {
    icon: Lightbulb,
    title: "Policy Updates",
    description: "Learn about policy changes affecting Black economic advancement and how to take action."
  }
];

const NewsletterBenefits = () => {
  return (
    <div className="bg-slate-50 rounded-xl p-6 h-full">
      <h2 className="text-2xl font-bold mb-6">Why Subscribe?</h2>
      
      <div className="space-y-6">
        {benefits.map((benefit, index) => (
          <div key={index} className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="bg-green-100 p-2 rounded-full text-green-700">
                <benefit.icon className="h-6 w-6" />
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-lg">{benefit.title}</h3>
              <p className="text-gray-600">{benefit.description}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-8 p-4 bg-green-50 border border-green-200 rounded-lg">
        <p className="text-sm text-green-800">
          <strong>Join our community:</strong> By subscribing, you'll be part of a growing network of individuals 
          committed to closing the wealth gap by 2040. We respect your privacy and will never share your information.
        </p>
      </div>
    </div>
  );
};

export default NewsletterBenefits;
