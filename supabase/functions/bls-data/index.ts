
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
    const apiKey = Deno.env.get('BLS_API_KEY');

    console.log(`Fetching BLS data for ${category}/${subcategory}`);

    // BLS series IDs for different categories
    const seriesIds = {
      employment: {
        'unemployment-rates': ['LNS14000003', 'LNS14000006'], // Black and White unemployment
        'wage-disparities': ['CES0500000003', 'CES0500000008']
      },
      income: {
        'wage-growth': ['CES0500000003', 'CES0500000008']
      }
    };

    const series = seriesIds[category]?.[subcategory];
    if (!series) {
      throw new Error(`No BLS series for ${category}/${subcategory}`);
    }

    const requestBody = {
      seriesid: series,
      startyear: "2020",
      endyear: "2023",
      registrationkey: apiKey
    };

    const response = await fetch('https://api.bls.gov/publicAPI/v2/timeseries/data/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      throw new Error(`BLS API returned ${response.status}`);
    }

    const rawData = await response.json();
    const transformedData = transformBLSData(rawData, category, subcategory);

    return new Response(
      JSON.stringify({ data: transformedData, timestamp: new Date().toISOString() }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('BLS API error:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});

function transformBLSData(data: any, category: string, subcategory: string) {
  if (!data.Results || !data.Results.series || data.Results.series.length === 0) return null;

  const series = data.Results.series[0];
  if (!series.data) return null;

  return {
    id: `bls_${category}_${subcategory}`,
    title: `${category} - ${subcategory} (Bureau of Labor Statistics)`,
    description: `Real-time data from Bureau of Labor Statistics`,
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
