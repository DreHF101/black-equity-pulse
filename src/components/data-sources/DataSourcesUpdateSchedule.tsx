
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// Data update history
const updateHistory = [
  {
    quarter: "Q1 2023",
    updates: 27,
    newSources: 3,
    majorChanges: 5
  },
  {
    quarter: "Q2 2023",
    updates: 31,
    newSources: 2,
    majorChanges: 4
  },
  {
    quarter: "Q3 2023",
    updates: 42,
    newSources: 5,
    majorChanges: 8
  },
  {
    quarter: "Q4 2023",
    updates: 38,
    newSources: 4,
    majorChanges: 6
  },
  {
    quarter: "Q1 2024",
    updates: 45,
    newSources: 6,
    majorChanges: 9
  },
  {
    quarter: "Q2 2024",
    updates: 49,
    newSources: 4,
    majorChanges: 7
  }
];

// Scheduled updates
const scheduledUpdates = [
  {
    category: "Employment",
    nextUpdate: "July 15, 2024",
    source: "Bureau of Labor Statistics",
    details: "Quarterly employment statistics including unemployment rates by race and occupation types"
  },
  {
    category: "Education",
    nextUpdate: "August 2, 2024",
    source: "National Center for Education Statistics",
    details: "Annual education metrics including graduation rates, achievement gaps, and funding disparities"
  },
  {
    category: "Housing",
    nextUpdate: "August 23, 2024",
    source: "Department of Housing and Urban Development",
    details: "Quarterly housing statistics including homeownership rates, mortgage approval rates, and housing conditions"
  },
  {
    category: "Crime & Justice",
    nextUpdate: "September 10, 2024",
    source: "Bureau of Justice Statistics",
    details: "Mid-year crime data including arrest rates, police activity, and incarceration statistics by demographic"
  },
  {
    category: "Income & Wealth",
    nextUpdate: "September 30, 2024",
    source: "U.S. Census Bureau",
    details: "Quarterly income and wealth metrics including median income, wealth gap measurements, and poverty rates"
  },
  {
    category: "Health",
    nextUpdate: "October 15, 2024",
    source: "Centers for Disease Control and Prevention",
    details: "Quarterly health statistics including insurance coverage, access to care, and health outcomes by race"
  }
];

const DataSourcesUpdateSchedule = () => {
  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Data Update History</CardTitle>
          <CardDescription>
            Historical record of our quarterly data updates
          </CardDescription>
        </CardHeader>
        <CardContent className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={updateHistory}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="quarter" />
              <YAxis />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'white',
                  border: '1px solid #e5e5e5',
                  borderRadius: '4px'
                }}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="updates" 
                name="Total Updates"
                stroke="#16a34a" 
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line 
                type="monotone" 
                dataKey="newSources" 
                name="New Sources Added"
                stroke="#3b82f6" 
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line 
                type="monotone" 
                dataKey="majorChanges" 
                name="Major Revisions"
                stroke="#8b5cf6" 
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming Scheduled Updates</CardTitle>
          <CardDescription>
            Next planned data refreshes by category
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Category</TableHead>
                  <TableHead>Next Update</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Details</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {scheduledUpdates.map((update) => (
                  <TableRow key={update.category}>
                    <TableCell className="font-medium">{update.category}</TableCell>
                    <TableCell>{update.nextUpdate}</TableCell>
                    <TableCell>{update.source}</TableCell>
                    <TableCell className="max-w-md">{update.details}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Update Process and Quality Control</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-2">Data Collection Process</h3>
              <ol className="list-decimal pl-5 space-y-2">
                <li>Scheduled API calls to official government data sources</li>
                <li>Manual verification and cross-referencing of data points</li>
                <li>Statistical validation and anomaly detection</li>
                <li>Peer review by data science specialists</li>
                <li>Final approval and publication</li>
              </ol>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-2">Quality Assurance Measures</h3>
              <ul className="list-disc pl-5 space-y-2">
                <li>Automated data integrity checks before publication</li>
                <li>Multi-source verification for key statistics</li>
                <li>Detailed metadata tracking and version control</li>
                <li>Community feedback mechanism for reporting inaccuracies</li>
                <li>Quarterly independent audits of data quality</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DataSourcesUpdateSchedule;
