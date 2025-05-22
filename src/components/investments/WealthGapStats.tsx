
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from "recharts";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const WealthGapStats = () => {
  const wealthGapData = [
    { year: 1990, white: 100000, black: 9000 },
    { year: 2000, white: 121000, black: 11000 },
    { year: 2010, white: 139000, black: 12000 },
    { year: 2020, white: 184000, black: 23000 },
    { year: 2023, white: 206000, black: 24700 },
  ];

  const homeownershipData = [
    { year: 1990, white: 69.4, black: 43.4 },
    { year: 2000, white: 71.7, black: 46.3 },
    { year: 2010, white: 71.0, black: 44.3 },
    { year: 2020, white: 72.1, black: 44.1 },
    { year: 2023, white: 73.1, black: 45.3 },
  ];

  const wealthMetricsData = [
    { metric: "Median Household Net Worth", white: "$188,200", black: "$24,100", ratio: "7.8x" },
    { metric: "Liquid Assets", white: "$8,100", black: "$1,500", ratio: "5.4x" },
    { metric: "Retirement Savings", white: "$65,000", black: "$9,300", ratio: "7.0x" },
    { metric: "Business Equity", white: "$28,500", black: "$3,900", ratio: "7.3x" },
    { metric: "Stock Ownership", white: "61%", black: "33.5%", ratio: "1.8x" },
    { metric: "Student Loan Debt", white: "$30,000", black: "$52,000", ratio: "1.7x" },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h2 className="text-2xl font-bold mb-6">Wealth Gap Statistics</h2>
        <p className="text-gray-600 mb-8">
          The racial wealth gap between Black and White Americans is a persistent economic inequality that has
          historical roots in policies and practices that systematically disadvantaged Black communities.
          These statistics illustrate the current state of this disparity across various economic metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Median Household Wealth by Race (1990-2023)</CardTitle>
            <CardDescription>
              Comparison of median household wealth between White and Black families in dollars
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={wealthGapData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, "Median Wealth"]} />
                <Legend />
                <Bar name="White Households" dataKey="white" fill="#2563eb" />
                <Bar name="Black Households" dataKey="black" fill="#16a34a" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-md">
          <CardHeader>
            <CardTitle>Homeownership Rates (1990-2023)</CardTitle>
            <CardDescription>
              Percentage of White and Black households that own their homes
            </CardDescription>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={homeownershipData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis domain={[0, 100]} />
                <Tooltip formatter={(value) => [`${value}%`, "Homeownership Rate"]} />
                <Legend />
                <Line name="White Households" type="monotone" dataKey="white" stroke="#2563eb" activeDot={{ r: 8 }} />
                <Line name="Black Households" type="monotone" dataKey="black" stroke="#16a34a" activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-md mt-8">
        <CardHeader>
          <CardTitle>Key Wealth Metrics by Race</CardTitle>
          <CardDescription>
            Comparison of various wealth indicators between White and Black households
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Metric</TableHead>
                <TableHead>White</TableHead>
                <TableHead>Black</TableHead>
                <TableHead>Difference</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {wealthMetricsData.map((item) => (
                <TableRow key={item.metric}>
                  <TableCell>{item.metric}</TableCell>
                  <TableCell>{item.white}</TableCell>
                  <TableCell>{item.black}</TableCell>
                  <TableCell>{item.ratio}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="bg-green-50 p-6 rounded-lg border border-green-200 mt-8">
        <h3 className="text-xl font-bold text-green-800 mb-3">Understanding the Wealth Gap</h3>
        <p className="text-gray-700 mb-4">
          The racial wealth gap is the product of centuries of policies and practices that have systematically disadvantaged Black Americans:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-gray-700">
          <li><strong>Historical factors</strong>: Slavery, Jim Crow laws, redlining, and discrimination in housing and lending.</li>
          <li><strong>Homeownership disparities</strong>: Homes in majority-Black neighborhoods are often undervalued, limiting equity growth.</li>
          <li><strong>Income inequality</strong>: Persistent wage gaps affect the ability to save and build wealth.</li>
          <li><strong>Education debt burden</strong>: Black college graduates carry significantly higher student loan debt.</li>
          <li><strong>Entrepreneurship barriers</strong>: Less access to capital and business networks for Black entrepreneurs.</li>
        </ul>
        <div className="mt-6 font-medium text-green-800">
          Our investment initiatives aim to address these systemic issues through targeted capital allocation, education, and wealth-building programs.
        </div>
      </div>

      <div className="text-sm text-gray-500 mt-8">
        <p>Sources: Federal Reserve Survey of Consumer Finances, U.S. Census Bureau, Brookings Institution</p>
        <p>Data as of December 2023</p>
      </div>
    </div>
  );
};

export default WealthGapStats;
