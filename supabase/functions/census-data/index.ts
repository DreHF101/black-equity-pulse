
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
    const apiKey = Deno.env.get('CENSUS_API_KEY');

    if (!apiKey) {
      throw new Error('Census API key not configured');
    }

    console.log(`Fetching Census data for ${category}/${subcategory}`);

    // Demographics data endpoints
    const endpoints = {
      demographics: {
        population: {
          url: 'https://api.census.gov/data/2022/acs/acs1',
          params: {
            get: 'B01001_001E,B01001_002E,B01001_026E,NAME',
            for: 'state:*',
            key: apiKey
          }
        },
        'age-distribution': {
          url: 'https://api.census.gov/data/2022/acs/acs1',
          params: {
            get: 'B01001_003E,B01001_004E,B01001_005E,B01001_006E,NAME',
            for: 'state:*',
            key: apiKey
          }
        }
      },
      housing: {
        homeownership: {
          url: 'https://api.census.gov/data/2022/acs/acs1',
          params: {
            get: 'B25003_001E,B25003_002E,B25003_003E,NAME',
            for: 'state:*',
            key: apiKey
          }
        }
      },
      income: {
        'income-inequality': {
          url: 'https://api.census.gov/data/2022/acs/acs1',
          params: {
            get: 'B19013_001E,B19013A_001E,B19013B_001E,NAME',
            for: 'state:*',
            key: apiKey
          }
        }
      }
    };

    const endpoint = endpoints[category]?.[subcategory];
    if (!endpoint) {
      throw new Error(`No Census endpoint for ${category}/${subcategory}`);
    }

    const url = new URL(endpoint.url);
    Object.entries(endpoint.params).forEach(([key, value]) => {
      url.searchParams.append(key, String(value));
    });

    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(`Census API returned ${response.status}`);
    }

    const rawData = await response.json();
    const transformedData = transformCensusData(rawData, category, subcategory);

    return new Response(
      JSON.stringify({ data: transformedData, timestamp: new Date().toISOString() }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Census API error:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      }
    );
  }
});

function transformCensusData(data: any[], category: string, subcategory: string) {
  if (!Array.isArray(data) || data.length < 2) return null;

  const headers = data[0];
  const rows = data.slice(1);

  return {
    id: `census_${category}_${subcategory}`,
    title: `${category} - ${subcategory} (Census Bureau)`,
    description: `Real-time data from U.S. Census Bureau`,
    type: 'bar',
    data: {
      labels: rows.map(row => row[headers.indexOf('NAME')] || `State ${row.length - 1}`).slice(0, 10),
      datasets: [{
        name: 'Population',
        data: rows.map(row => parseInt(row[0]) || 0).slice(0, 10)
      }]
    }
  };
}
