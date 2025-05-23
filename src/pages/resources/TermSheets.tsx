
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowLeft, Download, FileText, AlertCircle, CheckCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const TermSheets = () => {
  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <div className="mb-8">
        <Button variant="outline" asChild className="mb-4">
          <Link to="/equity-crowdfunding">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Equity Crowdfunding
          </Link>
        </Button>
        
        <h1 className="text-4xl font-bold mb-4">Understanding Term Sheets</h1>
        <p className="text-xl text-gray-600 max-w-4xl">
          A comprehensive guide to reading, understanding, and negotiating term sheets for equity investments in Black-owned startups and businesses.
        </p>
      </div>

      <Tabs defaultValue="basics" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="basics">Basics</TabsTrigger>
          <TabsTrigger value="key-terms">Key Terms</TabsTrigger>
          <TabsTrigger value="examples">Examples</TabsTrigger>
          <TabsTrigger value="checklist">Checklist</TabsTrigger>
        </TabsList>

        <TabsContent value="basics" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-6 w-6" />
                What is a Term Sheet?
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p>
                A term sheet is a non-binding agreement that outlines the basic terms and conditions 
                of an investment. It serves as a template for drafting legal documents and helps ensure 
                all parties are aligned before proceeding with detailed legal documentation.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className="bg-green-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2 text-green-800">Purpose</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Outline investment structure</li>
                    <li>• Define rights and obligations</li>
                    <li>• Set valuation and ownership</li>
                    <li>• Establish governance terms</li>
                  </ul>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2 text-blue-800">Key Characteristics</h4>
                  <ul className="text-sm space-y-1">
                    <li>• Non-binding (usually)</li>
                    <li>• Summarizes deal terms</li>
                    <li>• Precedes legal documents</li>
                    <li>• Negotiation starting point</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Why Term Sheets Matter for Black Entrepreneurs</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-6 rounded-lg">
                <p className="mb-4">
                  Understanding term sheets is crucial for Black entrepreneurs and investors because:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-semibold mb-2">For Entrepreneurs:</h5>
                    <ul className="text-sm space-y-1">
                      <li>• Protect equity and control</li>
                      <li>• Avoid unfavorable terms</li>
                      <li>• Maintain decision-making power</li>
                      <li>• Preserve future funding options</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-semibold mb-2">For Investors:</h5>
                    <ul className="text-sm space-y-1">
                      <li>• Understand investment rights</li>
                      <li>• Assess risk and return</li>
                      <li>• Evaluate exit opportunities</li>
                      <li>• Ensure governance participation</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="key-terms" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Valuation Terms</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h5 className="font-semibold">Pre-Money Valuation</h5>
                  <p className="text-sm text-gray-600">Company value before investment</p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h5 className="font-semibold">Post-Money Valuation</h5>
                  <p className="text-sm text-gray-600">Company value after investment</p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <h5 className="font-semibold">Ownership Percentage</h5>
                  <p className="text-sm text-gray-600">Investor's equity stake</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Investment Terms</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-l-4 border-orange-500 pl-4">
                  <h5 className="font-semibold">Investment Amount</h5>
                  <p className="text-sm text-gray-600">Total funding provided</p>
                </div>
                <div className="border-l-4 border-red-500 pl-4">
                  <h5 className="font-semibold">Security Type</h5>
                  <p className="text-sm text-gray-600">Preferred stock, common stock, convertible note</p>
                </div>
                <div className="border-l-4 border-yellow-500 pl-4">
                  <h5 className="font-semibold">Liquidation Preference</h5>
                  <p className="text-sm text-gray-600">Payment priority in exit scenarios</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Control & Governance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-l-4 border-indigo-500 pl-4">
                  <h5 className="font-semibold">Board Composition</h5>
                  <p className="text-sm text-gray-600">Board seats and voting rights</p>
                </div>
                <div className="border-l-4 border-pink-500 pl-4">
                  <h5 className="font-semibold">Voting Rights</h5>
                  <p className="text-sm text-gray-600">Decisions requiring investor approval</p>
                </div>
                <div className="border-l-4 border-teal-500 pl-4">
                  <h5 className="font-semibold">Information Rights</h5>
                  <p className="text-sm text-gray-600">Access to company information</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Protective Provisions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="border-l-4 border-gray-500 pl-4">
                  <h5 className="font-semibold">Anti-Dilution</h5>
                  <p className="text-sm text-gray-600">Protection against value dilution</p>
                </div>
                <div className="border-l-4 border-emerald-500 pl-4">
                  <h5 className="font-semibold">Tag-Along Rights</h5>
                  <p className="text-sm text-gray-600">Right to sell alongside founders</p>
                </div>
                <div className="border-l-4 border-amber-500 pl-4">
                  <h5 className="font-semibold">Drag-Along Rights</h5>
                  <p className="text-sm text-gray-600">Force minority sale participation</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="examples" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Sample Term Sheet Structure</CardTitle>
              <CardDescription>Typical term sheet for a Black-owned tech startup</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-50 p-6 rounded-lg font-mono text-sm">
                <div className="space-y-4">
                  <div>
                    <h5 className="font-bold">COMPANY:</h5>
                    <p>TechForward Solutions Inc.</p>
                  </div>
                  <div>
                    <h5 className="font-bold">INVESTMENT AMOUNT:</h5>
                    <p>$500,000</p>
                  </div>
                  <div>
                    <h5 className="font-bold">PRE-MONEY VALUATION:</h5>
                    <p>$2,000,000</p>
                  </div>
                  <div>
                    <h5 className="font-bold">POST-MONEY VALUATION:</h5>
                    <p>$2,500,000</p>
                  </div>
                  <div>
                    <h5 className="font-bold">INVESTOR OWNERSHIP:</h5>
                    <p>20% (500,000 / 2,500,000)</p>
                  </div>
                  <div>
                    <h5 className="font-bold">SECURITY:</h5>
                    <p>Series A Preferred Stock</p>
                  </div>
                  <div>
                    <h5 className="font-bold">LIQUIDATION PREFERENCE:</h5>
                    <p>1x Non-Participating Preferred</p>
                  </div>
                  <div>
                    <h5 className="font-bold">BOARD COMPOSITION:</h5>
                    <p>5 members: 2 Founder, 2 Investor, 1 Independent</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Red Flags to Watch For</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-red-50 p-4 rounded-lg">
                  <h5 className="font-semibold text-red-800 mb-2 flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    Concerning Terms
                  </h5>
                  <ul className="text-sm space-y-1">
                    <li>• Excessive liquidation preferences (&gt;2x)</li>
                    <li>• Full ratchet anti-dilution</li>
                    <li>• Investor majority board control</li>
                    <li>• Broad protective provisions</li>
                    <li>• High participation rights</li>
                  </ul>
                </div>
                
                <div className="bg-green-50 p-4 rounded-lg">
                  <h5 className="font-semibold text-green-800 mb-2 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4" />
                    Favorable Terms
                  </h5>
                  <ul className="text-sm space-y-1">
                    <li>• 1x non-participating preferred</li>
                    <li>• Weighted average anti-dilution</li>
                    <li>• Founder-friendly board control</li>
                    <li>• Standard information rights</li>
                    <li>• Reasonable vesting schedules</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="checklist" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Term Sheet Review Checklist</CardTitle>
              <CardDescription>Use this checklist to evaluate any term sheet</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h5 className="font-semibold mb-3">📊 Valuation & Economics</h5>
                  <div className="space-y-2 pl-4">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Is the valuation fair and defensible?</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Do you understand the liquidation preference?</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Are participation rights reasonable?</span>
                    </label>
                  </div>
                </div>

                <div>
                  <h5 className="font-semibold mb-3">🏛️ Control & Governance</h5>
                  <div className="space-y-2 pl-4">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Do founders retain operational control?</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Is board composition balanced?</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Are protective provisions standard?</span>
                    </label>
                  </div>
                </div>

                <div>
                  <h5 className="font-semibold mb-3">🛡️ Protective Provisions</h5>
                  <div className="space-y-2 pl-4">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Is anti-dilution protection reasonable?</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Do you understand drag/tag-along rights?</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Are information rights appropriate?</span>
                    </label>
                  </div>
                </div>

                <div>
                  <h5 className="font-semibold mb-3">📋 Other Terms</h5>
                  <div className="space-y-2 pl-4">
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Is the vesting schedule fair?</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Are employment terms reasonable?</span>
                    </label>
                    <label className="flex items-center space-x-2">
                      <input type="checkbox" className="rounded" />
                      <span className="text-sm">Do you understand all legal fees and expenses?</span>
                    </label>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-50 to-emerald-50">
            <CardHeader>
              <CardTitle className="text-green-800">Need Help?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-green-700 mb-4">
                Reviewing term sheets can be complex. Consider getting help from:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h5 className="font-semibold mb-2">Professional Support</h5>
                  <ul className="text-sm space-y-1">
                    <li>• Securities attorney</li>
                    <li>• Investment advisor</li>
                    <li>• Experienced entrepreneur mentor</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-semibold mb-2">Community Resources</h5>
                  <ul className="text-sm space-y-1">
                    <li>• Black entrepreneur networks</li>
                    <li>• SCORE mentors</li>
                    <li>• Legal aid organizations</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="mt-8 flex justify-center">
        <Button asChild>
          <Link to="/equity-crowdfunding">
            <Download className="h-4 w-4 mr-2" />
            Download Term Sheet Template
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default TermSheets;
