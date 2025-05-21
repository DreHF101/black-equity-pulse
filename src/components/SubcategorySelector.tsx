
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { cn } from "@/lib/utils";

interface SubcategorySelectorProps {
  activeCategory: string;
  activeSubcategory: string;
  subcategories: Record<string, string>;
  onSubcategoryChange: (subcategory: string) => void;
}

const SubcategorySelector = ({
  activeCategory,
  activeSubcategory,
  subcategories,
  onSubcategoryChange,
}: SubcategorySelectorProps) => {
  return (
    <Card className="p-4">
      <h3 className="text-lg font-semibold mb-4">Topics</h3>
      <div className="space-y-2">
        {Object.entries(subcategories).map(([id, name]) => {
          const isActive = id === activeSubcategory;
          
          return (
            <Button
              key={id}
              variant={isActive ? "default" : "ghost"}
              className={cn(
                "w-full justify-start", 
                isActive && "bg-green-700 hover:bg-green-800"
              )}
              onClick={() => onSubcategoryChange(id)}
            >
              {name}
            </Button>
          );
        })}
      </div>
    </Card>
  );
};

export default SubcategorySelector;
