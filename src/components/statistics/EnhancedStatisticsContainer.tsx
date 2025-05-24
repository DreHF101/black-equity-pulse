
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Settings, Info } from "lucide-react";
import StatisticsContent from "./StatisticsContent";
import RealTimeDataToggle from "./RealTimeDataToggle";
import APIConnectionStatus from "./APIConnectionStatus";
import { useEnhancedRealTimeData } from "@/hooks/useEnhancedRealTimeData";
import { getSubcategoriesForCategory } from "@/constants/statistics";

interface EnhancedStatisticsContainerProps {
  activeCategory: string;
  activeSubcategory: string;
  onSubcategoryChange: (subcategory: string) => void;
}

const EnhancedStatisticsContainer = ({
  activeCategory,
  activeSubcategory,
  onSubcategoryChange
}: EnhancedStatisticsContainerProps) => {
  const [showAPIStatus, setShowAPIStatus] = useState(false);
  
  const {
    data: realTimeData,
    isLoading,
    error,
    lastUpdated,
    isRealData,
    refreshData,
    clearCache
  } = useEnhancedRealTimeData({
    category: activeCategory,
    subcategory: activeSubcategory,
    autoRefresh: true,
    refreshInterval: 300000, // 5 minutes
    enableNotifications: true
  });

  const subcategories = getSubcategoriesForCategory(activeCategory);

  // Convert real-time data to the format expected by StatisticsContent
  const getCurrentSubcategoryData = () => {
    if (!realTimeData || realTimeData.length === 0) {
      return null;
    }

    // If we have multiple charts, create a container object
    if (realTimeData.length > 1) {
      return {
        title: `${activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)} Statistics`,
        description: `Real-time ${activeCategory} data from government sources`,
        charts: realTimeData,
        sources: [
          "U.S. Census Bureau API",
          "Centers for Disease Control and Prevention API",
          "Federal Bureau of Investigation API",
          "Bureau of Justice Statistics API",
          "Department of Housing and Urban Development API",
          "Bureau of Labor Statistics API"
        ]
      };
    }

    // If we have a single chart, return it directly
    return realTimeData[0];
  };

  return (
    <div className="space-y-6">
      {/* Real-time data controls */}
      <RealTimeDataToggle
        isRealData={isRealData}
        lastUpdated={lastUpdated}
        onRefresh={refreshData}
        onClearCache={clearCache}
        isLoading={isLoading}
        category={activeCategory}
      />

      {/* API Connection Management */}
      <div className="flex items-center gap-2 mb-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowAPIStatus(!showAPIStatus)}
          className="flex items-center gap-2"
        >
          <Settings className="h-4 w-4" />
          {showAPIStatus ? "Hide" : "Show"} API Status
        </Button>
        
        <Badge variant="outline" className="flex items-center gap-1">
          <Info className="h-3 w-3" />
          Live Government Data + AI Analysis
        </Badge>
      </div>

      {showAPIStatus && (
        <APIConnectionStatus />
      )}

      {/* Error handling */}
      {error && (
        <Card className="border-red-200 bg-red-50">
          <CardHeader>
            <CardTitle className="text-red-800">Data Connection Issue</CardTitle>
            <CardDescription className="text-red-600">
              {String(error)}. Displaying cached or mock data instead.
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      {/* Subcategory tabs */}
      {Object.keys(subcategories).length > 0 && (
        <Tabs value={activeSubcategory} onValueChange={onSubcategoryChange}>
          <TabsList className="grid w-full grid-cols-4 lg:grid-cols-6">
            {Object.entries(subcategories).map(([key, label]) => (
              <TabsTrigger 
                key={key} 
                value={key}
                className="text-xs"
              >
                {String(label)}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {Object.entries(subcategories).map(([key, label]) => (
            <TabsContent key={key} value={key}>
              <StatisticsContent 
                currentSubcategoryData={getCurrentSubcategoryData()}
                category={activeCategory}
                subcategory={activeSubcategory}
              />
            </TabsContent>
          ))}
        </Tabs>
      )}

      {/* Default content when no subcategories */}
      {Object.keys(subcategories).length === 0 && (
        <StatisticsContent 
          currentSubcategoryData={getCurrentSubcategoryData()}
          category={activeCategory}
          subcategory={activeSubcategory}
        />
      )}
    </div>
  );
};

export default EnhancedStatisticsContainer;
