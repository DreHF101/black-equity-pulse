
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  GraduationCap, 
  Briefcase, 
  Home, 
  Building, 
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
    <div className="mb-8">
      <h1 className="text-3xl font-bold mb-4 text-gray-900">Black Community Statistics</h1>
      <p className="text-lg mb-6 text-gray-700">
        Comprehensive statistical analysis of key areas affecting the Black community
      </p>
      
      <div className="relative">
        <Tabs value={activeCategory} onValueChange={onCategoryChange}>
          <TabsList className="w-full flex overflow-x-auto bg-white border border-gray-200 rounded-lg p-1 shadow-sm">
            {STATISTICS_CATEGORIES.map(category => (
              <TabsTrigger 
                key={category.id} 
                value={category.id}
                className="flex items-center gap-2 py-2 px-4 rounded-md data-[state=active]:bg-green-50 data-[state=active]:text-green-700 data-[state=active]:border-b-2 data-[state=active]:border-green-700 transition-all"
              >
                {getCategoryIcon(category.id)}
                <span className="font-medium">{category.name}</span>
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
    </div>
  );
};

const getCategoryIcon = (categoryId: string) => {
  switch (categoryId) {
    case 'education':
      return <GraduationCap className="h-5 w-5" />;
    case 'employment':
      return <Briefcase className="h-5 w-5" />;
    case 'housing':
      return <Home className="h-5 w-5" />;
    case 'crime':
      return <Building className="h-5 w-5" />;
    case 'income':
      return <DollarSign className="h-5 w-5" />;
    case 'health':
      return <Heart className="h-5 w-5" />;
    case 'wealth':
      return <TrendingUp className="h-5 w-5" />;
    case 'demographics':
      return <Users className="h-5 w-5" />;
    default:
      return <GraduationCap className="h-5 w-5" />;
  }
};

export default StatisticsTabs;
