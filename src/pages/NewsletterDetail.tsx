
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User, Tag, Download, Share2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

// This data would normally come from your API
const newsletters = [
  {
    id: "1",
    date: "June 2024",
    title: "Mid-Year Economic Update",
    description: "Analysis of housing market trends affecting Black homeownership and investment strategies for Q3-Q4.",
    topics: ["Housing", "Investments", "Market Analysis"],
    author: "Dr. Maya Johnson",
    content: {
      summary: `
        <p>The first half of 2024 has shown significant shifts in housing market trends that directly impact Black homeownership rates across the United States. This newsletter analyzes these trends and provides strategic investment recommendations for the remainder of the year.</p>
        <p>Key findings indicate that while mortgage rates have stabilized, housing prices in predominantly Black neighborhoods continue to appreciate at a slower rate than in predominantly white neighborhoods, perpetuating the equity gap.</p>
      `,
      keyFindings: [
        {
          title: "Housing Market Analysis",
          content: "Black homeownership rates reached 45.3% in Q2 2024, still significantly lower than the 74.2% rate for white households. However, this represents a 2.1% increase since 2023, showing positive momentum."
        },
        {
          title: "Mortgage Lending Trends",
          content: "Mortgage approval rates for Black applicants have improved by 4% year-over-year, though disparities persist with approval rates still 15 percentage points lower than for white applicants with similar financial profiles."
        },
        {
          title: "Investment Strategies",
          content: "Community-focused Real Estate Investment Trusts (REITs) that prioritize affordable housing in historically Black neighborhoods have shown 7.2% better returns than standard residential REITs in the first half of 2024."
        }
      ],
      dataTable: {
        title: "Homeownership Rates by Demographics (Q2 2024)",
        headers: ["Demographic", "Homeownership Rate", "YOY Change", "5-Year Trend"],
        rows: [
          ["Black/African American", "45.3%", "+2.1%", "+3.7%"],
          ["White (non-Hispanic)", "74.2%", "+0.4%", "+1.3%"],
          ["Hispanic/Latino", "51.1%", "+1.8%", "+4.2%"],
          ["Asian American", "62.8%", "+1.2%", "+2.9%"]
        ]
      }
    }
  },
  {
    id: "2",
    date: "March 2024",
    title: "Education Special Issue",
    description: "Deep dive into education statistics, HBCU funding initiatives, and scholarship opportunities.",
    topics: ["Education", "Funding", "Scholarships"],
    author: "Prof. Andre Williams",
    content: {
      summary: `
        <p>This special issue focuses on the state of education in the Black community, with particular emphasis on HBCU funding initiatives and scholarship opportunities that have emerged in early 2024.</p>
        <p>Our analysis shows that while federal funding for HBCUs has increased by 12% this year, significant gaps remain in endowment sizes and research grants when compared to predominantly white institutions.</p>
      `,
      keyFindings: [
        {
          title: "HBCU Funding Status",
          content: "Federal funding for HBCUs has increased by 12% in 2024, but the average HBCU endowment remains at only 28% of the average endowment for comparable predominantly white institutions."
        },
        {
          title: "Scholarship Opportunities",
          content: "Private sector scholarship funding specifically for Black students has increased by 18% in the past year, with technology and healthcare sectors leading in new scholarship creation."
        },
        {
          title: "Academic Achievement",
          content: "Black student enrollment in STEM fields has increased by 7.3% year-over-year, though representation gaps persist across most specialized fields, particularly in advanced degree programs."
        }
      ],
      dataTable: {
        title: "HBCU vs PWI Comparison (2024)",
        headers: ["Metric", "HBCUs", "PWIs", "Gap"],
        rows: [
          ["Average Endowment", "$42.3M", "$158.7M", "-$116.4M"],
          ["Federal Research Grants", "$13.5M", "$47.2M", "-$33.7M"],
          ["Corporate Partnerships", "8.3 avg", "22.5 avg", "-14.2"],
          ["Student-to-Faculty Ratio", "15:1", "12:1", "+3 students"]
        ]
      }
    }
  },
  {
    id: "3",
    date: "December 2023",
    title: "Year-End Economic Review",
    description: "Review of 2023 economic indicators for Black communities and outlook for 2024.",
    topics: ["Economy", "Year Review", "Forecast"],
    author: "Alicia Thompson, MBA",
    content: {
      summary: `
        <p>As we close out 2023, this newsletter provides a comprehensive review of economic indicators specific to Black communities across the United States, and offers projections for economic trends in 2024.</p>
        <p>While the overall economy has shown resilience, our analysis indicates that economic recovery has been uneven, with Black households recovering more slowly from recent economic challenges.</p>
      `,
      keyFindings: [
        {
          title: "Employment Statistics",
          content: "Black unemployment ended 2023 at 6.3%, compared to the national average of 3.7%. This gap of 2.6 percentage points represents an improvement from the 3.1 point gap at the end of 2022."
        },
        {
          title: "Business Formation",
          content: "Black-owned business formations increased by 9.7% in 2023, outpacing the national average of 6.2%, indicating growing entrepreneurship despite persistent barriers to capital access."
        },
        {
          title: "2024 Economic Forecast",
          content: "Projections suggest continued but slower growth in Black business formation (estimated 7.2%), with particular opportunities in healthcare technology, green energy, and financial technology sectors."
        }
      ],
      dataTable: {
        title: "Economic Indicators (2023)",
        headers: ["Indicator", "Black Community", "National Average", "Gap"],
        rows: [
          ["Unemployment Rate", "6.3%", "3.7%", "+2.6%"],
          ["Median Household Income", "$48,700", "$74,580", "-$25,880"],
          ["Business Ownership Rate", "4.3%", "10.2%", "-5.9%"],
          ["Home Equity Growth", "+5.2%", "+7.8%", "-2.6%"]
        ]
      }
    }
  },
  {
    id: "4",
    date: "September 2023",
    title: "Employment & Entrepreneurship",
    description: "Analysis of employment gaps and profiles of successful Black entrepreneurs.",
    topics: ["Employment", "Entrepreneurship", "Success Stories"],
    author: "Marcus Johnson"
  },
  {
    id: "5",
    date: "June 2023",
    title: "Wealth Building Strategies",
    description: "Expert advice on building generational wealth and closing the racial wealth gap.",
    topics: ["Wealth", "Investment", "Financial Planning"],
    author: "Tasha Williams, CFP"
  },
  {
    id: "6",
    date: "March 2023",
    title: "Community Investment Report",
    description: "Spotlight on community investment projects and their impacts across the country.",
    topics: ["Community", "Investment", "Impact"],
    author: "Dr. James Cooper"
  }
];

const NewsletterDetail = () => {
  const { id } = useParams();
  const [newsletter, setNewsletter] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // In a real application, you would fetch this data from an API
    // For now, we'll simulate an API request with setTimeout
    setLoading(true);
    setTimeout(() => {
      const foundNewsletter = newsletters.find(n => n.id === id);
      setNewsletter(foundNewsletter || null);
      setLoading(false);
    }, 500);
  }, [id]);

  if (loading) {
    return (
      <div className="container mx-auto py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse space-y-4">
            <div className="h-8 bg-gray-200 rounded w-3/4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            <div className="h-64 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!newsletter) {
    return (
      <div className="container mx-auto py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Newsletter Not Found</h1>
          <p className="text-gray-600 mb-8">The newsletter you're looking for doesn't exist or has been removed.</p>
          <Button asChild>
            <Link to="/newsletter">Back to Newsletters</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Button variant="outline" asChild className="mb-6">
            <Link to="/newsletter" className="flex items-center">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Newsletters
            </Link>
          </Button>
          
          <div className="flex items-center gap-2 text-sm text-green-700 mb-2">
            <Calendar className="h-4 w-4" />
            <span>{newsletter.date}</span>
          </div>
          
          <h1 className="text-3xl font-bold mb-3">{newsletter.title}</h1>
          
          {newsletter.author && (
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
              <User className="h-4 w-4" />
              <span>By {newsletter.author}</span>
            </div>
          )}
          
          <div className="flex flex-wrap gap-2 mb-6">
            {newsletter.topics?.map((topic: string, index: number) => (
              <div 
                key={index}
                className="px-3 py-1 bg-green-50 text-green-700 text-sm rounded-full flex items-center"
              >
                <Tag className="h-3 w-3 mr-1" />
                {topic}
              </div>
            ))}
          </div>
          
          <Separator className="my-6" />
        </div>
        
        <div className="prose max-w-none mb-12">
          {newsletter.content ? (
            <div>
              <div dangerouslySetInnerHTML={{ __html: newsletter.content.summary }} className="mb-8"></div>
              
              <Tabs defaultValue="content" className="mb-12">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="content">Key Findings</TabsTrigger>
                  <TabsTrigger value="data">Data Tables</TabsTrigger>
                  <TabsTrigger value="resources">Resources</TabsTrigger>
                </TabsList>
                
                <TabsContent value="content" className="mt-6">
                  <div className="space-y-8">
                    {newsletter.content.keyFindings.map((finding: any, index: number) => (
                      <div key={index} className="space-y-2">
                        <h3 className="text-xl font-bold text-green-800">{finding.title}</h3>
                        <p className="text-gray-700">{finding.content}</p>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                
                <TabsContent value="data" className="mt-6">
                  {newsletter.content.dataTable && (
                    <div>
                      <h3 className="text-xl font-bold mb-4">{newsletter.content.dataTable.title}</h3>
                      <div className="rounded-md border">
                        <Table>
                          <TableHeader>
                            <TableRow>
                              {newsletter.content.dataTable.headers.map((header: string, i: number) => (
                                <TableHead key={i}>{header}</TableHead>
                              ))}
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {newsletter.content.dataTable.rows.map((row: string[], i: number) => (
                              <TableRow key={i}>
                                {row.map((cell: string, j: number) => (
                                  <TableCell key={j}>{cell}</TableCell>
                                ))}
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </div>
                      <p className="text-sm text-gray-500 mt-2">Source: BlackStats Economic Analysis, {newsletter.date}</p>
                    </div>
                  )}
                </TabsContent>
                
                <TabsContent value="resources" className="mt-6">
                  <div className="rounded-lg bg-slate-50 p-6">
                    <h3 className="text-xl font-bold mb-4">Additional Resources</h3>
                    <ul className="space-y-4">
                      <li>
                        <Button variant="outline" className="w-full justify-start">
                          <Download className="mr-2 h-4 w-4" />
                          Download Full PDF Report
                        </Button>
                      </li>
                      <li>
                        <Button variant="outline" className="w-full justify-start">
                          <Download className="mr-2 h-4 w-4" />
                          Download Data Tables (Excel)
                        </Button>
                      </li>
                      <li>
                        <Button variant="outline" className="w-full justify-start">
                          <Share2 className="mr-2 h-4 w-4" />
                          Share This Newsletter
                        </Button>
                      </li>
                    </ul>
                    
                    <div className="mt-8">
                      <h4 className="font-medium mb-2">Related Reports</h4>
                      <ul className="space-y-2 text-sm">
                        {newsletters
                          .filter(n => n.id !== newsletter.id)
                          .slice(0, 3)
                          .map(n => (
                            <li key={n.id}>
                              <Link 
                                to={`/newsletter/${n.id}`} 
                                className="text-green-700 hover:underline"
                              >
                                {n.title} ({n.date})
                              </Link>
                            </li>
                          ))
                        }
                      </ul>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          ) : (
            <div className="py-12 text-center">
              <p className="text-gray-500">Detailed content for this newsletter is not available.</p>
              <Button asChild className="mt-4">
                <Link to="/newsletter">Back to Newsletter Archive</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewsletterDetail;
