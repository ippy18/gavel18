// Provider-agnostic AI client. Set AI_PROVIDER=openai | anthropic.
// Both providers are called with `fetch` so we don't pull SDKs.

const PROVIDER = (process.env.AI_PROVIDER || 'openai').toLowerCase();

const OPENAI_MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';
const ANTHROPIC_MODEL = process.env.ANTHROPIC_MODEL || 'claude-3-5-sonnet-latest';

/**
 * Calls the configured LLM and returns parsed JSON.
 * @param {{system: string, user: string, schemaName?: string}} args
 * @returns {Promise<object>}
 */
export async function callJSON({ system, user, schemaName = 'ToolOutput' }) {
  const reinforced = `${system}

CRITICAL: Respond with ONLY a single valid JSON object matching the ${schemaName} schema described above. No prose, no markdown fences, no preamble.`;

  let raw;
  if (PROVIDER === 'anthropic') {
    raw = await callAnthropic(reinforced, user);
  } else {
    raw = await callOpenAI(reinforced, user);
  }

  return safeParse(raw);
}

async function callOpenAI(system, user) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) throw new Error('OPENAI_API_KEY not set');

  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      temperature: 0.4,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user },
      ],
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`OpenAI error ${res.status}: ${text.slice(0, 400)}`);
  }
  const data = await res.json();
  return data.choices?.[0]?.message?.content || '';
}

async function callAnthropic(system, user) {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) throw new Error('ANTHROPIC_API_KEY not set');

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: ANTHROPIC_MODEL,
      max_tokens: 2000,
      temperature: 0.4,
      system,
      messages: [{ role: 'user', content: user }],
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Anthropic error ${res.status}: ${text.slice(0, 400)}`);
  }
  const data = await res.json();
  const block = (data.content || []).find((b) => b.type === 'text');
  return block?.text || '';
}

function safeParse(raw) {
  if (!raw) throw new Error('Empty model response');
  // strip markdown fences if model added them despite instructions
  const cleaned = raw
    .trim()
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim();
  try {
    return JSON.parse(cleaned);
  } catch {
    // last-ditch: find first { ... } block
    const m = cleaned.match(/\{[\s\S]*\}$/);
    if (m) return JSON.parse(m[0]);
    throw new Error('Model returned non-JSON output');
  }
}
