
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BarChart2, Briefcase, Calculator, ChevronDown, DollarSign, PieChart } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import StatisticChart from "@/components/charts/StatisticChart";
import { getMockDataForCategory } from "@/utils/statistics";

// Get income and wealth data for the charts
const wealthData = getMockDataForCategory("wealth");
const incomeData = getMockDataForCategory("income");

const CommunityFund = () => {
  const [activeTab, setActiveTab] = useState<string>("overview");
  
  // Selected charts from the wealth and income data
  const wealthGapChart = wealthData.charts?.find(chart => 
    chart.title?.toLowerCase().includes("wealth gap") || 
    chart.title?.toLowerCase().includes("net worth")
  );
  
  const incomeChart = incomeData.charts?.find(chart => 
    chart.title?.toLowerCase().includes("median") && 
    chart.title?.toLowerCase().includes("income")
  );

  return (
    <div className="container mx-auto py-8 px-4">
      <div className="max-w-4xl mx-auto mb-8">
        <h1 className="text-4xl font-bold mb-4">Community Fund</h1>
        <p className="text-lg text-gray-600">
          Invest in a diversified portfolio of Black-owned businesses and community development 
          projects designed to build generational wealth and close the wealth gap.
        </p>
      </div>

      <div className="max-w-4xl mx-auto mb-12 p-6 bg-blue-50 rounded-lg border border-blue-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-blue-800">About The Community Fund</h2>
          <div className="bg-white rounded-full p-3 shadow-md">
            <Briefcase className="h-8 w-8 text-blue-700" />
          </div>
        </div>
        <p className="mb-6 text-gray-700">
          The Community Fund pools investments from multiple community members to create a larger impact. 
          Managed by financial experts from within the Black community, the fund invests in a diverse range of 
          Black-owned businesses, community development projects, and wealth-building initiatives.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-bold mb-1">$8.5M</h3>
            <p className="text-sm text-gray-600">Total assets under management</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-bold mb-1">6.7%</h3>
            <p className="text-sm text-gray-600">Average annual return</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-bold mb-1">1,200+</h3>
            <p className="text-sm text-gray-600">Active community investors</p>
          </div>
        </div>
      </div>

      {/* Fund Tabs */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="flex border-b">
          <button
            className={`px-4 py-2 font-medium ${
              activeTab === "overview" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500"
            }`}
            onClick={() => setActiveTab("overview")}
          >
            Overview
          </button>
          <button
            className={`px-4 py-2 font-medium ${
              activeTab === "performance" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500"
            }`}
            onClick={() => setActiveTab("performance")}
          >
            Performance
          </button>
          <button
            className={`px-4 py-2 font-medium ${
              activeTab === "holdings" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500"
            }`}
            onClick={() => setActiveTab("holdings")}
          >
            Holdings
          </button>
          <button
            className={`px-4 py-2 font-medium ${
              activeTab === "impact" ? "border-b-2 border-blue-600 text-blue-600" : "text-gray-500"
            }`}
            onClick={() => setActiveTab("impact")}
          >
            Impact
          </button>
        </div>
      </div>

      {/* Tab content */}
      <div className="max-w-4xl mx-auto">
        {activeTab === "overview" && (
          <div>
            <div className="mb-10 grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <DollarSign className="mr-2 h-5 w-5 text-blue-600" />
                    Investment Details
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="bg-blue-100 rounded-full p-1 mt-1">
                        <svg className="h-3 w-3 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-medium">Minimum investment:</span> $50
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-blue-100 rounded-full p-1 mt-1">
                        <svg className="h-3 w-3 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-medium">Investment terms:</span> Quarterly dividend payments, full withdrawals after 1 year
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-blue-100 rounded-full p-1 mt-1">
                        <svg className="h-3 w-3 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-medium">Asset allocation:</span> 60% small businesses, 25% real estate development, 15% community initiatives
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="bg-blue-100 rounded-full p-1 mt-1">
                        <svg className="h-3 w-3 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <span className="font-medium">Management team:</span> Black financial professionals with 40+ years combined experience
                      </div>
                    </li>
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white" asChild>
                    <Link to="/invest-now?fund=community">
                      Invest Now
                    </Link>
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <BarChart2 className="mr-2 h-5 w-5 text-blue-600" />
                    Performance Highlights
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex justify-between py-2 border-b">
                      <span className="text-gray-600">YTD Return:</span>
                      <span className="font-medium">4.8%</span>
                    </li>
                    <li className="flex justify-between py-2 border-b">
                      <span className="text-gray-600">1-Year Return:</span>
                      <span className="font-medium">6.7%</span>
                    </li>
                    <li className="flex justify-between py-2 border-b">
                      <span className="text-gray-600">3-Year Return:</span>
                      <span className="font-medium">7.2%</span>
                    </li>
                    <li className="flex justify-between py-2 border-b">
                      <span className="text-gray-600">5-Year Return:</span>
                      <span className="font-medium">8.1%</span>
                    </li>
                    <li className="flex justify-between py-2">
                      <span className="text-gray-600">Total Jobs Created:</span>
                      <span className="font-medium">340+</span>
                    </li>
                  </ul>

                  <div className="mt-6">
                    <Button variant="outline" className="w-full border-blue-600 text-blue-600 hover:bg-blue-50" asChild>
                      <Link to="#performance">
                        View Detailed Performance
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6">Why Invest in the Community Fund?</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader className="bg-blue-50">
                    <CardTitle className="text-lg">Financial Returns</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <p>Competitive returns while supporting the economic growth of the Black community through strategic investments in promising businesses.</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="bg-blue-50">
                    <CardTitle className="text-lg">Community Impact</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <p>Direct contribution to closing the wealth gap through job creation, business development, and community revitalization.</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="bg-blue-50">
                    <CardTitle className="text-lg">Professional Management</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <p>Experienced Black financial professionals making data-driven investment decisions with community prosperity in mind.</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            {wealthGapChart && (
              <div className="mb-10">
                <h2 className="text-2xl font-bold mb-6">The Wealth Gap We're Addressing</h2>
                <StatisticChart chartData={wealthGapChart} />
              </div>
            )}

            <Card className="mb-10">
              <CardHeader>
                <CardTitle>How It Works</CardTitle>
                <CardDescription>Simple process to start building wealth with the community</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 border rounded-lg">
                    <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                      <span className="text-blue-700 font-bold text-lg">1</span>
                    </div>
                    <h3 className="font-medium mb-2">Invest</h3>
                    <p className="text-sm text-gray-600">Start with as little as $50. Set up one-time or recurring investments.</p>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                      <span className="text-blue-700 font-bold text-lg">2</span>
                    </div>
                    <h3 className="font-medium mb-2">Grow</h3>
                    <p className="text-sm text-gray-600">Our team invests in vetted Black-owned businesses and community projects.</p>
                  </div>
                  <div className="text-center p-4 border rounded-lg">
                    <div className="bg-blue-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4">
                      <span className="text-blue-700 font-bold text-lg">3</span>
                    </div>
                    <h3 className="font-medium mb-2">Earn & Impact</h3>
                    <p className="text-sm text-gray-600">Receive quarterly dividends while helping close the wealth gap.</p>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-center">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
                  <Link to="/invest-now?fund=community">
                    Start Investing Now
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
        )}

        {activeTab === "performance" && (
          <div>
            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6">Fund Performance</h2>
              <div className="grid grid-cols-1 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Historical Returns</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px] flex items-center justify-center bg-gray-100 rounded-md">
                      {/* Placeholder for performance chart */}
                      <div className="text-center">
                        <PieChart className="h-12 w-12 text-blue-600 mx-auto mb-2" />
                        <p className="text-gray-500">Historical performance chart would display here</p>
                      </div>
                    </div>
                    <div className="mt-6">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Time Period</TableHead>
                            <TableHead>Return</TableHead>
                            <TableHead>Benchmark</TableHead>
                            <TableHead>+/- Benchmark</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          <TableRow>
                            <TableCell>Year-to-Date</TableCell>
                            <TableCell>4.8%</TableCell>
                            <TableCell>3.6%</TableCell>
                            <TableCell className="text-green-600">+1.2%</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>1 Year</TableCell>
                            <TableCell>6.7%</TableCell>
                            <TableCell>5.9%</TableCell>
                            <TableCell className="text-green-600">+0.8%</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>3 Years (Annualized)</TableCell>
                            <TableCell>7.2%</TableCell>
                            <TableCell>6.8%</TableCell>
                            <TableCell className="text-green-600">+0.4%</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>5 Years (Annualized)</TableCell>
                            <TableCell>8.1%</TableCell>
                            <TableCell>7.5%</TableCell>
                            <TableCell className="text-green-600">+0.6%</TableCell>
                          </TableRow>
                          <TableRow>
                            <TableCell>Since Inception</TableCell>
                            <TableCell>7.9%</TableCell>
                            <TableCell>7.1%</TableCell>
                            <TableCell className="text-green-600">+0.8%</TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6">Quarterly Dividend History</h2>
              <Card>
                <CardHeader>
                  <CardTitle>Dividend Payments</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Payment Date</TableHead>
                        <TableHead>Dividend (per $1000)</TableHead>
                        <TableHead>Annualized Yield</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>Mar 31, 2025</TableCell>
                        <TableCell>$17.50</TableCell>
                        <TableCell>7.0%</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Dec 31, 2024</TableCell>
                        <TableCell>$17.25</TableCell>
                        <TableCell>6.9%</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Sep 30, 2024</TableCell>
                        <TableCell>$16.75</TableCell>
                        <TableCell>6.7%</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Jun 30, 2024</TableCell>
                        <TableCell>$16.50</TableCell>
                        <TableCell>6.6%</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Mar 31, 2024</TableCell>
                        <TableCell>$16.25</TableCell>
                        <TableCell>6.5%</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === "holdings" && (
          <div>
            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6">Fund Holdings</h2>
              <div className="grid grid-cols-1 gap-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Asset Allocation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-[300px] flex items-center justify-center bg-gray-100 rounded-md">
                      {/* Placeholder for asset allocation chart */}
                      <div className="text-center">
                        <PieChart className="h-12 w-12 text-blue-600 mx-auto mb-2" />
                        <p className="text-gray-500">Asset allocation chart would display here</p>
                      </div>
                    </div>
                    <div className="mt-6">
                      <h3 className="font-medium mb-3">Allocation Breakdown</h3>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Black-Owned Small Businesses</span>
                            <span className="font-medium">60%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: "60%" }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Community Real Estate Development</span>
                            <span className="font-medium">25%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-green-600 h-2.5 rounded-full" style={{ width: "25%" }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Community Initiatives</span>
                            <span className="font-medium">15%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div className="bg-purple-600 h-2.5 rounded-full" style={{ width: "15%" }}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6">Top 10 Investments</h2>
              <Card>
                <CardHeader>
                  <CardTitle>Portfolio Companies</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Company/Project</TableHead>
                        <TableHead>Sector</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>% of Portfolio</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>GreenTech Solutions</TableCell>
                        <TableCell>Technology</TableCell>
                        <TableCell>Atlanta, GA</TableCell>
                        <TableCell>8.5%</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Urban Renaissance Developers</TableCell>
                        <TableCell>Real Estate</TableCell>
                        <TableCell>Chicago, IL</TableCell>
                        <TableCell>7.2%</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Natural Health Foods</TableCell>
                        <TableCell>Food & Beverage</TableCell>
                        <TableCell>Oakland, CA</TableCell>
                        <TableCell>6.8%</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>NextGen Financial</TableCell>
                        <TableCell>Financial Services</TableCell>
                        <TableCell>Washington, DC</TableCell>
                        <TableCell>5.9%</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Community Housing Project</TableCell>
                        <TableCell>Real Estate</TableCell>
                        <TableCell>Detroit, MI</TableCell>
                        <TableCell>5.5%</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Heritage Apparel</TableCell>
                        <TableCell>Retail</TableCell>
                        <TableCell>Houston, TX</TableCell>
                        <TableCell>4.8%</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>EduTech Innovations</TableCell>
                        <TableCell>Education Technology</TableCell>
                        <TableCell>Baltimore, MD</TableCell>
                        <TableCell>4.3%</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Urban Healthcare Network</TableCell>
                        <TableCell>Healthcare</TableCell>
                        <TableCell>New Orleans, LA</TableCell>
                        <TableCell>4.0%</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Creative Media Group</TableCell>
                        <TableCell>Media</TableCell>
                        <TableCell>Los Angeles, CA</TableCell>
                        <TableCell>3.7%</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Mobility Solutions Inc.</TableCell>
                        <TableCell>Transportation</TableCell>
                        <TableCell>Philadelphia, PA</TableCell>
                        <TableCell>3.2%</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === "impact" && (
          <div>
            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6">Community Impact Metrics</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader className="bg-blue-50">
                    <CardTitle className="text-center">340+</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center pt-4">
                    <h3 className="font-medium">Jobs Created</h3>
                    <p className="text-sm text-gray-600 mt-2">New employment opportunities in Black communities</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="bg-blue-50">
                    <CardTitle className="text-center">45</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center pt-4">
                    <h3 className="font-medium">Businesses Funded</h3>
                    <p className="text-sm text-gray-600 mt-2">Black-owned businesses receiving investment</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="bg-blue-50">
                    <CardTitle className="text-center">12</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center pt-4">
                    <h3 className="font-medium">Community Projects</h3>
                    <p className="text-sm text-gray-600 mt-2">Development initiatives in underserved areas</p>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6">Economic Impact</h2>
              {incomeChart && (
                <div className="mb-8">
                  <StatisticChart chartData={incomeChart} />
                </div>
              )}
              <Card>
                <CardHeader>
                  <CardTitle>How We're Making a Difference</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-medium mb-2">Wealth Building</h3>
                      <p className="text-gray-700">Our investments have helped increase average net worth in target communities by 7.2% over the last two years through business ownership and job creation.</p>
                    </div>
                    <Separator />
                    <div>
                      <h3 className="font-medium mb-2">Business Development</h3>
                      <p className="text-gray-700">We've provided capital to 45 Black-owned businesses, with a 92% success rate for businesses remaining operational after 2 years (compared to the national average of 66%).</p>
                    </div>
                    <Separator />
                    <div>
                      <h3 className="font-medium mb-2">Housing Security</h3>
                      <p className="text-gray-700">Our real estate investments have created 175 affordable housing units and helped 65 families achieve first-time homeownership through partner programs.</p>
                    </div>
                    <Separator />
                    <div>
                      <h3 className="font-medium mb-2">Financial Education</h3>
                      <p className="text-gray-700">Over 1,200 community members have participated in our financial literacy programs, with 68% reporting improved financial behaviors and outcomes.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mb-10">
              <h2 className="text-2xl font-bold mb-6">Testimonials</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gray-200 rounded-full mr-4"></div>
                      <div>
                        <h3 className="font-medium">Alisha Jackson</h3>
                        <p className="text-sm text-gray-500">Business Owner, GreenTech Solutions</p>
                      </div>
                    </div>
                    <p className="text-gray-700">"The Community Fund investment allowed us to expand our operations into three new cities, creating 28 new jobs and increasing our revenue by 42% in just 18 months."</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gray-200 rounded-full mr-4"></div>
                      <div>
                        <h3 className="font-medium">Marcus Wilson</h3>
                        <p className="text-sm text-gray-500">Community Investor</p>
                      </div>
                    </div>
                    <p className="text-gray-700">"I started investing $100 monthly in the Community Fund three years ago. Not only have I earned consistent returns, but I've watched the businesses I'm supporting transform our neighborhood."</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-center mt-12 mb-8">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white" asChild>
            <Link to="/invest-now?fund=community">
              Start Investing With $50 <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CommunityFund;
