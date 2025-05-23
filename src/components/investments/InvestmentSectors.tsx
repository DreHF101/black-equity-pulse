
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

interface Sector {
  name: string;
  description: string;
}

interface InvestmentSectorsProps {
  sectors: Sector[];
}

const InvestmentSectors = ({ sectors }: InvestmentSectorsProps) => {
  if (!sectors || sectors.length === 0) return null;
  
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Investment Areas</CardTitle>
        <CardDescription>Sectors this opportunity focuses on</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sectors.map((sector, index) => (
            <div key={index} className="border-b pb-4 last:border-b-0 last:pb-0">
              <h3 className="font-medium text-lg mb-1">{sector.name}</h3>
              <p className="text-gray-600">{sector.description}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default InvestmentSectors;
