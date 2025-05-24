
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
      console.log(`Returning cached data for ${cacheKey}`);
      return cached.data;
    }

    try {
      console.log(`Fetching fresh data for ${category}/${subcategory}`);
      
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
        console.log(`Successfully fetched and cached data for ${cacheKey}`);
        return result.data;
      }

      // If no real data, create mock data
      const mockData = this.createMockData(category, subcategory);
      this.cache.set(cacheKey, {
        data: mockData,
        timestamp: Date.now(),
        ttl: 300000
      });
      console.log(`Created mock data for ${cacheKey}`);
      return mockData;

    } catch (error) {
      console.error(`Error fetching real-time data for ${category}/${subcategory}:`, error);
      
      // Return mock data on error
      const mockData = this.createMockData(category, subcategory);
      this.cache.set(cacheKey, {
        data: mockData,
        timestamp: Date.now(),
        ttl: 60000 // Shorter cache for errors
      });
      return mockData;
    }
  }

  private async fetchCensusData(category: string, subcategory: string) {
    try {
      const { data, error } = await supabase.functions.invoke('census-data', {
        body: { category, subcategory }
      });

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Census API call failed:', error);
      throw error;
    }
  }

  private async fetchCDCData(category: string, subcategory: string) {
    try {
      const { data, error } = await supabase.functions.invoke('cdc-data', {
        body: { category, subcategory }
      });

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('CDC API call failed:', error);
      throw error;
    }
  }

  private async fetchBLSData(category: string, subcategory: string) {
    try {
      const { data, error } = await supabase.functions.invoke('bls-data', {
        body: { category, subcategory }
      });

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('BLS API call failed:', error);
      throw error;
    }
  }

  private createMockData(category: string, subcategory: string): ChartData {
    const labels = this.getMockLabels(category);
    const data = labels.map(() => Math.floor(Math.random() * 1000000) + 10000);
    
    return {
      id: `mock_${category}_${subcategory}`,
      title: `${category.charAt(0).toUpperCase() + category.slice(1)} - ${subcategory.replace('-', ' ')}`,
      description: `Sample data for ${subcategory.replace('-', ' ')} statistics`,
      type: this.getChartType(category),
      data: {
        labels,
        datasets: [{
          name: this.getDatasetName(category, subcategory),
          data
        }]
      }
    };
  }

  private getMockLabels(category: string): string[] {
    const labelSets = {
      demographics: ['California', 'Texas', 'Florida', 'New York', 'Pennsylvania', 'Illinois', 'Ohio', 'Georgia'],
      housing: ['California', 'Texas', 'Florida', 'New York', 'Pennsylvania', 'Illinois', 'Ohio', 'Georgia'],
      income: ['California', 'Texas', 'Florida', 'New York', 'Pennsylvania', 'Illinois', 'Ohio', 'Georgia'],
      employment: ['2023-01', '2023-02', '2023-03', '2023-04', '2023-05', '2023-06', '2023-07', '2023-08'],
      health: ['2020', '2021', '2022', '2023'],
      wealth: ['Under $10k', '$10k-$25k', '$25k-$50k', '$50k-$100k', '$100k-$250k', '$250k+'],
      crime: ['Violent Crime', 'Property Crime', 'Drug Offenses', 'White Collar Crime']
    };
    
    return labelSets[category] || ['Category 1', 'Category 2', 'Category 3', 'Category 4'];
  }

  private getChartType(category: string): "bar" | "line" | "pie" {
    const typeMap = {
      demographics: 'bar',
      housing: 'bar',
      income: 'bar',
      employment: 'line',
      health: 'line',
      wealth: 'pie',
      crime: 'bar'
    };
    
    return typeMap[category] as "bar" | "line" | "pie" || 'bar';
  }

  private getDatasetName(category: string, subcategory: string): string {
    const nameMap = {
      demographics: 'Population',
      housing: 'Housing Units',
      income: 'Income ($)',
      employment: 'Rate (%)',
      health: 'Health Metric',
      wealth: 'Net Worth ($)',
      crime: 'Incidents'
    };
    
    return nameMap[category] || 'Value';
  }

  clearCache(category?: string): void {
    if (category) {
      for (const key of this.cache.keys()) {
        if (key.startsWith(category)) {
          this.cache.delete(key);
        }
      }
      console.log(`Cleared cache for category: ${category}`);
    } else {
      this.cache.clear();
      console.log('Cleared all cache');
    }
  }
}

export const realTimeAPIService = RealTimeAPIService.getInstance();
