
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const API_ENDPOINTS = {
  census: 'https://api.census.gov/data.json',
  cdc: 'https://data.cdc.gov/api/views.json?limit=1',
  fbi: 'https://api.fbi.gov/wanted/v1/list',
  bjs: 'https://bjs.ojp.usdoj.gov', // Base URL - may not have direct API endpoint
  hud: 'https://www.huduser.gov/hudapi/public/usps',
  bls: 'https://api.bls.gov/publicAPI/v2/surveys'
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    console.log('Checking API health for all sources...');

    const healthChecks = await Promise.allSettled(
      Object.entries(API_ENDPOINTS).map(([source, url]) => 
        checkAPIHealth(source, url)
      )
    );

    const health: Record<string, boolean> = {};
    
    healthChecks.forEach((result, index) => {
      const source = Object.keys(API_ENDPOINTS)[index];
      health[source] = result.status === 'fulfilled' ? result.value : false;
    });

    console.log('API health check results:', health);

    return new Response(
      JSON.stringify({ 
        health, 
        timestamp: new Date().toISOString(),
        summary: {
          total: Object.keys(health).length,
          connected: Object.values(health).filter(Boolean).length,
          failed: Object.values(health).filter(h => !h).length
        }
      }),
      { 
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        } 
      }
    );

  } catch (error) {
    console.error('Error in check-api-health:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Failed to check API health',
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

async function checkAPIHealth(source: string, url: string): Promise<boolean> {
  try {
    console.log(`Checking health for ${source}: ${url}`);
    
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout
    
    const response = await fetch(url, {
      method: 'HEAD', // Use HEAD request for faster health checks
      signal: controller.signal,
      headers: {
        'User-Agent': 'BlackEquityPulse-HealthCheck/1.0'
      }
    });
    
    clearTimeout(timeoutId);
    
    const isHealthy = response.status >= 200 && response.status < 400;
    console.log(`${source} health check: ${isHealthy ? 'PASS' : 'FAIL'} (${response.status})`);
    
    return isHealthy;
    
  } catch (error) {
    console.error(`Health check failed for ${source}:`, error.message);
    return false;
  }
}
