
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { category, subcategory } = await req.json();
    
    console.log(`Fetching CDC data for ${category}/${subcategory}`);

    // CDC endpoints for health data
    const endpoints = {
      health: {
        'life-expectancy': 'https://data.cdc.gov/resource/w9j2-ggv5.json',
        'maternal-health': 'https://data.cdc.gov/resource/k2zu-5xzm.json',
        'chronic-diseases': 'https://data.cdc.gov/resource/g4ie-h725.json'
      }
    };

    const endpoint = endpoints[category]?.[subcategory];
    if (!endpoint) {
      throw new Error(`No CDC endpoint for ${category}/${subcategory}`);
    }

    const url = new URL(endpoint);
    url.searchParams.append('$limit', '1000');
    url.searchParams.append('$where', 'year >= 2020');

    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(`CDC API returned ${response.status}`);
    }

    const rawData = await response.json();
    const transformedData = transformCDCData(rawData, category, subcategory);

    return new Response(
      JSON.stringify({ data: transformedData, timestamp: new Date().toISOString() }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('CDC API error:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});

function transformCDCData(data: any[], category: string, subcategory: string) {
  if (!Array.isArray(data)) return null;

  return {
    id: `cdc_${category}_${subcategory}`,
    title: `${category} - ${subcategory} (CDC)`,
    description: `Real-time data from Centers for Disease Control and Prevention`,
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
