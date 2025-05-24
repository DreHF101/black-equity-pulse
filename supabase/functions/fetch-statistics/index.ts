
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface APIRequest {
  category: string;
  subcategory?: string;
  sources: any[];
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { category, subcategory, sources }: APIRequest = await req.json();
    
    console.log(`Fetching data for category: ${category}, subcategory: ${subcategory}`);

    const results = await Promise.allSettled(
      sources.map(source => fetchFromSource(source, category, subcategory))
    );

    const charts = results
      .filter((result): result is PromiseFulfilledResult<any> => result.status === 'fulfilled')
      .map(result => result.value)
      .filter(Boolean);

    return new Response(
      JSON.stringify({ charts, timestamp: new Date().toISOString() }),
      { 
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        } 
      }
    );

  } catch (error) {
    console.error('Error in fetch-statistics:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Failed to fetch statistics',
        details: error.message 
      }),
      { 
        status: 500,
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        } 
      }
    );
  }
});

async function fetchFromSource(source: any, category: string, subcategory?: string) {
  try {
    // Find relevant endpoints for this category/subcategory
    const relevantEndpoints = source.endpoints.filter((endpoint: any) => {
      if (subcategory) {
        return endpoint.category === category && endpoint.subcategory === subcategory;
      }
      return endpoint.category === category;
    });

    if (relevantEndpoints.length === 0) {
      return null;
    }

    const charts = [];
    
    for (const endpoint of relevantEndpoints) {
      try {
        const url = buildAPIUrl(source, endpoint);
        const headers = buildAPIHeaders(source);
        
        console.log(`Fetching from ${source.name}: ${url}`);
        
        const response = await fetch(url, { 
          headers,
          timeout: 10000 // 10 second timeout
        });
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const rawData = await response.json();
        const transformedData = transformAPIData(rawData, source, endpoint);
        
        if (transformedData) {
          charts.push(transformedData);
        }
        
      } catch (endpointError) {
        console.error(`Error fetching from ${endpoint.id}:`, endpointError);
        continue; // Try next endpoint
      }
    }
    
    return charts.length > 0 ? charts[0] : null; // Return first successful chart
    
  } catch (error) {
    console.error(`Error with source ${source.name}:`, error);
    return null;
  }
}

function buildAPIUrl(source: any, endpoint: any): string {
  const baseUrl = source.baseUrl;
  const path = endpoint.path;
  let url = `${baseUrl}${path}`;
  
  // Add query parameters
  if (endpoint.parameters) {
    const params = new URLSearchParams();
    
    for (const [key, value] of Object.entries(endpoint.parameters)) {
      params.append(key, value as string);
    }
    
    // Add API key if required and uses query parameter
    if (source.requiresAuth && source.keyType === 'query') {
      const apiKey = Deno.env.get(`${source.id.toUpperCase()}_API_KEY`);
      if (apiKey && source.keyName) {
        params.append(source.keyName, apiKey);
      }
    }
    
    if (params.toString()) {
      url += `?${params.toString()}`;
    }
  }
  
  return url;
}

function buildAPIHeaders(source: any): Record<string, string> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'User-Agent': 'BlackEquityPulse/1.0'
  };
  
  // Add API key to headers if required
  if (source.requiresAuth && source.keyType === 'header') {
    const apiKey = Deno.env.get(`${source.id.toUpperCase()}_API_KEY`);
    if (apiKey && source.keyName) {
      if (source.keyType === 'bearer') {
        headers[source.keyName] = `Bearer ${apiKey}`;
      } else {
        headers[source.keyName] = apiKey;
      }
    }
  }
  
  return headers;
}

function transformAPIData(rawData: any, source: any, endpoint: any) {
  try {
    // Basic transformation based on source type
    switch (source.id) {
      case 'census':
        return transformCensusData(rawData, endpoint);
      case 'cdc':
        return transformCDCData(rawData, endpoint);
      case 'fbi':
        return transformFBIData(rawData, endpoint);
      case 'bjs':
        return transformBJSData(rawData, endpoint);
      case 'hud':
        return transformHUDData(rawData, endpoint);
      case 'bls':
        return transformBLSData(rawData, endpoint);
      default:
        return transformGenericData(rawData, endpoint);
    }
  } catch (error) {
    console.error('Data transformation error:', error);
    return null;
  }
}

function transformCensusData(data: any[], endpoint: any) {
  if (!Array.isArray(data) || data.length < 2) return null;
  
  const headers = data[0];
  const rows = data.slice(1);
  
  return {
    id: `census_${endpoint.id}`,
    title: endpoint.description,
    description: `Data from U.S. Census Bureau - ${endpoint.description}`,
    type: 'bar',
    data: {
      labels: rows.map(row => row[headers.indexOf('NAME')] || `State ${row.length - 1}`),
      datasets: [{
        name: 'Population',
        data: rows.map(row => parseInt(row[0]) || 0)
      }]
    }
  };
}

function transformCDCData(data: any[], endpoint: any) {
  if (!Array.isArray(data)) return null;
  
  return {
    id: `cdc_${endpoint.id}`,
    title: endpoint.description,
    description: `Data from CDC - ${endpoint.description}`,
    type: 'line',
    data: {
      labels: data.map(item => item.year || item.date).slice(0, 10),
      datasets: [{
        name: 'Rate',
        data: data.map(item => parseFloat(item.data_value) || 0).slice(0, 10)
      }]
    }
  };
}

function transformFBIData(data: any, endpoint: any) {
  return {
    id: `fbi_${endpoint.id}`,
    title: endpoint.description,
    description: `Data from FBI - ${endpoint.description}`,
    type: 'bar',
    data: {
      labels: ['Violent Crime', 'Property Crime', 'Drug Offenses'],
      datasets: [{
        name: 'Arrests',
        data: [45000, 120000, 85000] // Placeholder - adapt based on actual FBI API structure
      }]
    }
  };
}

function transformBJSData(data: any, endpoint: any) {
  return {
    id: `bjs_${endpoint.id}`,
    title: endpoint.description,
    description: `Data from Bureau of Justice Statistics - ${endpoint.description}`,
    type: 'bar',
    data: {
      labels: ['Federal', 'State', 'Local'],
      datasets: [{
        name: 'Population',
        data: [215000, 1240000, 650000] // Placeholder
      }]
    }
  };
}

function transformHUDData(data: any, endpoint: any) {
  return {
    id: `hud_${endpoint.id}`,
    title: endpoint.description,
    description: `Data from HUD - ${endpoint.description}`,
    type: 'bar',
    data: {
      labels: ['Studio', '1BR', '2BR', '3BR', '4BR'],
      datasets: [{
        name: 'Fair Market Rent ($)',
        data: [850, 1100, 1350, 1750, 2100] // Placeholder
      }]
    }
  };
}

function transformBLSData(data: any, endpoint: any) {
  if (!data.Results || !data.Results.series) return null;
  
  const series = data.Results.series[0];
  if (!series || !series.data) return null;
  
  return {
    id: `bls_${endpoint.id}`,
    title: endpoint.description,
    description: `Data from Bureau of Labor Statistics - ${endpoint.description}`,
    type: 'line',
    data: {
      labels: series.data.map((item: any) => `${item.year}-${item.period}`).slice(0, 12),
      datasets: [{
        name: 'Rate (%)',
        data: series.data.map((item: any) => parseFloat(item.value) || 0).slice(0, 12)
      }]
    }
  };
}

function transformGenericData(data: any, endpoint: any) {
  return {
    id: `generic_${endpoint.id}`,
    title: endpoint.description,
    description: `Data from ${endpoint.description}`,
    type: 'bar',
    data: {
      labels: ['Category 1', 'Category 2', 'Category 3'],
      datasets: [{
        name: 'Value',
        data: [100, 200, 150]
      }]
    }
  };
}
