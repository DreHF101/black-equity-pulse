
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Topics</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ul className="space-y-1">
          {Object.entries(subcategories).map(([id, name]) => (
            <li key={id}>
              <button
                onClick={() => onSubcategoryChange(id)}
                className={`w-full text-left px-4 py-2 rounded-sm hover:bg-gray-100 transition-colors ${
                  activeSubcategory === id ? 'bg-gray-100 font-medium' : ''
                }`}
              >
                {name}
              </button>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

export default StatisticsSidebar;
