
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BarChart2, Briefcase, Calculator, ChevronDown, DollarSign, Filter, PieChart, Search, TrendingUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import StatisticChart from "@/components/charts/StatisticChart";
import { getMockDataForCategory } from "@/utils/statistics";
import FundCard from "@/components/investments/FundCard";

// Get wealth data for the chart
const wealthData = getMockDataForCategory("wealth");

// Find a relevant chart for the page
const wealthGapChart = wealthData.charts?.find(chart => 
  chart.title?.toLowerCase().includes("wealth gap") || 
  chart.title?.toLowerCase().includes("net worth")
);

const funds = [
  {
    id: "community",
    name: "Community Fund",
    description: "A diversified portfolio of Black-owned businesses and community development projects",
    icon: <Briefcase className="h-10 w-10 text-blue-600" />,
    color: "blue",
    minInvestment: "$50",
    returnRange: "6-8%",
    holdings: 45,
    investors: 1200,
    type: "Diversified",
    risk: "Moderate",
    featured: true,
    sectors: ["Small Business", "Real Estate", "Community Initiatives"],
    yieldType: "Quarterly dividends",
    ytdPerformance: "4.8%"
  },
  {
    id: "business",
    name: "Small Business Growth Fund",
    description: "Focused on scaling established Black-owned businesses with proven revenue models",
    icon: <TrendingUp className="h-10 w-10 text-green-600" />,
    color: "green",
    minInvestment: "$100",
    returnRange: "7-10%",
    holdings: 28,
    investors: 870,
    type: "Growth",
    risk: "Moderate-High",
    featured: true,
    sectors: ["Tech", "Healthcare", "Food & Beverage", "Professional Services"],
    yieldType: "Variable quarterly returns",
    ytdPerformance: "5.3%"
  },
  {
    id: "housing",
    name: "Urban Housing Fund",
    description: "Investing in affordable housing and community development in historically Black neighborhoods",
    icon: <DollarSign className="h-10 w-10 text-amber-600" />,
    color: "amber",
    minInvestment: "$75",
    returnRange: "5-7%",
    holdings: 12,
    investors: 623,
    type: "Real Estate",
    risk: "Low-Moderate",
    featured: true,
    sectors: ["Housing", "Commercial Real Estate", "Community Development"],
    yieldType: "Fixed quarterly returns",
    ytdPerformance: "4.2%"
  },
  {
    id: "innovation",
    name: "Innovation & Tech Fund",
    description: "Supporting Black tech startups and innovation-focused entrepreneurs",
    icon: <BarChart2 className="h-10 w-10 text-purple-600" />,
    color: "purple",
    minInvestment: "$150",
    returnRange: "8-12%",
    holdings: 15,
    investors: 430,
    type: "Venture",
    risk: "High",
    featured: false,
    sectors: ["Technology", "Software", "Digital Media", "FinTech"],
    yieldType: "Growth-based returns",
    ytdPerformance: "6.8%"
  },
  {
    id: "education",
    name: "Education Improvement Fund",
    description: "Investing in educational technology, resources, and infrastructure in underserved communities",
    icon: <Calculator className="h-10 w-10 text-cyan-600" />,
    color: "cyan",
    minInvestment: "$50",
    returnRange: "4-6%",
    holdings: 9,
    investors: 385,
    type: "Social Impact",
    risk: "Low",
    featured: false,
    sectors: ["EdTech", "Schools", "Learning Resources", "Tutoring Services"],
    yieldType: "Fixed annual returns",
    ytdPerformance: "3.9%"
  }
];

const ExploreFunds = () => {
  const [filterRisk, setFilterRisk] = useState<string | null>(null);
  const [filterMinInvestment, setFilterMinInvestment] = useState<number | null>(null);
  
  // Filter funds based on selected filters
  const filteredFunds = funds.filter(fund => {
    if (filterRisk && fund.risk !== filterRisk) return false;
    if (filterMinInvestment) {
      const minAmount = parseInt(fund.minInvestment.replace(/\D/g, ''));
      if (minAmount > filterMinInvestment) return false;
    }
    return true;
  });

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-5xl mx-auto mb-8">
        <h1 className="text-4xl font-bold mb-4">Explore Investment Funds</h1>
        <p className="text-lg text-gray-600">
          Discover a variety of investment funds designed to build wealth within the Black community while providing competitive returns.
          Each fund is carefully managed by experienced Black financial professionals with community prosperity in mind.
        </p>
      </div>

      {wealthGapChart && (
        <div className="max-w-5xl mx-auto mb-12">
          <StatisticChart chartData={wealthGapChart} />
        </div>
      )}

      <div className="max-w-5xl mx-auto mb-10">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="mr-2 h-5 w-5 text-gray-500" />
              Fund Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label htmlFor="risk" className="block text-sm font-medium text-gray-700 mb-1">Risk Level</label>
                <select
                  id="risk"
                  className="w-full border-gray-300 rounded-md shadow-sm p-2"
                  value={filterRisk || ""}
                  onChange={(e) => setFilterRisk(e.target.value || null)}
                >
                  <option value="">All Risk Levels</option>
                  <option value="Low">Low</option>
                  <option value="Low-Moderate">Low-Moderate</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Moderate-High">Moderate-High</option>
                  <option value="High">High</option>
                </select>
              </div>
              <div>
                <label htmlFor="minInvestment" className="block text-sm font-medium text-gray-700 mb-1">Max Initial Investment</label>
                <select
                  id="minInvestment"
                  className="w-full border-gray-300 rounded-md shadow-sm p-2"
                  value={filterMinInvestment?.toString() || ""}
                  onChange={(e) => setFilterMinInvestment(e.target.value ? parseInt(e.target.value) : null)}
                >
                  <option value="">Any Amount</option>
                  <option value="50">$50 or less</option>
                  <option value="100">$100 or less</option>
                  <option value="200">$200 or less</option>
                </select>
              </div>
              <div className="flex items-end">
                <Button 
                  variant="outline" 
                  className="border-gray-300 text-gray-700"
                  onClick={() => {
                    setFilterRisk(null);
                    setFilterMinInvestment(null);
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Featured Funds */}
      <div className="max-w-5xl mx-auto mb-8">
        <h2 className="text-2xl font-bold mb-6">Featured Funds</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {funds
            .filter(fund => fund.featured)
            .map(fund => (
              <FundCard key={fund.id} fund={fund} />
            ))}
        </div>
      </div>

      {/* All Funds */}
      <div className="max-w-5xl mx-auto mb-16">
        <h2 className="text-2xl font-bold mb-6">All Investment Funds</h2>
        <div className="flex flex-col gap-6">
          {filteredFunds.map(fund => (
            <Card key={fund.id} className="overflow-hidden">
              <div className="md:flex">
                <div className={`bg-${fund.color}-50 p-6 flex items-center justify-center md:w-1/4`}>
                  <div className="text-center">
                    {fund.icon}
                    <h3 className="font-bold mt-2">{fund.name}</h3>
                  </div>
                </div>
                <div className="p-6 md:w-3/4">
                  <div className="flex flex-wrap gap-2 mb-2">
                    <Badge variant="outline">{fund.type}</Badge>
                    <Badge 
                      className={`
                        ${fund.risk === 'Low' ? 'bg-green-100 text-green-800' : 
                          fund.risk === 'Low-Moderate' ? 'bg-blue-100 text-blue-800' : 
                          fund.risk === 'Moderate' ? 'bg-yellow-100 text-yellow-800' : 
                          fund.risk === 'Moderate-High' ? 'bg-orange-100 text-orange-800' : 
                          'bg-red-100 text-red-800'}
                      `}
                    >
                      {fund.risk} Risk
                    </Badge>
                    <Badge variant="outline" className="border-green-500 text-green-600">
                      YTD: {fund.ytdPerformance}
                    </Badge>
                  </div>
                  
                  <p className="text-gray-700 mb-4">{fund.description}</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-500">Min Investment</p>
                      <p className="font-medium">{fund.minInvestment}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Target Returns</p>
                      <p className="font-medium">{fund.returnRange}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Holdings</p>
                      <p className="font-medium">{fund.holdings}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Investors</p>
                      <p className="font-medium">{fund.investors.toLocaleString()}</p>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {fund.sectors.map((sector, idx) => (
                      <Badge key={idx} variant="secondary" className="bg-gray-100">{sector}</Badge>
                    ))}
                  </div>
                  
                  <div className="flex justify-end space-x-3">
                    <Button variant="outline" asChild>
                      <Link to={`/fund/${fund.id}`}>Learn More</Link>
                    </Button>
                    <Button 
                      className={`bg-${fund.color}-600 hover:bg-${fund.color}-700 text-white`} 
                      asChild
                    >
                      <Link to={`/invest-now?fund=${fund.id}`}>
                        Invest Now
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      <div className="max-w-5xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>Investment Comparison</CardTitle>
            <CardDescription>Compare our different investment funds to find the right fit for your financial goals</CardDescription>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">Fund Name</th>
                  <th className="text-left p-2">Type</th>
                  <th className="text-left p-2">Min. Investment</th>
                  <th className="text-left p-2">Target Returns</th>
                  <th className="text-left p-2">Risk Level</th>
                  <th className="text-left p-2">Payout Structure</th>
                  <th className="text-left p-2">YTD Performance</th>
                </tr>
              </thead>
              <tbody>
                {funds.map(fund => (
                  <tr key={fund.id} className="border-b hover:bg-gray-50">
                    <td className="p-2 font-medium">{fund.name}</td>
                    <td className="p-2">{fund.type}</td>
                    <td className="p-2">{fund.minInvestment}</td>
                    <td className="p-2">{fund.returnRange}</td>
                    <td className="p-2">{fund.risk}</td>
                    <td className="p-2">{fund.yieldType}</td>
                    <td className="p-2">{fund.ytdPerformance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
          <CardFooter className="flex justify-center">
            <Button className="bg-green-700 hover:bg-green-800" asChild>
              <Link to="/invest-now">
                Start Investing Today
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default ExploreFunds;
