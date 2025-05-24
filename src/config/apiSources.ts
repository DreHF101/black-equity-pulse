
// Configuration for all external data sources
export interface APISource {
  id: string;
  name: string;
  baseUrl: string;
  requiresAuth: boolean;
  keyType?: 'header' | 'query' | 'bearer';
  keyName?: string;
  rateLimit?: number; // requests per minute
  categories: string[];
  endpoints: APIEndpoint[];
}

export interface APIEndpoint {
  id: string;
  path: string;
  category: string;
  subcategory: string;
  description: string;
  parameters?: Record<string, string>;
  dataTransform?: string; // function name for data transformation
}

export const API_SOURCES: APISource[] = [
  {
    id: 'census',
    name: 'U.S. Census Bureau',
    baseUrl: 'https://api.census.gov/data',
    requiresAuth: true,
    keyType: 'query',
    keyName: 'key',
    rateLimit: 500,
    categories: ['demographics', 'housing', 'income', 'employment'],
    endpoints: [
      {
        id: 'acs_demographics',
        path: '/2022/acs/acs1',
        category: 'demographics',
        subcategory: 'population',
        description: 'American Community Survey demographic data',
        parameters: {
          get: 'B01001_001E,B25003_001E',
          for: 'state:*'
        }
      },
      {
        id: 'housing_data',
        path: '/2022/acs/acs1',
        category: 'housing',
        subcategory: 'homeownership',
        description: 'Housing and homeownership statistics',
        parameters: {
          get: 'B25003_002E,B25003_003E',
          for: 'state:*'
        }
      }
    ]
  },
  {
    id: 'cdc',
    name: 'Centers for Disease Control and Prevention',
    baseUrl: 'https://data.cdc.gov/resource',
    requiresAuth: false,
    categories: ['health'],
    endpoints: [
      {
        id: 'mortality_data',
        path: '/bi63-dtpu.json',
        category: 'health',
        subcategory: 'life-expectancy',
        description: 'Life expectancy and mortality data by race',
        parameters: {
          '$limit': '10000',
          '$where': 'year >= 2020'
        }
      }
    ]
  },
  {
    id: 'fbi',
    name: 'Federal Bureau of Investigation',
    baseUrl: 'https://api.fbi.gov',
    requiresAuth: true,
    keyType: 'header',
    keyName: 'X-API-Key',
    categories: ['crime'],
    endpoints: [
      {
        id: 'crime_stats',
        path: '/cde/arrest/national',
        category: 'crime',
        subcategory: 'arrests',
        description: 'National arrest statistics',
        parameters: {}
      }
    ]
  },
  {
    id: 'bjs',
    name: 'Bureau of Justice Statistics',
    baseUrl: 'https://bjs.ojp.usdoj.gov/api',
    requiresAuth: false,
    categories: ['crime'],
    endpoints: [
      {
        id: 'incarceration_rates',
        path: '/corrections/population',
        category: 'crime',
        subcategory: 'incarceration',
        description: 'Prison and jail population statistics',
        parameters: {}
      }
    ]
  },
  {
    id: 'hud',
    name: 'Department of Housing and Urban Development',
    baseUrl: 'https://www.huduser.gov/hudapi/public',
    requiresAuth: true,
    keyType: 'header',
    keyName: 'Authorization',
    categories: ['housing'],
    endpoints: [
      {
        id: 'fair_market_rents',
        path: '/fmr/listCounties',
        category: 'housing',
        subcategory: 'affordability',
        description: 'Fair Market Rents by county',
        parameters: {}
      }
    ]
  },
  {
    id: 'bls',
    name: 'Bureau of Labor Statistics',
    baseUrl: 'https://api.bls.gov/publicAPI/v2',
    requiresAuth: true,
    keyType: 'header',
    keyName: 'X-API-Key',
    categories: ['employment', 'income'],
    endpoints: [
      {
        id: 'unemployment_rates',
        path: '/timeseries/data',
        category: 'employment',
        subcategory: 'unemployment-rates',
        description: 'Unemployment rates by demographic',
        parameters: {
          'seriesid': 'LNS14000003,LNS14000006'
        }
      }
    ]
  }
];

export const getAPISourceById = (id: string): APISource | undefined => {
  return API_SOURCES.find(source => source.id === id);
};

export const getEndpointsByCategory = (category: string): APIEndpoint[] => {
  return API_SOURCES.flatMap(source => 
    source.endpoints.filter(endpoint => endpoint.category === category)
  );
};
