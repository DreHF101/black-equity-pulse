
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const impactData = [
  {
    name: '2020',
    Participants: 120,
    FinancialLiteracy: 35,
    InvestmentRate: 15,
  },
  {
    name: '2021',
    Participants: 250,
    FinancialLiteracy: 52,
    InvestmentRate: 28,
  },
  {
    name: '2022',
    Participants: 380,
    FinancialLiteracy: 68,
    InvestmentRate: 42,
  },
  {
    name: '2023',
    Participants: 520,
    FinancialLiteracy: 75,
    InvestmentRate: 55,
  },
  {
    name: '2024 (Projected)',
    Participants: 750,
    FinancialLiteracy: 85,
    InvestmentRate: 65,
  },
];

const testimonials = [
  { id: 1, percentage: 92, text: "of participants report improved financial confidence" },
  { id: 2, percentage: 78, text: "increase in investing activity among program graduates" },
  { id: 3, percentage: 65, text: "of youth participants start saving accounts" },
  { id: 4, percentage: 40, text: "increase in community business funding initiatives" }
];

const SponsorshipImpact = () => {
  return (
    <div className="my-16">
      <h2 className="text-2xl font-bold mb-6 text-center">Your Impact</h2>
      
      {/* Impact Statistics Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {testimonials.map((item) => (
          <Card key={item.id} className="text-center">
            <CardHeader className="pb-2">
              <CardTitle className="text-4xl font-bold text-green-600">{item.percentage}%</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{item.text}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {/* Impact Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Program Growth & Impact (2020-2024)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={impactData}
                margin={{
                  top: 20,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="Participants" fill="#16a34a" name="Program Participants" />
                <Bar dataKey="FinancialLiteracy" fill="#3b82f6" name="Financial Literacy Score (%)"/>
                <Bar dataKey="InvestmentRate" fill="#8b5cf6" name="Investment Activity Rate (%)"/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SponsorshipImpact;
