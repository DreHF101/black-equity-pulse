
import { supabase } from "@/integrations/supabase/client";
import { ChartData } from "@/types/charts";

export class RealTimeAPIService {
  private static instance: RealTimeAPIService;
  private cache: Map<string, { data: ChartData; timestamp: number; ttl: number }> = new Map();

  static getInstance(): RealTimeAPIService {
    if (!RealTimeAPIService.instance) {
      RealTimeAPIService.instance = new RealTimeAPIService();
    }
    return RealTimeAPIService.instance;
  }

  async fetchRealTimeData(category: string, subcategory: string): Promise<ChartData | null> {
    const cacheKey = `${category}-${subcategory}`;
    
    // Check cache first (5-minute TTL)
    const cached = this.cache.get(cacheKey);
    if (cached && Date.now() - cached.timestamp < cached.ttl) {
      return cached.data;
    }

    try {
      // Try different data sources based on category
      let result = null;

      if (category === 'demographics' || category === 'housing' || category === 'income') {
        result = await this.fetchCensusData(category, subcategory);
      } else if (category === 'health') {
        result = await this.fetchCDCData(category, subcategory);
      } else if (category === 'employment') {
        result = await this.fetchBLSData(category, subcategory);
      }

      if (result?.data) {
        // Cache for 5 minutes
        this.cache.set(cacheKey, {
          data: result.data,
          timestamp: Date.now(),
          ttl: 300000
        });
        return result.data;
      }

      return null;
    } catch (error) {
      console.error(`Error fetching real-time data for ${category}/${subcategory}:`, error);
      return null;
    }
  }

  private async fetchCensusData(category: string, subcategory: string) {
    const { data, error } = await supabase.functions.invoke('census-data', {
      body: { category, subcategory }
    });

    if (error) throw error;
    return data;
  }

  private async fetchCDCData(category: string, subcategory: string) {
    const { data, error } = await supabase.functions.invoke('cdc-data', {
      body: { category, subcategory }
    });

    if (error) throw error;
    return data;
  }

  private async fetchBLSData(category: string, subcategory: string) {
    const { data, error } = await supabase.functions.invoke('bls-data', {
      body: { category, subcategory }
    });

    if (error) throw error;
    return data;
  }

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

export const realTimeAPIService = RealTimeAPIService.getInstance();
