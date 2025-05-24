
import { useParams, Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Download, Share } from "lucide-react";

// Mock newsletter data - in a real app this would come from an API
const newsletterData = {
  "1": {
    id: "1",
    date: "June 2024",
    title: "Mid-Year Economic Update",
    description: "Analysis of housing market trends affecting Black homeownership and investment strategies for Q3-Q4.",
    topics: ["Housing", "Investments", "Market Analysis"],
    content: `
      <h2>Housing Market Trends Impact on Black Homeownership</h2>
      <p>The housing market in 2024 has shown significant shifts that particularly affect Black communities...</p>
      
      <h3>Key Statistics</h3>
      <ul>
        <li>Black homeownership rate decreased by 2.3% compared to Q1 2024</li>
        <li>Average home prices in predominantly Black neighborhoods increased by 15%</li>
        <li>Mortgage approval rates for Black applicants remain 20% lower than national average</li>
      </ul>
      
      <h3>Investment Strategies for Q3-Q4</h3>
      <p>Based on current market conditions, we recommend the following investment approaches...</p>
      
      <h3>Community Impact Analysis</h3>
      <p>Our analysis shows that targeted investment in Black-owned businesses and community development...</p>
    `,
    downloadUrl: "/newsletters/june-2024.pdf"
  },
  "2": {
    id: "2",
    date: "March 2024",
    title: "Education Special Issue",
    description: "Deep dive into education statistics, HBCU funding initiatives, and scholarship opportunities.",
    topics: ["Education", "Funding", "Scholarships"],
    content: `
      <h2>HBCU Funding Initiatives Show Promise</h2>
      <p>Recent federal and private funding initiatives have shown significant impact on HBCU sustainability...</p>
      
      <h3>Scholarship Opportunities</h3>
      <p>New scholarship programs specifically targeting Black students in STEM fields...</p>
      
      <h3>Education Statistics Update</h3>
      <p>Latest data shows improvements in graduation rates but persistent funding gaps...</p>
    `,
    downloadUrl: "/newsletters/march-2024.pdf"
  }
  // Add more newsletter data as needed
};

const NewsletterDetail = () => {
  const { id } = useParams<{ id: string }>();
  const newsletter = id ? newsletterData[id as keyof typeof newsletterData] : null;

  if (!newsletter) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-2xl font-bold mb-4">Newsletter Not Found</h1>
          <p className="text-gray-600 mb-6">The newsletter you're looking for doesn't exist.</p>
          <Button asChild>
            <Link to="/newsletter">Back to Newsletter</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Navigation */}
        <div className="mb-6">
          <Button variant="outline" asChild className="mb-4">
            <Link to="/newsletter" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Newsletter
            </Link>
          </Button>
        </div>

        {/* Newsletter Header */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <div className="text-sm text-gray-500 mb-2">{newsletter.date}</div>
                <CardTitle className="text-3xl mb-3">{newsletter.title}</CardTitle>
                <p className="text-gray-600 mb-4">{newsletter.description}</p>
                <div className="flex flex-wrap gap-2">
                  {newsletter.topics.map((topic, index) => (
                    <Badge 
                      key={index}
                      variant="outline" 
                      className="bg-green-50 text-green-700 hover:bg-green-100"
                    >
                      {topic}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">
                  <Share className="h-4 w-4 mr-2" />
                  Share
                </Button>
                <Button variant="outline" size="sm">
                  <Download className="h-4 w-4 mr-2" />
                  Download PDF
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Newsletter Content */}
        <Card>
          <CardContent className="p-8">
            <div 
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: newsletter.content }}
            />
          </CardContent>
        </Card>

        {/* Navigation to other newsletters */}
        <div className="mt-8 flex justify-between">
          <Button variant="outline" asChild>
            <Link to="/newsletter/archive">View All Newsletters</Link>
          </Button>
          <Button asChild>
            <Link to="/newsletter">Subscribe to Newsletter</Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NewsletterDetail;
