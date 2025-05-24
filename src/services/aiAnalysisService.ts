
import { supabase } from "@/integrations/supabase/client";

export interface AIAnalysisRequest {
  chartData: any;
  provider: 'openai' | 'anthropic' | 'grok' | 'deepseek';
  analysisType: 'explanation' | 'insights' | 'predictions' | 'comparisons';
  category: string;
  subcategory: string;
}

export interface AIAnalysisResponse {
  provider: string;
  analysis: string;
  confidence: 'high' | 'medium' | 'low';
}

class AIAnalysisService {
  private cache = new Map<string, AIAnalysisResponse>();
  private readonly cacheTimeout = 10 * 60 * 1000; // 10 minutes

  async getAIAnalysis(request: AIAnalysisRequest): Promise<AIAnalysisResponse> {
    const cacheKey = this.generateCacheKey(request);
    
    // Check cache first
    if (this.cache.has(cacheKey)) {
      console.log('Returning cached AI analysis');
      return this.cache.get(cacheKey)!;
    }

    try {
      console.log('Requesting AI analysis:', {
        provider: request.provider,
        analysisType: request.analysisType,
        category: request.category,
        subcategory: request.subcategory
      });

      const { data, error } = await supabase.functions.invoke('ai-statistics-analysis', {
        body: request
      });

      if (error) {
        throw new Error(error.message);
      }

      if (!data.success) {
        throw new Error(data.error || 'AI analysis failed');
      }

      const analysis = data.data as AIAnalysisResponse;
      
      // Cache the result
      this.cache.set(cacheKey, analysis);
      
      // Clear cache after timeout
      setTimeout(() => {
        this.cache.delete(cacheKey);
      }, this.cacheTimeout);

      return analysis;

    } catch (error) {
      console.error('AI Analysis Service Error:', error);
      
      // Return fallback analysis
      return {
        provider: 'Fallback',
        analysis: this.getFallbackAnalysis(request),
        confidence: 'low'
      };
    }
  }

  async getAllProviderAnalyses(request: Omit<AIAnalysisRequest, 'provider'>): Promise<Record<string, AIAnalysisResponse>> {
    const providers: AIAnalysisRequest['provider'][] = ['openai', 'anthropic', 'grok', 'deepseek'];
    
    const analyses = await Promise.allSettled(
      providers.map(provider => 
        this.getAIAnalysis({ ...request, provider })
      )
    );

    const results: Record<string, AIAnalysisResponse> = {};
    
    analyses.forEach((result, index) => {
      const provider = providers[index];
      if (result.status === 'fulfilled') {
        results[provider] = result.value;
      } else {
        console.error(`${provider} analysis failed:`, result.reason);
        results[provider] = {
          provider: provider.charAt(0).toUpperCase() + provider.slice(1),
          analysis: `Analysis temporarily unavailable for ${provider}. Please try again later.`,
          confidence: 'low'
        };
      }
    });

    return results;
  }

  private generateCacheKey(request: AIAnalysisRequest): string {
    return `${request.provider}-${request.analysisType}-${request.category}-${request.subcategory}-${JSON.stringify(request.chartData)}`;
  }

  private getFallbackAnalysis(request: AIAnalysisRequest): string {
    const { chartData, analysisType, category, subcategory } = request;
    
    return `This ${category} data shows ${chartData.title}. The chart displays ${chartData.description}. 
    
AI analysis is temporarily unavailable, but this statistical information provides important insights into ${subcategory} trends in the Black community. The data presented here comes from reliable government sources and research institutions.

For detailed analysis and insights, please try refreshing the page or selecting a different AI provider.`;
  }

  clearCache(): void {
    this.cache.clear();
    console.log('AI analysis cache cleared');
  }
}

export const aiAnalysisService = new AIAnalysisService();
