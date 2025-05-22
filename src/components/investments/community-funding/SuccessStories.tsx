
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

interface SuccessStory {
  id: number;
  name: string;
  fundingRaised: string;
  investorReturn: string;
  impact: string;
  year: number;
}

const SuccessStories = () => {
  const successStories: SuccessStory[] = [
    {
      id: 1,
      name: "UrbanCore Technology",
      fundingRaised: "$420,000",
      investorReturn: "16% annually",
      impact: "Created 28 tech jobs in Black community",
      year: 2022,
    },
    {
      id: 2,
      name: "Greenlight Housing Development",
      fundingRaised: "$1.2 million",
      investorReturn: "8% annually",
      impact: "Built 45 affordable housing units",
      year: 2021,
    },
    {
      id: 3,
      name: "Heritage Foods Market",
      fundingRaised: "$250,000",
      investorReturn: "11% annually",
      impact: "Provided fresh food access to 5,000+ residents",
      year: 2023,
    },
    {
      id: 4,
      name: "Next Gen Financial Education",
      fundingRaised: "$180,000",
      investorReturn: "9% annually",
      impact: "Financial literacy training for 3,000+ youth",
      year: 2022,
    },
  ];

  return (
    <>
      <h3 className="text-xl font-bold mt-12 mb-6">Funding Success Stories</h3>
      <Card>
        <CardHeader>
          <CardTitle>Previous Investment Outcomes</CardTitle>
          <CardDescription>
            Successful community funding initiatives and their impacts
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Project</TableHead>
                <TableHead>Funding Raised</TableHead>
                <TableHead>Investor Return</TableHead>
                <TableHead>Community Impact</TableHead>
                <TableHead>Year</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {successStories.map((story) => (
                <TableRow key={story.id}>
                  <TableCell className="font-medium">{story.name}</TableCell>
                  <TableCell>{story.fundingRaised}</TableCell>
                  <TableCell>{story.investorReturn}</TableCell>
                  <TableCell>{story.impact}</TableCell>
                  <TableCell>{story.year}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
};

export default SuccessStories;
