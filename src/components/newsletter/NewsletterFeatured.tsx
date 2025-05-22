
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, TrendingUp, FileText } from "lucide-react";

const featuredItems = [
  {
    id: 1,
    date: "June 2024",
    title: "Mid-Year Economic Update",
    description: "Analysis of housing market trends affecting Black homeownership and investment strategies for Q3-Q4.",
    topics: ["Housing", "Investments", "Market Analysis"],
    highlight: "Our most-read issue of 2024"
  },
  {
    id: 3,
    date: "December 2023",
    title: "Year-End Economic Review",
    description: "Review of 2023 economic indicators for Black communities and outlook for 2024.",
    topics: ["Economy", "Year Review", "Forecast"],
    highlight: "Editor's choice for comprehensive analysis"
  },
  {
    id: 5,
    date: "June 2023",
    title: "Wealth Building Strategies",
    description: "Expert advice on building generational wealth and closing the racial wealth gap.",
    topics: ["Wealth", "Investment", "Financial Planning"],
    highlight: "Most referenced by financial advisors"
  }
];

const NewsletterFeatured = () => {
  return (
    <div>
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="h-5 w-5 text-green-700" />
          <h2 className="text-2xl font-bold">Featured Newsletters</h2>
        </div>
        <p className="text-gray-600">
          Our most impactful and insightful newsletter editions selected by our editorial team.
        </p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {featuredItems.map((item) => (
          <Card key={item.id} className="border-green-100 shadow-md">
            <div className="bg-green-50 px-4 py-2 flex items-center gap-2">
              <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
              <span className="text-sm font-medium text-green-800">{item.highlight}</span>
            </div>
            <CardHeader>
              <div className="text-sm text-gray-500 mb-1">{item.date}</div>
              <CardTitle className="flex items-start gap-2">
                <FileText className="h-5 w-5 text-green-700 mt-1" />
                <span>{item.title}</span>
              </CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {item.topics.map((topic, index) => (
                  <Badge 
                    key={index}
                    variant="outline" 
                    className="bg-green-50 text-green-700 hover:bg-green-100"
                  >
                    {topic}
                  </Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-green-700 hover:bg-green-800" asChild>
                <Link to={`/newsletter/${item.id}`}>
                  Read Featured Newsletter
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default NewsletterFeatured;
