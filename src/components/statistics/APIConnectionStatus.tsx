
import { useEffect, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, XCircle, Clock, ExternalLink } from "lucide-react";
import { apiDataService } from "@/services/apiDataService";
import { API_SOURCES } from "@/config/apiSources";

const APIConnectionStatus = () => {
  const [healthStatus, setHealthStatus] = useState<Record<string, boolean>>({});
  const [isChecking, setIsChecking] = useState(false);
  const [lastCheck, setLastCheck] = useState<Date | null>(null);

  const checkAllAPIs = async () => {
    setIsChecking(true);
    try {
      const health = await apiDataService.checkAPIHealth();
      setHealthStatus(health);
      setLastCheck(new Date());
    } catch (error) {
      console.error('Error checking API health:', error);
    } finally {
      setIsChecking(false);
    }
  };

  useEffect(() => {
    checkAllAPIs();
  }, []);

  const connectedCount = Object.values(healthStatus).filter(Boolean).length;
  const totalAPIs = API_SOURCES.length;
  const connectionPercentage = totalAPIs > 0 ? (connectedCount / totalAPIs) * 100 : 0;

  const getStatusIcon = (isConnected: boolean | undefined) => {
    if (isConnected === undefined) {
      return <Clock className="h-4 w-4 text-gray-400" />;
    }
    return isConnected 
      ? <CheckCircle className="h-4 w-4 text-green-500" />
      : <XCircle className="h-4 w-4 text-red-500" />;
  };

  const getStatusBadge = (isConnected: boolean | undefined) => {
    if (isConnected === undefined) {
      return <Badge variant="secondary">Checking...</Badge>;
    }
    return (
      <Badge variant={isConnected ? "default" : "destructive"}>
        {isConnected ? "Connected" : "Disconnected"}
      </Badge>
    );
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              API Connection Status
              <Badge variant="outline">
                {connectedCount}/{totalAPIs} Connected
              </Badge>
            </CardTitle>
            <CardDescription>
              Real-time connection status to government and research data sources
            </CardDescription>
          </div>
          <Button 
            onClick={checkAllAPIs} 
            disabled={isChecking}
            variant="outline"
            size="sm"
          >
            {isChecking ? "Checking..." : "Refresh Status"}
          </Button>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span>Overall Connection Health</span>
            <span>{Math.round(connectionPercentage)}%</span>
          </div>
          <Progress value={connectionPercentage} className="h-2" />
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-4">
          {API_SOURCES.map((source) => (
            <div key={source.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                {getStatusIcon(healthStatus[source.id])}
                <div>
                  <div className="font-medium">{source.name}</div>
                  <div className="text-sm text-gray-500">
                    Categories: {source.categories.join(', ')}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                {getStatusBadge(healthStatus[source.id])}
                <Button
                  variant="ghost"
                  size="sm"
                  asChild
                  className="h-8 w-8 p-0"
                >
                  <a
                    href={source.baseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Visit ${source.name} API`}
                  >
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        {lastCheck && (
          <div className="text-xs text-gray-500 mt-4 text-center">
            Last checked: {lastCheck.toLocaleString()}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default APIConnectionStatus;
