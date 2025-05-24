
import { supabase } from "@/integrations/supabase/client";
import { API_SOURCES, APISource, APIEndpoint } from "@/config/apiSources";
import { ChartData } from "@/types/charts";

export class APIDataService {
  private static instance: APIDataService;
  private cache: Map<string, { data: any; timestamp: number; ttl: number }> = new Map();

  static getInstance(): APIDataService {
    if (!APIDataService.instance) {
      APIDataService.instance = new APIDataService();
    }
    return APIDataService.instance;
  }

  // Fetch data from external APIs via Supabase Edge Function
  async fetchRealData(category: string, subcategory?: string): Promise<ChartData[]> {
    const cacheKey = `${category}-${subcategory || 'all'}`;
    
    // Check cache first
    const cached = this.cache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < cached.ttl) {
      return cached.data;
    }

    try {
      const { data, error } = await supabase.functions.invoke('fetch-statistics', {
        body: { 
          category, 
          subcategory,
          sources: this.getRelevantSources(category, subcategory)
        }
      });

      if (error) {
        console.error('Error fetching real data:', error);
        return this.getFallbackData(category, subcategory);
      }

      // Cache the result for 1 hour
      this.cache.set(cacheKey, {
        data: data.charts,
        timestamp: Date.now(),
        ttl: 3600000 // 1 hour
      });

      return data.charts;
    } catch (error) {
      console.error('API fetch error:', error);
      return this.getFallbackData(category, subcategory);
    }
  }

  // Get relevant API sources for a category
  private getRelevantSources(category: string, subcategory?: string): APISource[] {
    return API_SOURCES.filter(source => {
      const hasCategory = source.categories.includes(category);
      if (!subcategory) return hasCategory;
      
      return hasCategory && source.endpoints.some(endpoint => 
        endpoint.category === category && endpoint.subcategory === subcategory
      );
    });
  }

  // Fallback to mock data if API fails
  private async getFallbackData(category: string, subcategory?: string): Promise<ChartData[]> {
    // Import and use existing mock data as fallback
    const { getMockDataForCategory } = await import("@/utils/statistics");
    const mockData = getMockDataForCategory(category);
    
    if (subcategory && mockData[subcategory]) {
      return Array.isArray(mockData[subcategory].charts) 
        ? mockData[subcategory].charts 
        : [mockData[subcategory]];
    }
    
    return Object.values(mockData).flatMap((item: any) => 
      Array.isArray(item.charts) ? item.charts : [item]
    ).filter(Boolean);
  }

  // Update data source configuration
  async updateAPIConfiguration(sourceId: string, config: Partial<APISource>): Promise<void> {
    try {
      await supabase.functions.invoke('update-api-config', {
        body: { sourceId, config }
      });
    } catch (error) {
      console.error('Error updating API configuration:', error);
    }
  }

  // Check API health and connectivity
  async checkAPIHealth(): Promise<Record<string, boolean>> {
    try {
      const { data, error } = await supabase.functions.invoke('check-api-health');
      return error ? {} : data.health;
    } catch (error) {
      console.error('Error checking API health:', error);
      return {};
    }
  }

  // Clear cache for specific category or all
  clearCache(category?: string): void {
    if (category) {
      for (const key of this.cache.keys()) {
        if (key.startsWith(category)) {
          this.cache.delete(key);
        }
      }
    } else {
      this.cache.clear();
    }
  }
}

export const apiDataService = APIDataService.getInstance();
