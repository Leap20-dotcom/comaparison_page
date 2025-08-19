// app/api/get-breakeven-source/route.js

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const { setCache, getCache } = require('../cache');

const PROMPT = `You are a financial analyst specializing in studying abroad return on investment (ROI) calculations for international students.

Given the following university name, provide detailed break-even analysis information including:

1. Total Cost of Education - complete cost including tuition, living expenses, accommodation, etc.
2. Average Starting Salary - typical first-year salary for graduates
3. Break-even Timeline - how many years it takes to recover the investment
4. 5-Year Financial Projection - expected earnings and career progression over 5 years
5. ROI Percentage - return on investment percentage after 5 years
6. Cost Comparison - how this compares to similar programs/universities
7. Financial Benefits - long-term career and earning advantages
8. Risk Factors - potential financial risks to consider

Instructions:
- If exact data for this university is not available, provide the best possible estimate based on similar universities in the same country or region.
- Never return "N/A", "not available", or "no data". Always provide a best-effort estimate.
- Include specific numbers and timeframes where possible.
- Consider both local and international career opportunities.
- Return all information in a structured format with clear sections.
- Keep the response under 400 words.

University: [NAME]`;

export async function POST(req) {
  try {
    const body = await req.json();
    const college = body.college;

    // Use college name as cache key
    const cacheKey = `breakeven:${college}`;
    const cached = getCache(cacheKey);
    if (cached) {
      return new Response(JSON.stringify({ source: cached }), { 
        status: 200, 
        headers: { 'Content-Type': 'application/json' } 
      });
    }

    if (!college || typeof college !== 'string') {
      return new Response(JSON.stringify({
        error: 'Missing college name',
        details: 'Please provide a college name in the body.'
      }), { status: 400, headers: { 'Content-Type': 'application/json' } });
    }

    if (!OPENAI_API_KEY) {
      return new Response(JSON.stringify({
        error: 'Missing OpenAI API key',
        details: 'Make sure OPENAI_API_KEY is defined in your environment variables.'
      }), { status: 500, headers: { 'Content-Type': 'application/json' } });
    }

    // Fill in the prompt with college name
    const prompt = PROMPT.replace('[NAME]', college);

    const apiUrl = 'https://api.openai.com/v1/chat/completions';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o',
        messages: [
          { role: 'system', content: 'You are a financial analyst specializing in education ROI calculations.' },
          { role: 'user', content: prompt },
        ],
        max_tokens: 600,
        temperature: 0.2,
      }),
      signal: controller.signal
    });

    clearTimeout(timeout);

    if (!response.ok) {
      const errorText = await response.text();
      return new Response(JSON.stringify({
        error: `OpenAI API request failed with status ${response.status}`,
        details: errorText
      }), { status: response.status, headers: { 'Content-Type': 'application/json' } });
    }

    const data = await response.json();
    const resultText = data?.choices?.[0]?.message?.content;

    if (resultText) {
      // Cache for 1 hour
      setCache(cacheKey, resultText, 60 * 60 * 1000);
      return new Response(JSON.stringify({
        source: resultText
      }), { status: 200, headers: { 'Content-Type': 'application/json' } });
    } else {
      return new Response(JSON.stringify({
        error: 'No valid response from OpenAI API',
        details: data
      }), { status: 500, headers: { 'Content-Type': 'application/json' } });
    }

  } catch (err) {
    console.error('Error in get-breakeven-source:', err);
    return new Response(JSON.stringify({
      error: 'Internal server error',
      details: err.name === 'AbortError' ? 'Request timed out after 30s' : String(err)
    }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}
