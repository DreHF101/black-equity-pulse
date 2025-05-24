
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Brain, Lightbulb, TrendingUp, GitCompare, RefreshCw, Sparkles } from "lucide-react";
import { aiAnalysisService, AIAnalysisResponse } from "@/services/aiAnalysisService";
import { toast } from "sonner";

interface AIAnalysisPanelProps {
  chartData: any;
  category: string;
  subcategory: string;
}

const AIAnalysisPanel = ({ chartData, category, subcategory }: AIAnalysisPanelProps) => {
  const [analyses, setAnalyses] = useState<Record<string, AIAnalysisResponse>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [activeProvider, setActiveProvider] = useState<string>('openai');

  const analysisTypes = [
    { key: 'explanation', label: 'Explanation', icon: Brain, description: 'What this data means' },
    { key: 'insights', label: 'Insights', icon: Lightbulb, description: 'Hidden patterns & analysis' },
    { key: 'predictions', label: 'Predictions', icon: TrendingUp, description: 'Future trends & forecasts' },
    { key: 'comparisons', label: 'Comparisons', icon: GitCompare, description: 'Contextual comparisons' }
  ];

  const providers = [
    { key: 'openai', label: 'GPT-4', color: 'bg-green-500' },
    { key: 'anthropic', label: 'Claude', color: 'bg-orange-500' },
    { key: 'grok', label: 'Grok', color: 'bg-blue-500' },
    { key: 'deepseek', label: 'DeepSeek', color: 'bg-purple-500' }
  ];

  const fetchAnalyses = async (analysisType: string) => {
    if (!chartData || isLoading) return;

    setIsLoading(true);
    
    try {
      toast.info("AI Analysis Starting", {
        description: "Gathering insights from multiple AI providers..."
      });

      const results = await aiAnalysisService.getAllProviderAnalyses({
        chartData,
        analysisType: analysisType as any,
        category,
        subcategory
      });

      setAnalyses(prev => ({ ...prev, [analysisType]: results }));
      
      toast.success("AI Analysis Complete", {
        description: "Insights generated from all AI providers"
      });

    } catch (error) {
      console.error('Failed to fetch AI analyses:', error);
      toast.error("AI Analysis Failed", {
        description: "Unable to generate analysis. Please try again."
      });
    } finally {
      setIsLoading(false);
    }
  };

  const refreshAnalysis = () => {
    aiAnalysisService.clearCache();
    setAnalyses({});
    toast.info("Cache Cleared", {
      description: "AI analysis cache has been cleared. Generate new analyses."
    });
  };

  if (!chartData) {
    return null;
  }

  return (
    <Card className="mt-6 border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-blue-600" />
            <CardTitle className="text-blue-900">AI-Powered Analysis</CardTitle>
          </div>
          <Button
            onClick={refreshAnalysis}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </Button>
        </div>
        <CardDescription>
          Get intelligent insights about this data from multiple AI providers
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Tabs defaultValue="explanation" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            {analysisTypes.map((type) => {
              const Icon = type.icon;
              return (
                <TabsTrigger 
                  key={type.key} 
                  value={type.key}
                  className="flex items-center gap-2 text-xs"
                >
                  <Icon className="h-4 w-4" />
                  {type.label}
                </TabsTrigger>
              );
            })}
          </TabsList>

          {analysisTypes.map((type) => (
            <TabsContent key={type.key} value={type.key} className="mt-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900">{type.label}</h4>
                    <p className="text-sm text-gray-600">{type.description}</p>
                  </div>
                  <Button
                    onClick={() => fetchAnalyses(type.key)}
                    disabled={isLoading}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    {isLoading ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Brain className="h-4 w-4 mr-2" />
                        Generate Analysis
                      </>
                    )}
                  </Button>
                </div>

                {analyses[type.key] && (
                  <div className="space-y-4">
                    {/* Provider Selection */}
                    <div className="flex flex-wrap gap-2">
                      {providers.map((provider) => (
                        <Button
                          key={provider.key}
                          variant={activeProvider === provider.key ? "default" : "outline"}
                          size="sm"
                          onClick={() => setActiveProvider(provider.key)}
                          className="flex items-center gap-2"
                        >
                          <div className={`w-2 h-2 rounded-full ${provider.color}`} />
                          {provider.label}
                          <Badge variant="secondary" className="ml-1">
                            {analyses[type.key][provider.key]?.confidence || 'N/A'}
                          </Badge>
                        </Button>
                      ))}
                    </div>

                    {/* Analysis Content */}
                    {analyses[type.key][activeProvider] && (
                      <Card className="bg-white/80 backdrop-blur-sm">
                        <CardHeader className="pb-3">
                          <div className="flex items-center justify-between">
                            <CardTitle className="text-lg">
                              {analyses[type.key][activeProvider].provider} Analysis
                            </CardTitle>
                            <Badge 
                              variant={analyses[type.key][activeProvider].confidence === 'high' ? 'default' : 'secondary'}
                            >
                              {analyses[type.key][activeProvider].confidence} confidence
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="prose prose-sm max-w-none">
                            <p className="whitespace-pre-wrap text-gray-700 leading-relaxed">
                              {analyses[type.key][activeProvider].analysis}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default AIAnalysisPanel;
