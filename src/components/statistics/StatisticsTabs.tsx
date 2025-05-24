
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GraduationCap, Briefcase, Home, Scale, DollarSign, Heart, TrendingUp, Users } from "lucide-react";
import { STATISTICS_CATEGORIES } from "@/constants/statistics";

interface StatisticsTabsProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const StatisticsTabs = ({ 
  activeCategory, 
  onCategoryChange 
}: StatisticsTabsProps) => {
  const getCategoryIcon = (category: string) => {
    const icons = {
      'education': GraduationCap,
      'employment': Briefcase,
      'housing': Home,
      'crime': Scale,
      'income': DollarSign,
      'health': Heart,
      'wealth': TrendingUp,
      'demographics': Users
    };
    const IconComponent = icons[category] || GraduationCap;
    return <IconComponent className="h-4 w-4 mr-2" />;
  };

  return (
    <Tabs value={activeCategory} onValueChange={onCategoryChange}>
      <TabsList className="grid w-full grid-cols-4 lg:grid-cols-8 h-auto bg-gray-100">
        {Object.entries(STATISTICS_CATEGORIES).map(([key, category]) => (
          <TabsTrigger 
            key={key} 
            value={key}
            className="flex flex-col items-center p-4 text-center data-[state=active]:bg-green-600 data-[state=active]:text-white"
          >
            <div className="flex items-center mb-1">
              {getCategoryIcon(key)}
              <span className="font-semibold text-sm">{category.title}</span>
            </div>
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
};

export default StatisticsTabs;
