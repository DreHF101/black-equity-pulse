
import { 
  GraduationCap, 
  BriefcaseBusiness, 
  Building2, 
  Scale, 
  Wallet, 
  LineChart 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";

interface CategorySelectorProps {
  activeCategory?: string;
}

const CategorySelector = ({ activeCategory }: CategorySelectorProps) => {
  const categories = [
    { id: "education", name: "Education", icon: GraduationCap },
    { id: "employment", name: "Employment", icon: BriefcaseBusiness },
    { id: "housing", name: "Housing", icon: Building2 },
    { id: "justice", name: "Criminal Justice", icon: Scale },
    { id: "income", name: "Income & Wealth", icon: Wallet },
    { id: "health", name: "Health", icon: LineChart },
  ];

  return (
    <Card className="p-4">
      <h3 className="text-lg font-semibold mb-4">Categories</h3>
      <div className="space-y-2">
        {categories.map((category) => {
          const Icon = category.icon;
          const isActive = category.id === activeCategory;
          
          return (
            <Button
              key={category.id}
              asChild
              variant={isActive ? "default" : "ghost"}
              className={`w-full justify-start ${
                isActive ? "bg-green-700 hover:bg-green-800" : ""
              }`}
            >
              <Link to={`/stats/${category.id}`}>
                <Icon className="mr-2 h-4 w-4" />
                {category.name}
              </Link>
            </Button>
          );
        })}
      </div>
    </Card>
  );
};

export default CategorySelector;
