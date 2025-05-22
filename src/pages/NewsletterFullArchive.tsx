
import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

// This would typically come from an API
const allNewsletters = [
  {
    id: "1",
    date: "June 2024",
    title: "Mid-Year Economic Update",
    description: "Analysis of housing market trends affecting Black homeownership and investment strategies for Q3-Q4.",
    topics: ["Housing", "Investments", "Market Analysis"]
  },
  {
    id: "2",
    date: "March 2024",
    title: "Education Special Issue",
    description: "Deep dive into education statistics, HBCU funding initiatives, and scholarship opportunities.",
    topics: ["Education", "Funding", "Scholarships"]
  },
  {
    id: "3",
    date: "December 2023",
    title: "Year-End Economic Review",
    description: "Review of 2023 economic indicators for Black communities and outlook for 2024.",
    topics: ["Economy", "Year Review", "Forecast"]
  },
  {
    id: "4",
    date: "September 2023",
    title: "Employment & Entrepreneurship",
    description: "Analysis of employment gaps and profiles of successful Black entrepreneurs.",
    topics: ["Employment", "Entrepreneurship", "Success Stories"]
  },
  {
    id: "5",
    date: "June 2023",
    title: "Wealth Building Strategies",
    description: "Expert advice on building generational wealth and closing the racial wealth gap.",
    topics: ["Wealth", "Investment", "Financial Planning"]
  },
  {
    id: "6",
    date: "March 2023",
    title: "Community Investment Report",
    description: "Spotlight on community investment projects and their impacts across the country.",
    topics: ["Community", "Investment", "Impact"]
  },
  {
    id: "7",
    date: "December 2022",
    title: "Financial Literacy Special",
    description: "Resources and strategies for improving financial literacy within Black communities.",
    topics: ["Finance", "Education", "Resources"]
  },
  {
    id: "8",
    date: "September 2022",
    title: "Healthcare Disparities Report",
    description: "Analysis of healthcare access disparities and policy recommendations.",
    topics: ["Health", "Policy", "Equity"]
  },
  {
    id: "9",
    date: "June 2022",
    title: "Juneteenth Economic Special",
    description: "Historical analysis of economic progress since emancipation and current challenges.",
    topics: ["History", "Economics", "Juneteenth"]
  },
  {
    id: "10",
    date: "March 2022",
    title: "Black Business Growth Report",
    description: "Spotlight on Black-owned business growth trends and success strategies.",
    topics: ["Business", "Growth", "Entrepreneurship"]
  },
  {
    id: "11",
    date: "December 2021",
    title: "Year in Review: Post-Pandemic Economy",
    description: "Analysis of pandemic recovery and economic impacts on Black communities.",
    topics: ["Economy", "Pandemic", "Recovery"]
  },
  {
    id: "12",
    date: "September 2021",
    title: "Education Equity Report",
    description: "Analysis of education funding disparities and their impact on Black students.",
    topics: ["Education", "Equity", "Funding"]
  }
];

// Available topics for filtering
const allTopics = [
  "Housing", "Investments", "Market Analysis", "Education", "Funding",
  "Scholarships", "Economy", "Year Review", "Forecast", "Employment",
  "Entrepreneurship", "Success Stories", "Wealth", "Investment",
  "Financial Planning", "Community", "Impact", "Finance", "Resources",
  "Health", "Policy", "Equity", "History", "Economics", "Juneteenth",
  "Business", "Growth", "Pandemic", "Recovery"
];

const NewsletterFullArchive = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopic, setSelectedTopic] = useState("all-topics");
  const [selectedYear, setSelectedYear] = useState("all-years");
  
  // Extract unique years from newsletter dates
  const years = [...new Set(allNewsletters.map(newsletter => {
    const year = newsletter.date.split(" ")[1];
    return year;
  }))].sort((a, b) => parseInt(b) - parseInt(a));
  
  // Filter newsletters based on search query, topic, and year
  const filteredNewsletters = allNewsletters.filter(newsletter => {
    const matchesSearch = searchQuery === "" || 
      newsletter.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      newsletter.description.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesTopic = selectedTopic === "all-topics" || 
      newsletter.topics.includes(selectedTopic);
      
    const matchesYear = selectedYear === "all-years" || 
      newsletter.date.includes(selectedYear);
      
    return matchesSearch && matchesTopic && matchesYear;
  });

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <h1 className="text-3xl font-bold mb-3">Newsletter Archive</h1>
          <p className="text-gray-600 mb-8">
            Browse our complete collection of newsletters providing insights on Black economic data, 
            investment opportunities, and community resources.
          </p>
          
          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div>
              <Input
                placeholder="Search newsletters..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full"
              />
            </div>
            <div>
              <Select value={selectedTopic} onValueChange={setSelectedTopic}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by topic" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-topics">All Topics</SelectItem>
                  {allTopics.sort().map((topic) => (
                    <SelectItem key={topic} value={topic}>
                      {topic}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Select value={selectedYear} onValueChange={setSelectedYear}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-years">All Years</SelectItem>
                  {years.map((year) => (
                    <SelectItem key={year} value={year}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          {/* Results count */}
          <p className="text-gray-500 mb-6">
            Displaying {filteredNewsletters.length} of {allNewsletters.length} newsletters
          </p>
        </div>
        
        {/* Newsletter Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {filteredNewsletters.map((item) => (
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
        
        {/* Pagination */}
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious href="#" />
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">1</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#" isActive>2</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationLink href="#">3</PaginationLink>
            </PaginationItem>
            <PaginationItem>
              <PaginationNext href="#" />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
};

export default NewsletterFullArchive;
