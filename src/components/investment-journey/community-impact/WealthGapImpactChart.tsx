
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { AssessmentFormData } from "../types";

interface WealthGapImpactChartProps {
  assessmentData: AssessmentFormData;
}

const WealthGapImpactChart = ({ assessmentData }: WealthGapImpactChartProps) => {
  const generateWealthGapProjection = () => {
    const currentYear = new Date().getFullYear();
    const investmentAmount = assessmentData.investmentAmount[0] || 1000;
    
    // Current wealth gap (White families have ~10x the wealth of Black families)
    const currentBlackWealth = 17600;
    const currentWhiteWealth = 171000;
    
    const data = [];
    
    for (let year = 0; year <= 15; year++) {
      const projectedYear = currentYear + year;
      
      // Without intervention - gap continues to widen
      const blackWealthWithoutIntervention = currentBlackWealth * Math.pow(1.03, year);
      const whiteWealthWithoutIntervention = currentWhiteWealth * Math.pow(1.07, year);
      
      // With community investment - accelerated Black wealth building
      const communityImpactMultiplier = 1 + (investmentAmount / 100000); // Investment impact
      const blackWealthWithInvestment = currentBlackWealth * Math.pow(1.08 * communityImpactMultiplier, year);
      const whiteWealthWithInvestment = currentWhiteWealth * Math.pow(1.07, year);
      
      data.push({
        year: projectedYear,
        blackWealthWithoutIntervention: Math.round(blackWealthWithoutIntervention),
        whiteWealthWithoutIntervention: Math.round(whiteWealthWithoutIntervention),
        blackWealthWithInvestment: Math.round(blackWealthWithInvestment),
        whiteWealthWithInvestment: Math.round(whiteWealthWithInvestment),
        gapWithoutIntervention: Math.round(whiteWealthWithoutIntervention - blackWealthWithoutIntervention),
        gapWithInvestment: Math.round(whiteWealthWithInvestment - blackWealthWithInvestment)
      });
    }
    
    return data;
  };

  const projectionData = generateWealthGapProjection();
  
  // Calculate impact metrics
  const finalYearData = projectionData[projectionData.length - 1];
  const wealthGapReduction = finalYearData.gapWithoutIntervention - finalYearData.gapWithInvestment;
  const percentageReduction = ((wealthGapReduction / finalYearData.gapWithoutIntervention) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Wealth Gap Impact Projection</CardTitle>
          <CardDescription>
            How your ${assessmentData.investmentAmount[0]?.toLocaleString() || "1,000"} investment 
            contributes to closing the Black-White wealth gap by 2040
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80 mb-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={projectionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis tickFormatter={(value) => `$${(value / 1000).toFixed(0)}K`} />
                <Tooltip 
                  formatter={(value) => [`$${Number(value).toLocaleString()}`, '']}
                  labelFormatter={(label) => `Year: ${label}`}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="blackWealthWithoutIntervention"
                  stackId="1"
                  stroke="#dc2626"
                  fill="#dc2626"
                  fillOpacity={0.3}
                  name="Black Wealth (No Investment)"
                />
                <Area
                  type="monotone"
                  dataKey="blackWealthWithInvestment"
                  stackId="2"
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.6}
                  name="Black Wealth (With Investment)"
                />
                <Line
                  type="monotone"
                  dataKey="whiteWealthWithInvestment"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  name="White Wealth"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-green-50 rounded-lg text-center">
              <div className="text-2xl font-bold text-green-600">
                ${wealthGapReduction.toLocaleString()}
              </div>
              <div className="text-sm text-green-700">Wealth Gap Reduction</div>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg text-center">
              <div className="text-2xl font-bold text-blue-600">
                {percentageReduction}%
              </div>
              <div className="text-sm text-blue-700">Gap Closure Impact</div>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg text-center">
              <div className="text-2xl font-bold text-purple-600">
                {Math.round((finalYearData.blackWealthWithInvestment / finalYearData.blackWealthWithoutIntervention - 1) * 100)}%
              </div>
              <div className="text-sm text-purple-700">Black Wealth Increase</div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-800">2040 Vision: Closing the Wealth Gap</CardTitle>
          <CardDescription>
            Your investment is part of a larger movement to achieve wealth equity by 2040
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">Key Strategies:</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Increased Black business ownership and investment</li>
                  <li>• Enhanced access to capital and financial services</li>
                  <li>• Educational opportunities and skill development</li>
                  <li>• Homeownership and real estate investment</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-blue-800 mb-2">Collective Impact:</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Community wealth circulation and retention</li>
                  <li>• Reduced dependence on external systems</li>
                  <li>• Intergenerational wealth building</li>
                  <li>• Economic empowerment and self-determination</li>
                </ul>
              </div>
            </div>
            
            <div className="mt-4 p-4 bg-white rounded-lg border border-blue-200">
              <p className="text-sm text-blue-800">
                <strong>Your Role:</strong> By investing ${assessmentData.investmentAmount[0]?.toLocaleString() || "1,000"} 
                in Black-owned businesses and community development, you're contributing to a collective effort 
                that could reduce the wealth gap by {percentageReduction}% and accelerate Black wealth building 
                by {Math.round((finalYearData.blackWealthWithInvestment / finalYearData.blackWealthWithoutIntervention - 1) * 100)}% 
                over the next 15 years.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WealthGapImpactChart;
