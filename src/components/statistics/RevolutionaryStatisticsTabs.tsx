
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DollarSign, Target, Users, TrendingUp, Info } from "lucide-react";
import { REVOLUTIONARY_STATISTICS_CATEGORIES } from "@/constants/revolutionaryStatistics";

interface RevolutionaryStatisticsTabsProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const RevolutionaryStatisticsTabs = ({ 
  activeCategory, 
  onCategoryChange 
}: RevolutionaryStatisticsTabsProps) => {
  const getCategoryIcon = (category: string) => {
    const icons = {
      'wealth-building': DollarSign,
      'systemic-barriers': Target,
      'community-power': Users,
      'investment-targets': TrendingUp,
      'progress-metrics': Info
    };
    const IconComponent = icons[category] || Info;
    return <IconComponent className="h-4 w-4 mr-2" />;
  };

  return (
    <div className="mb-8">
      <div className="text-center mb-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Revolutionary Black Community Statistics
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Data-driven insights for community empowerment, wealth building, and achieving 
          Black-White wealth parity by 2040 through strategic investment and collective action.
        </p>
      </div>

      <Tabs value={activeCategory} onValueChange={onCategoryChange}>
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 h-auto bg-gray-100">
          {Object.entries(REVOLUTIONARY_STATISTICS_CATEGORIES).map(([key, category]) => (
            <TabsTrigger 
              key={key} 
              value={key}
              className="flex flex-col items-center p-4 text-center data-[state=active]:bg-green-600 data-[state=active]:text-white"
            >
              <div className="flex items-center mb-1">
                {getCategoryIcon(key)}
                <span className="font-semibold text-sm">{category.title}</span>
              </div>
              <span className="text-xs opacity-80 leading-tight">
                {category.description.slice(0, 50)}...
              </span>
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </div>
  );
};

export default RevolutionaryStatisticsTabs;
