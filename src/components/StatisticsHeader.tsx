
import { Button } from "@/components/ui/button";
import { 
  GraduationCap, 
  BriefcaseBusiness, 
  Building2, 
  Scale, 
  Wallet, 
  LineChart 
} from "lucide-react";

interface StatisticsHeaderProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const StatisticsHeader = ({ activeCategory, onCategoryChange }: StatisticsHeaderProps) => {
  const categories = [
    { id: "education", name: "Education", icon: GraduationCap },
    { id: "employment", name: "Employment", icon: BriefcaseBusiness },
    { id: "housing", name: "Housing", icon: Building2 },
    { id: "justice", name: "Criminal Justice", icon: Scale },
    { id: "income", name: "Income & Wealth", icon: Wallet },
    { id: "health", name: "Health", icon: LineChart },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Black Community Statistics</h1>
        <p className="text-lg text-gray-600 max-w-3xl">
          Comprehensive data analysis exploring key metrics and trends affecting the Black community
          across various sectors of society.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mt-6">
        {categories.map((category) => {
          const Icon = category.icon;
          const isActive = category.id === activeCategory;
          
          return (
            <Button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              variant={isActive ? "default" : "outline"}
              className={`flex items-center gap-2 ${
                isActive ? "bg-green-700 hover:bg-green-800" : ""
              }`}
            >
              <Icon size={16} />
              <span>{category.name}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
};

export default StatisticsHeader;
