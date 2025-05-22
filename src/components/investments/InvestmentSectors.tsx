
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface InvestmentSectorsProps {
  sectors?: string[];
}

const InvestmentSectors = ({ sectors }: InvestmentSectorsProps) => {
  if (!sectors || sectors.length === 0) return null;
  
  // Define a set of colors for the sectors
  const sectorColors = [
    "bg-green-100 text-green-800",
    "bg-blue-100 text-blue-800",
    "bg-purple-100 text-purple-800",
    "bg-amber-100 text-amber-800",
    "bg-rose-100 text-rose-800",
    "bg-indigo-100 text-indigo-800",
    "bg-cyan-100 text-cyan-800",
  ];
  
  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Investment Sectors</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {sectors.map((sector, index) => (
            <span 
              key={index} 
              className={`${sectorColors[index % sectorColors.length]} text-sm font-medium px-3 py-1 rounded-full`}
            >
              {sector}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default InvestmentSectors;
