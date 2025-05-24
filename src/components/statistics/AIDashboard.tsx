
import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Brain, Zap, TrendingUp, AlertCircle, Sparkles } from "lucide-react";
import { aiAnalysisService } from "@/services/aiAnalysisService";
import { toast } from "sonner";

interface AIDashboardProps {
  category: string;
  subcategory: string;
}

const AIDashboard = ({ category, subcategory }: AIDashboardProps) => {
  const [quickInsights, setQuickInsights] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  const generateQuickInsights = async () => {
    setIsLoading(true);
    try {
      const mockData = {
        title: `${category} - ${subcategory} Overview`,
        description: `Quick AI insights for ${category} ${subcategory} statistics`,
        data: { labels: [], datasets: [] }
      };

      const insight = await aiAnalysisService.getAIAnalysis({
        chartData: mockData,
        provider: 'openai',
        analysisType: 'insights',
        category,
        subcategory
      });

      setQuickInsights(insight.analysis);
      setLastUpdate(new Date());

      toast.success("AI Insights Generated", {
        description: "Quick insights generated successfully"
      });

    } catch (error) {
      console.error('Failed to generate insights:', error);
      toast.error("Insight Generation Failed", {
        description: "Unable to generate insights. Please try again."
      });
    } finally {
      setIsLoading(false);
    }
  };

  const aiFeatures = [
    {
      icon: Brain,
      title: "Smart Analysis",
      description: "AI-powered interpretation of statistical data",
      color: "bg-blue-500"
    },
    {
      icon: TrendingUp,
      title: "Predictive Insights",
      description: "Future trend predictions and forecasting",
      color: "bg-green-500"
    },
    {
      icon: Zap,
      title: "Real-time Processing",
      description: "Instant analysis from multiple AI providers",
      color: "bg-yellow-500"
    },
    {
      icon: AlertCircle,
      title: "Pattern Recognition",
      description: "Identify hidden patterns and correlations",
      color: "bg-red-500"
    }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      {/* AI Features Overview */}
      <div className="lg:col-span-2 grid grid-cols-2 gap-4">
        {aiFeatures.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${feature.color}`}>
                    <Icon className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">{feature.title}</h4>
                    <p className="text-xs text-gray-600">{feature.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick AI Insights */}
      <Card className="lg:col-span-1 bg-gradient-to-br from-purple-50 to-blue-50 border-purple-200">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-purple-600" />
            <CardTitle className="text-lg text-purple-900">Quick AI Insights</CardTitle>
          </div>
          <CardDescription>
            Get instant AI-powered insights for {category} data
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            onClick={generateQuickInsights}
            disabled={isLoading}
            className="w-full bg-purple-600 hover:bg-purple-700"
          >
            {isLoading ? (
              <>
                <Brain className="h-4 w-4 mr-2 animate-pulse" />
                Generating...
              </>
            ) : (
              <>
                <Brain className="h-4 w-4 mr-2" />
                Generate Insights
              </>
            )}
          </Button>

          {quickInsights && (
            <div className="bg-white/80 rounded-lg p-3 text-sm">
              <p className="text-gray-700 leading-relaxed">
                {quickInsights.slice(0, 200)}...
              </p>
              {lastUpdate && (
                <Badge variant="secondary" className="mt-2">
                  Updated {lastUpdate.toLocaleTimeString()}
                </Badge>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default AIDashboard;
