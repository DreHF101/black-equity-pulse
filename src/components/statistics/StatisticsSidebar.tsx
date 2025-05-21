
import CategorySelector from "@/components/CategorySelector";
import SubcategorySelector from "@/components/SubcategorySelector";

interface StatisticsSidebarProps {
  activeCategory: string;
  activeSubcategory: string;
  subcategories: Record<string, string>;
  onSubcategoryChange: (subcategory: string) => void;
}

const StatisticsSidebar = ({
  activeCategory,
  activeSubcategory,
  subcategories,
  onSubcategoryChange
}: StatisticsSidebarProps) => {
  return (
    <div className="space-y-6">
      <CategorySelector activeCategory={activeCategory} />
      
      <SubcategorySelector 
        activeCategory={activeCategory}
        activeSubcategory={activeSubcategory}
        subcategories={subcategories}
        onSubcategoryChange={onSubcategoryChange}
      />
    </div>
  );
};

export default StatisticsSidebar;
