
import { Calendar, ExternalLink } from "lucide-react";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CompanyUpdate } from "@/types/investments";

interface UpdatesTabProps {
  updates?: CompanyUpdate[];
}

const UpdatesTab = ({ updates = [] }: UpdatesTabProps) => {
  const displayUpdates = updates.length > 0 ? updates : defaultUpdates;

  return (
    <div className="py-6">
      <h2 className="text-2xl font-semibold mb-6">Company Updates</h2>
      <div className="space-y-6">
        {displayUpdates.map((update, index) => (
          <Card key={index}>
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle>{update.title}</CardTitle>
                <Badge variant="outline" className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {update.date}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700">{update.content}</p>
              
              {update.link && (
                <a 
                  href={update.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center mt-4 text-purple-600 hover:text-purple-800"
                >
                  Read more
                  <ExternalLink className="h-3 w-3 ml-1" />
                </a>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

const defaultUpdates: CompanyUpdate[] = [
  {
    title: "Q1 2025 Results Exceed Expectations",
    date: "April 15, 2025",
    content: "We're excited to announce that we've exceeded our Q1 2025 targets by 27%. Our customer acquisition costs have decreased by 18% while our retention rate has improved to 92%.",
    link: ""
  },
  {
    title: "New Strategic Partnership Announced",
    date: "March 8, 2025",
    content: "We've finalized a strategic partnership with IndustryLeader Inc. that will expand our market reach and provide additional distribution channels for our products.",
    link: ""
  },
  {
    title: "Product Launch Success",
    date: "February 12, 2025",
    content: "Our new product line has launched successfully with over 5,000 sign-ups in the first week, exceeding our projections by 40%.",
    link: ""
  }
];

export default UpdatesTab;
