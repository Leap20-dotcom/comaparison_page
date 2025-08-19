// app/api/get-avg-package-source/route.js

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const { setCache, getCache } = require('../cache');

const PROMPT = `You are a study abroad data expert specializing in analyzing university placement and salary data for international students.

Given the following university name, country, and city (if available), return detailed information about:

1. Average Package/Starting Salary - the typical starting salary for recent graduates from this university
2. Salary Range - minimum to maximum starting salary range
3. Top Recruiting Companies - list of major companies that recruit from this university
4. Popular Job Roles - common job titles/roles that graduates get placed in
5. Industry Distribution - breakdown of which industries graduates typically enter
6. Employment Rate - percentage of graduates who get placed within 6-12 months
7. Geographic Distribution - where graduates typically get jobs (local vs international)

Instructions:
- If exact data for this university is not available, provide the best possible estimate based on similar universities in the same country, city, or region, or typical values for institutions of this type.
- Never return "N/A", "not available", or "no data". Always provide a best-effort estimate or typical value.
- Return all information in a structured format with clear bullet points.
- Include currency information (local currency and USD equivalent if different).
- Keep the response under 400 words.

University: [NAME]`;

export async function POST(req) {
  try {
    const body = await req.json();
    const college = body.college;
    const country = body.country || "";
    const city = body.city || "";

    // Use college name as cache key
    const cacheKey = `avg-package:${college}`;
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

    // Fill in the prompt with available details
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
          { role: 'system', content: 'You are a helpful assistant specializing in university placement data.' },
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
    console.error('Error in get-avg-package-source:', err);
    return new Response(JSON.stringify({
      error: 'Internal server error',
      details: err.name === 'AbortError' ? 'Request timed out after 30s' : String(err)
    }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}
