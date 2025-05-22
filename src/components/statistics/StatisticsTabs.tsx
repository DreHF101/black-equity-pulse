
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  School, 
  Briefcase, 
  Home, 
  Gavel, 
  DollarSign, 
  Heart,
  TrendingUp,
  Users
} from "lucide-react";
import { STATISTICS_CATEGORIES } from "@/constants/statistics";

interface StatisticsTabsProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const StatisticsTabs = ({ activeCategory, onCategoryChange }: StatisticsTabsProps) => {
  return (
    <div className="mb-6">
      <h1 className="text-3xl font-bold mb-4 text-gray-900">Black Community Statistics</h1>
      <p className="text-lg mb-6 text-gray-700">
        Comprehensive statistical analysis of key areas affecting the Black community
      </p>
      
      <Tabs value={activeCategory} onValueChange={onCategoryChange} className="w-full">
        <TabsList className="w-full flex flex-wrap overflow-x-auto bg-white p-1 border">
          {STATISTICS_CATEGORIES.map(category => (
            <TabsTrigger 
              key={category.id} 
              value={category.id}
              className="flex items-center gap-2"
            >
              {getCategoryIcon(category.id)}
              {category.name}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </div>
  );
};

const getCategoryIcon = (categoryId: string) => {
  switch (categoryId) {
    case 'education':
      return <School className="h-4 w-4" />;
    case 'employment':
      return <Briefcase className="h-4 w-4" />;
    case 'housing':
      return <Home className="h-4 w-4" />;
    case 'crime':
      return <Gavel className="h-4 w-4" />;
    case 'income':
      return <DollarSign className="h-4 w-4" />;
    case 'health':
      return <Heart className="h-4 w-4" />;
    case 'wealth':
      return <TrendingUp className="h-4 w-4" />;
    case 'demographics':
      return <Users className="h-4 w-4" />;
    default:
      return <School className="h-4 w-4" />;
  }
};

export default StatisticsTabs;
