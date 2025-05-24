
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { RefreshCw, Database, Wifi, WifiOff, Settings } from "lucide-react";
import { toast } from "sonner";

interface RealTimeDataToggleProps {
  isRealData: boolean;
  lastUpdated: Date | null;
  onRefresh: () => void;
  onClearCache: () => void;
  isLoading: boolean;
  category: string;
}

const RealTimeDataToggle = ({
  isRealData,
  lastUpdated,
  onRefresh,
  onClearCache,
  isLoading,
  category
}: RealTimeDataToggleProps) => {
  const [autoRefresh, setAutoRefresh] = useState(false);

  const handleAutoRefreshToggle = (enabled: boolean) => {
    setAutoRefresh(enabled);
    toast.info(
      enabled ? "Auto-refresh enabled" : "Auto-refresh disabled",
      {
        description: enabled 
          ? "Data will update automatically every 5 minutes" 
          : "Data will only update when manually refreshed"
      }
    );
  };

  return (
    <Card className="mb-6 border-l-4 border-l-green-500">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              {isRealData ? (
                <Wifi className="h-4 w-4 text-green-600" />
              ) : (
                <WifiOff className="h-4 w-4 text-orange-600" />
              )}
              <CardTitle className="text-lg">Live Data Connection</CardTitle>
            </div>
            <Badge variant={isRealData ? "default" : "secondary"}>
              {isRealData ? "Real-time" : "Mock Data"}
            </Badge>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={onRefresh}
              disabled={isLoading}
              className="flex items-center gap-2"
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onClearCache}
              className="flex items-center gap-2"
            >
              <Database className="h-4 w-4" />
              Clear Cache
            </Button>
          </div>
        </div>
        
        <CardDescription>
          {isRealData 
            ? `Connected to live government and research APIs for ${category} data`
            : `Using cached/mock data for ${category} statistics`
          }
        </CardDescription>
      </CardHeader>
      
      <CardContent className="pt-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-600">
              <strong>Last Updated:</strong> {
                lastUpdated 
                  ? lastUpdated.toLocaleString() 
                  : "Never"
              }
            </div>
            
            <Separator orientation="vertical" className="h-4" />
            
            <div className="flex items-center gap-2">
              <Settings className="h-4 w-4 text-gray-500" />
              <span className="text-sm text-gray-600">Auto-refresh:</span>
              <Switch
                checked={autoRefresh}
                onCheckedChange={handleAutoRefreshToggle}
                className="scale-75"
              />
            </div>
          </div>
          
          <div className="text-xs text-gray-500">
            Data sources: Census Bureau, CDC, FBI, BJS, HUD, BLS
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default RealTimeDataToggle;
