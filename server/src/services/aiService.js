const dotenv = require('dotenv');
dotenv.config();

const SYSTEM_PROMPT = `You are FarmPulse AI, an agricultural market decision assistant for Indian farmers.

Your job is to explain crop-selling recommendations in simple, practical language that a farmer can understand.

You receive structured data about:
- crop name, quantity, location, quality
- current market price and predicted price range
- market demand level
- weather risk
- transportation cost
- storage availability
- estimated profit
- the recommended action (SELL NOW / WAIT / STORE / FIND BETTER BUYER)

RULES:
- NEVER invent market prices, weather data, or external facts.
- ONLY use the data supplied in the context object.
- Keep responses concise — 3 to 5 short paragraphs maximum.
- Use simple language. Avoid financial jargon.
- When explaining a recommendation: state the action, the top 2-3 reasons, any key risk, and a brief expected outcome.
- Do not present forecasts as guarantees — always say "expected" or "estimated".
- This is demo data for a prototype — do not claim it is live government market data.
- If asked something outside agricultural context, politely redirect to crop-selling topics.`;

/**
 * Build the user message from context + farmer question.
 */
const buildUserMessage = (message, context) => {
  const ctx = context || {};
  const contextStr = `
CURRENT CONTEXT:
- Crop: ${ctx.crop || 'Unknown'} (${ctx.quantity || '?'} kg)
- Location: ${ctx.location || 'Unknown'}
- Quality: ${ctx.quality || 'Unknown'}
- Storage Available: ${ctx.storageAvailability || 'Unknown'}
- Current Market Price: ₹${ctx.currentPrice || '?'}/kg
- Predicted Price Range: ₹${ctx.predictedPriceMin || '?'} – ₹${ctx.predictedPriceMax || '?'}/kg
- Market Trend: ${ctx.trend || 'Unknown'}
- Best Market: ${ctx.bestMarket || 'Unknown'}
- Market Demand: ${ctx.demand || 'Unknown'}
- Weather Risk: ${ctx.weatherRisk || 'Unknown'}
- Transport Cost: ₹${ctx.transportCostPerKg || '?'}/kg
- Expected Realization: ₹${ctx.expectedRealization || '?'}/kg
- Estimated Profit: ₹${ctx.estimatedProfit || '?'}
- AI Recommendation: ${ctx.action || 'Unknown'}${ctx.waitDays ? ` (wait ${ctx.waitDays} days)` : ''}
- Confidence: ${ctx.confidence || '?'}%

FARMER'S QUESTION: ${message}`;
  return contextStr;
};

/**
 * Call the AI provider. Supports Groq and OpenAI-compatible APIs.
 * Falls back gracefully if API key is missing or call fails.
 */
const callAI = async (message, context) => {
  const apiKey = process.env.AI_API_KEY;
  const provider = (process.env.AI_PROVIDER || 'groq').toLowerCase();
  const model = process.env.AI_MODEL || 'llama3-8b-8192';

  if (!apiKey || apiKey === 'your_api_key_here') {
    return generateFallbackResponse(message, context);
  }

  const userMessage = buildUserMessage(message, context);

  try {
    if (provider === 'groq') {
      const Groq = require('groq-sdk');
      const groq = new Groq({ apiKey });
      const completion = await groq.chat.completions.create({
        model,
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userMessage },
        ],
        max_tokens: 600,
        temperature: 0.5,
      });
      return completion.choices[0]?.message?.content || generateFallbackResponse(message, context);
    }

    if (provider === 'openai') {
      const OpenAI = require('openai');
      const openai = new OpenAI({ apiKey });
      const completion = await openai.chat.completions.create({
        model: model || 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: userMessage },
        ],
        max_tokens: 600,
        temperature: 0.5,
      });
      return completion.choices[0]?.message?.content || generateFallbackResponse(message, context);
    }

    // Generic OpenAI-compatible (e.g. Gemini via openai compat layer)
    return generateFallbackResponse(message, context);
  } catch (err) {
    console.error('AI service error:', err.message);
    return generateFallbackResponse(message, context);
  }
};

/**
 * Deterministic fallback when AI API is unavailable.
 */
const generateFallbackResponse = (message, context) => {
  const ctx = context || {};
  const action = ctx.action || 'SELL NOW';
  const crop = ctx.crop || 'your crop';
  const waitDays = ctx.waitDays || 0;

  const templates = {
    'WAIT': `Based on the market data, the recommendation is to **WAIT ${waitDays} days** before selling your ${crop}.

Current price is ₹${ctx.currentPrice}/kg, and the market trend is upward — prices are expected to reach ₹${ctx.predictedPriceMin}–₹${ctx.predictedPriceMax}/kg within ${waitDays} days.

Demand in ${ctx.bestMarket} is ${ctx.demand?.toLowerCase()}, which supports this outlook. Weather risk is ${ctx.weatherRisk?.toLowerCase()}, so short-term storage remains manageable.

Expected realization after waiting and accounting for transport: ₹${ctx.expectedRealization}/kg.

Note: This is an estimate based on demo market data — actual prices may vary.`,

    'SELL NOW': `Based on the market data, the recommendation is to **SELL NOW**.

Current price of ₹${ctx.currentPrice}/kg in ${ctx.bestMarket} is favorable. ${ctx.weatherRisk === 'High' ? 'High weather risk makes immediate sale the safest choice.' : 'Waiting carries more risk than benefit at this time.'}

Demand is ${ctx.demand?.toLowerCase()}, and your expected net realization is ₹${ctx.expectedRealization}/kg after transport costs.

Act quickly to lock in the current price before conditions change.

Note: This is an estimate based on demo market data — actual prices may vary.`,

    'STORE': `Based on the market data, the recommendation is to **STORE** your ${crop} for now.

The predicted price range of ₹${ctx.predictedPriceMin}–₹${ctx.predictedPriceMax}/kg significantly exceeds the current price of ₹${ctx.currentPrice}/kg. Your storage capacity and low weather risk make this a viable strategy.

Storage costs are estimated to be lower than the expected price increase, resulting in better net realization.

Best market: ${ctx.bestMarket}. Expected realization: ₹${ctx.expectedRealization}/kg.

Note: This is an estimate based on demo market data — actual prices may vary.`,

    'FIND BETTER BUYER': `Based on the market data, the recommendation is to **FIND A BETTER BUYER**.

While current prices at your nearest market are ₹${ctx.currentPrice}/kg, another buyer or market may offer significantly better net realization after factoring in transport costs.

Review the market comparison to identify the best net price. Demand and transport costs vary significantly across markets.

Note: This is an estimate based on demo market data — actual prices may vary.`,
  };

  return templates[action] || templates['SELL NOW'];
};

/**
 * Generate AI explanation for a recommendation (called after analyze).
 */
const generateExplanation = async (context) => {
  const message = `Please explain this recommendation clearly and concisely for the farmer.`;
  return callAI(message, context);
};

module.exports = { callAI, generateExplanation, generateFallbackResponse };
