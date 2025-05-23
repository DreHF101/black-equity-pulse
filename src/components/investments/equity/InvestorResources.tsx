
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowRight, FileText, BookOpen, PenTool, Video } from "lucide-react";

const InvestorResources = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-2">Investor Resources</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Educational resources to help you make informed investment decisions and 
          understand the principles of equity crowdfunding.
        </p>
      </div>
      
      <Tabs defaultValue="guides" className="w-full">
        <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-8">
          <TabsTrigger value="guides">Guides</TabsTrigger>
          <TabsTrigger value="faq">FAQ</TabsTrigger>
          <TabsTrigger value="webinars">Webinars</TabsTrigger>
        </TabsList>
        
        <TabsContent value="guides" className="space-y-6">
          {guides.map((guide, index) => (
            <ResourceCard 
              key={index}
              title={guide.title}
              description={guide.description}
              icon={guide.icon}
              link={guide.link}
            />
          ))}
        </TabsContent>
        
        <TabsContent value="faq" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Frequently Asked Questions</CardTitle>
              <CardDescription>Common questions about equity crowdfunding</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b pb-4 last:border-b-0 last:pb-0">
                  <h3 className="font-medium mb-2">{faq.question}</h3>
                  <p className="text-gray-600 text-sm">{faq.answer}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="webinars" className="space-y-6">
          {webinars.map((webinar, index) => (
            <ResourceCard 
              key={index}
              title={webinar.title}
              description={webinar.description}
              icon={<Video className="h-8 w-8 text-purple-600" />}
              link={webinar.link}
              date={webinar.date}
            />
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
};

interface ResourceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  link: string;
  date?: string;
}

const ResourceCard = ({ title, description, icon, link, date }: ResourceCardProps) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start gap-4 pb-2">
        <div className="bg-purple-50 p-3 rounded-lg">
          {icon}
        </div>
        <div>
          <CardTitle>{title}</CardTitle>
          {date && <p className="text-sm text-gray-500 mt-1">Recorded: {date}</p>}
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-gray-600">{description}</p>
      </CardContent>
      <CardFooter>
        <Button variant="outline" className="gap-2" asChild>
          <Link to={link}>
            <span>Access Resource</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

const guides = [
  {
    title: "Equity Crowdfunding 101",
    description: "Learn the basics of equity crowdfunding, how it works, and why it's an important tool for closing the racial wealth gap.",
    icon: <BookOpen className="h-8 w-8 text-purple-600" />,
    link: "/investments/resources/crowdfunding-101"
  },
  {
    title: "Due Diligence Checklist",
    description: "A comprehensive checklist to help you evaluate startup investments and make informed decisions.",
    icon: <FileText className="h-8 w-8 text-purple-600" />,
    link: "/investments/resources/due-diligence"
  },
  {
    title: "Understanding Term Sheets",
    description: "Decode the legal language in startup investment agreements and understand what you're signing.",
    icon: <PenTool className="h-8 w-8 text-purple-600" />,
    link: "/investments/resources/term-sheets"
  }
];

const faqs = [
  {
    question: "What is the minimum amount I can invest?",
    answer: "The minimum investment amount varies by startup, but can be as low as $25. Each startup listing will clearly state the minimum investment required."
  },
  {
    question: "How do I make money from my investments?",
    answer: "Returns on equity investments typically come when the company is acquired, goes public through an IPO, or issues dividends to shareholders. The timeline for returns varies and investments should be considered long-term."
  },
  {
    question: "How are startups vetted before appearing on your platform?",
    answer: "Our team conducts thorough due diligence on each startup, including reviewing financials, business model, market opportunity, team credentials, and legal compliance. Only about 5% of startups that apply are accepted to our platform."
  },
  {
    question: "What happens if a startup I invested in fails?",
    answer: "Startup investments are high-risk, and if a company fails, you may lose your investment. We recommend diversifying by investing smaller amounts across multiple startups to manage risk."
  },
  {
    question: "Can I sell my shares after investing?",
    answer: "Startup investments are generally illiquid, meaning you cannot easily sell your shares until there's an exit event. Some platforms offer secondary markets, but these are limited and not guaranteed."
  }
];

const webinars = [
  {
    title: "Building Generational Wealth Through Startup Investing",
    description: "Learn how equity investments in startups can help build lasting wealth for your family and community.",
    date: "May 15, 2025",
    link: "/investments/webinars/generational-wealth"
  },
  {
    title: "Understanding Startup Valuation",
    description: "Discover how to evaluate startup valuations and determine if an investment opportunity is fairly priced.",
    date: "April 23, 2025",
    link: "/investments/webinars/startup-valuation"
  },
  {
    title: "Diversification Strategies for Angel Investors",
    description: "Expert advice on building a diverse portfolio of startup investments to maximize returns while managing risk.",
    date: "March 8, 2025",
    link: "/investments/webinars/diversification"
  }
];

export default InvestorResources;
