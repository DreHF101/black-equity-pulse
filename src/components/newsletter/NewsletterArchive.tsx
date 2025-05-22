
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Archive, FileText } from "lucide-react";

const archiveItems = [
  {
    id: 1,
    date: "June 2024",
    title: "Mid-Year Economic Update",
    description: "Analysis of housing market trends affecting Black homeownership and investment strategies for Q3-Q4.",
    topics: ["Housing", "Investments", "Market Analysis"]
  },
  {
    id: 2,
    date: "March 2024",
    title: "Education Special Issue",
    description: "Deep dive into education statistics, HBCU funding initiatives, and scholarship opportunities.",
    topics: ["Education", "Funding", "Scholarships"]
  },
  {
    id: 3,
    date: "December 2023",
    title: "Year-End Economic Review",
    description: "Review of 2023 economic indicators for Black communities and outlook for 2024.",
    topics: ["Economy", "Year Review", "Forecast"]
  },
  {
    id: 4,
    date: "September 2023",
    title: "Employment & Entrepreneurship",
    description: "Analysis of employment gaps and profiles of successful Black entrepreneurs.",
    topics: ["Employment", "Entrepreneurship", "Success Stories"]
  },
  {
    id: 5,
    date: "June 2023",
    title: "Wealth Building Strategies",
    description: "Expert advice on building generational wealth and closing the racial wealth gap.",
    topics: ["Wealth", "Investment", "Financial Planning"]
  },
  {
    id: 6,
    date: "March 2023",
    title: "Community Investment Report",
    description: "Spotlight on community investment projects and their impacts across the country.",
    topics: ["Community", "Investment", "Impact"]
  }
];

const NewsletterArchive = () => {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {archiveItems.map((item) => (
          <Card key={item.id}>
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
              <Button variant="outline" className="w-full" asChild>
                <Link to={`/newsletter/${item.id}`}>
                  Read Newsletter
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      <div className="mt-8 text-center">
        <Button variant="outline" className="px-6 py-2 flex items-center gap-2" asChild>
          <Link to="/newsletter/archive">
            <Archive className="h-4 w-4" />
            View Full Archive
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default NewsletterArchive;
