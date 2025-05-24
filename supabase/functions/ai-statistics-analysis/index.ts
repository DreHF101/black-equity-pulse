
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface AnalysisRequest {
  chartData: any;
  provider: 'openai' | 'anthropic' | 'grok' | 'deepseek';
  analysisType: 'explanation' | 'insights' | 'predictions' | 'comparisons';
  category: string;
  subcategory: string;
}

const getAIAnalysis = async (request: AnalysisRequest) => {
  const { chartData, provider, analysisType, category, subcategory } = request;
  
  const prompt = generatePrompt(chartData, analysisType, category, subcategory);
  
  switch (provider) {
    case 'openai':
      return await getOpenAIAnalysis(prompt);
    case 'anthropic':
      return await getAnthropicAnalysis(prompt);
    case 'grok':
      return await getGrokAnalysis(prompt);
    case 'deepseek':
      return await getDeepSeekAnalysis(prompt);
    default:
      throw new Error(`Unsupported AI provider: ${provider}`);
  }
};

const generatePrompt = (chartData: any, analysisType: string, category: string, subcategory: string) => {
  const dataContext = `
Chart Title: ${chartData.title}
Category: ${category}
Subcategory: ${subcategory}
Data: ${JSON.stringify(chartData.data, null, 2)}
Description: ${chartData.description}
`;

  const prompts = {
    explanation: `Analyze this statistical data about Black community demographics and provide a clear, educational explanation. Focus on what the numbers mean in real-world terms and their significance for understanding racial disparities.

${dataContext}

Provide:
1. What this data shows in plain language
2. Key takeaways and what makes this significant
3. Historical context if relevant
4. Implications for policy or social understanding

Keep the tone informative, respectful, and focused on education.`,

    insights: `Provide deep insights and analysis of this Black community statistical data. Look for patterns, correlations, and meaningful interpretations.

${dataContext}

Analyze:
1. Hidden patterns or trends in the data
2. Correlations with other social factors
3. Root causes behind the statistics
4. Systemic factors that may influence these numbers
5. Progress or regression over time (if temporal data exists)

Be analytical but accessible, focusing on actionable insights.`,

    predictions: `Based on this statistical data about Black community demographics, provide thoughtful predictions and trend analysis.

${dataContext}

Predict:
1. Likely future trends based on current data
2. Factors that could improve or worsen these statistics
3. Policy interventions that might impact these numbers
4. Timeframe for potential changes
5. External factors that could influence future outcomes

Base predictions on data patterns and known social/economic factors.`,

    comparisons: `Compare and contextualize this Black community statistical data with broader demographic trends and historical context.

${dataContext}

Compare:
1. How these numbers compare to other demographic groups
2. Historical comparison - how things have changed over time
3. Geographic variations if applicable
4. International comparisons where relevant
5. Benchmark against national averages or goals

Provide context that helps understand the relative position and progress.`
  };

  return prompts[analysisType as keyof typeof prompts];
};

const getOpenAIAnalysis = async (prompt: string) => {
  const apiKey = Deno.env.get('OPENAI_API_KEY');
  
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: 'You are an expert data analyst specializing in demographic statistics and social equity research. Provide thoughtful, accurate, and educational analysis of statistical data related to racial demographics and social issues.'
        },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 1000,
    }),
  });

  const data = await response.json();
  return {
    provider: 'OpenAI GPT-4',
    analysis: data.choices[0].message.content,
    confidence: 'high'
  };
};

const getAnthropicAnalysis = async (prompt: string) => {
  const apiKey = Deno.env.get('ANTHROPIC_API_KEY');
  
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'x-api-key': apiKey,
      'Content-Type': 'application/json',
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1000,
      messages: [
        {
          role: 'user',
          content: `You are an expert sociologist and data analyst. ${prompt}`
        }
      ]
    }),
  });

  const data = await response.json();
  return {
    provider: 'Anthropic Claude',
    analysis: data.content[0].text,
    confidence: 'high'
  };
};

const getGrokAnalysis = async (prompt: string) => {
  const apiKey = Deno.env.get('GROK_API_KEY');
  
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'llama-3.1-8b-instant',
      messages: [
        {
          role: 'system',
          content: 'You are a statistical analyst with expertise in demographic research and social justice data analysis.'
        },
        { role: 'user', content: prompt }
      ],
      temperature: 0.6,
      max_tokens: 1000,
    }),
  });

  const data = await response.json();
  return {
    provider: 'Grok (Groq)',
    analysis: data.choices[0].message.content,
    confidence: 'medium'
  };
};

const getDeepSeekAnalysis = async (prompt: string) => {
  const apiKey = Deno.env.get('DEEPSEEK_API_KEY');
  
  const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages: [
        {
          role: 'system',
          content: 'You are an expert in statistical analysis and demographic research with deep knowledge of social equity issues.'
        },
        { role: 'user', content: prompt }
      ],
      temperature: 0.7,
      max_tokens: 1000,
    }),
  });

  const data = await response.json();
  return {
    provider: 'DeepSeek',
    analysis: data.choices[0].message.content,
    confidence: 'medium'
  };
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const analysisRequest: AnalysisRequest = await req.json();
    
    console.log('AI Analysis Request:', {
      provider: analysisRequest.provider,
      analysisType: analysisRequest.analysisType,
      category: analysisRequest.category,
      subcategory: analysisRequest.subcategory
    });

    const analysis = await getAIAnalysis(analysisRequest);

    return new Response(JSON.stringify({
      success: true,
      data: analysis,
      timestamp: new Date().toISOString()
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('AI Analysis Error:', error);
    
    return new Response(JSON.stringify({
      success: false,
      error: error.message,
      fallback: 'AI analysis temporarily unavailable. Displaying statistical data only.'
    }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
