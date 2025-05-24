
import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Target, DollarSign, Users, Info } from "lucide-react";
import { REVOLUTIONARY_STATISTICS_CATEGORIES, getRevolutionarySubcategories } from "@/constants/revolutionaryStatistics";
import { revolutionaryDataService } from "@/services/revolutionaryDataService";
import { ChartData } from "@/types/charts";
import StatisticChart from "@/components/charts/StatisticChart";
import { toast } from "sonner";

interface RevolutionaryStatisticsContainerProps {
  activeCategory: string;
  activeSubcategory: string;
  onSubcategoryChange: (subcategory: string) => void;
}

const RevolutionaryStatisticsContainer = ({
  activeCategory,
  activeSubcategory,
  onSubcategoryChange
}: RevolutionaryStatisticsContainerProps) => {
  const [data, setData] = useState<ChartData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const categoryInfo = REVOLUTIONARY_STATISTICS_CATEGORIES[activeCategory];
  const subcategories = getRevolutionarySubcategories(activeCategory);

  useEffect(() => {
    const fetchRevolutionaryData = async () => {
      setIsLoading(true);
      try {
        const revolutionaryData = await revolutionaryDataService.fetchRevolutionaryData(activeCategory, activeSubcategory);
        setData(revolutionaryData);
        setLastUpdated(new Date());
        
        console.log(`Revolutionary data loaded for ${activeCategory}/${activeSubcategory}:`, revolutionaryData);
      } catch (error) {
        console.error('Error loading revolutionary data:', error);
        toast.error("Data loading failed", {
          description: "Using cached revolutionary insights"
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchRevolutionaryData();
  }, [activeCategory, activeSubcategory]);

  const refreshData = () => {
    revolutionaryDataService.clearCache();
    setLastUpdated(new Date());
    toast.success("Revolutionary data refreshed", {
      description: "Latest community insights loaded"
    });
  };

  const getCategoryIcon = (category: string) => {
    const icons = {
      'wealth-building': DollarSign,
      'systemic-barriers': Target,
      'community-power': Users,
      'investment-targets': TrendingUp,
      'progress-metrics': Info
    };
    const IconComponent = icons[category] || Info;
    return <IconComponent className="h-5 w-5" />;
  };

  return (
    <div className="space-y-6">
      {/* Revolutionary Mission Header */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-800">
            {getCategoryIcon(activeCategory)}
            {categoryInfo?.title || 'Revolutionary Statistics'}
          </CardTitle>
          <CardDescription className="text-green-700">
            {categoryInfo?.description || 'Empowering the Black community through data-driven wealth building'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="bg-white border-green-300 text-green-800">
                Live Revolutionary Data
              </Badge>
              {lastUpdated && (
                <span className="text-sm text-green-600">
                  Updated: {lastUpdated.toLocaleTimeString()}
                </span>
              )}
            </div>
            <Button
              onClick={refreshData}
              variant="outline"
              size="sm"
              className="border-green-300 text-green-700 hover:bg-green-100"
            >
              Refresh Insights
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Subcategory Navigation */}
      {Object.keys(subcategories).length > 0 && (
        <Tabs value={activeSubcategory} onValueChange={onSubcategoryChange}>
          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 bg-gray-100">
            {Object.entries(subcategories).map(([key, label]) => (
              <TabsTrigger 
                key={key} 
                value={key}
                className="text-xs font-medium data-[state=active]:bg-green-600 data-[state=active]:text-white"
              >
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {Object.entries(subcategories).map(([key, label]) => (
            <TabsContent key={key} value={key} className="mt-6">
              <RevolutionaryDataDisplay 
                data={data}
                isLoading={isLoading}
                category={activeCategory}
                subcategory={key}
                subcategoryTitle={label}
              />
            </TabsContent>
          ))}
        </Tabs>
      )}

      {/* Default content when no subcategories */}
      {Object.keys(subcategories).length === 0 && (
        <RevolutionaryDataDisplay 
          data={data}
          isLoading={isLoading}
          category={activeCategory}
          subcategory="overview"
          subcategoryTitle="Revolutionary Overview"
        />
      )}
    </div>
  );
};

// Revolutionary Data Display Component
const RevolutionaryDataDisplay = ({ 
  data, 
  isLoading, 
  category, 
  subcategory, 
  subcategoryTitle 
}: {
  data: ChartData[];
  isLoading: boolean;
  category: string;
  subcategory: string;
  subcategoryTitle: string;
}) => {
  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-8">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
            <span className="ml-3 text-green-600">Loading revolutionary insights...</span>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {data.map((chartData, index) => (
        <Card key={chartData.id || index} className="border-green-100">
          <CardHeader>
            <CardTitle className="text-gray-900">{chartData.title}</CardTitle>
            <CardDescription className="text-gray-600">{chartData.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80 mb-6">
              <StatisticChart chartData={chartData} />
            </div>
            
            {/* Action Items */}
            <RevolutionaryActionItems category={category} subcategory={subcategory} />
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

// Revolutionary Action Items Component
const RevolutionaryActionItems = ({ category, subcategory }: { category: string; subcategory: string }) => {
  const getActionItems = () => {
    if (category === 'wealth-building') {
      return [
        'Invest in Black-owned businesses through our platform',
        'Open accounts with Black-owned banks and credit unions',
        'Participate in community real estate investment groups',
        'Support financial literacy programs in your area'
      ];
    }
    
    if (category === 'systemic-barriers') {
      return [
        'Fund community-based police accountability programs',
        'Support legal aid organizations serving Black communities',
        'Invest in alternative justice and community safety initiatives',
        'Advocate for policy reforms through data-driven campaigns'
      ];
    }
    
    if (category === 'community-power') {
      return [
        'Register to vote and participate in local elections',
        'Support Black candidates and community leaders',
        'Join or create community investment circles',
        'Build networks of Black-owned businesses'
      ];
    }
    
    if (category === 'investment-targets') {
      return [
        'Research investment opportunities on our platform',
        'Connect with Black entrepreneurs seeking funding',
        'Join collective investment initiatives',
        'Educate yourself on community development finance'
      ];
    }
    
    return [
      'Track progress toward 2040 wealth parity goals',
      'Participate in community wealth-building initiatives',
      'Share data and insights with your network',
      'Contribute to revolutionary economic change'
    ];
  };

  return (
    <Card className="bg-green-50 border-green-200">
      <CardHeader>
        <CardTitle className="text-green-800 text-lg">Revolutionary Action Items</CardTitle>
        <CardDescription className="text-green-700">
          Turn data into action for community empowerment
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {getActionItems().map((item, index) => (
            <li key={index} className="flex items-start">
              <div className="h-2 w-2 rounded-full bg-green-600 mr-3 mt-2 flex-shrink-0"></div>
              <span className="text-sm text-green-800">{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

export default RevolutionaryStatisticsContainer;
