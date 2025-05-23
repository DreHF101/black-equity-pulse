
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const InvestmentGuide = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Investment Guide</CardTitle>
          <CardDescription>Learn more about how investing in the Black community works</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg border p-4">
            <h3 className="font-semibold mb-2">How does it work?</h3>
            <ol className="list-decimal list-inside space-y-2 text-gray-700 pl-4">
              <li>Browse investment opportunities and choose projects that align with your values</li>
              <li>Complete the investment application and select your investment amount</li>
              <li>Review your investment details and confirm your contribution</li>
              <li>Receive quarterly updates on your investment performance</li>
              <li>Track your impact and watch your investment grow</li>
            </ol>
          </div>
          
          <div className="rounded-lg border p-4">
            <h3 className="font-semibold mb-2">Investment FAQ</h3>
            <div className="space-y-3">
              <div>
                <p className="font-medium">What is the minimum investment amount?</p>
                <p className="text-gray-600">Minimum investments start at $25 for crowdfunding opportunities and $100 for direct investments.</p>
              </div>
              <Separator />
              <div>
                <p className="font-medium">How are projects vetted?</p>
                <p className="text-gray-600">All projects undergo a rigorous vetting process including business plan analysis, financial review, and impact assessment.</p>
              </div>
              <Separator />
              <div>
                <p className="font-medium">What returns can I expect?</p>
                <p className="text-gray-600">Returns vary by project type, ranging from 3-12% annually depending on risk profile and industry.</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InvestmentGuide;
