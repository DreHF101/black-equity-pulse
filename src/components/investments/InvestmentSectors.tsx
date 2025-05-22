
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface InvestmentSectorsProps {
  sectors?: string[];
}

const InvestmentSectors = ({ sectors }: InvestmentSectorsProps) => {
  if (!sectors || sectors.length === 0) return null;
  
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Investment Sectors</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {sectors.map((sector, index) => (
            <span key={index} className="bg-gray-100 text-gray-800 text-sm font-medium px-3 py-1 rounded">
              {sector}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default InvestmentSectors;
