import express from 'express';
import { callJSON } from '../lib/ai.js';

import { speech } from '../prompts/speech.js';
import { intel } from '../prompts/intel.js';
import { bloc } from '../prompts/bloc.js';
import { chair } from '../prompts/chair.js';
import { resolution } from '../prompts/resolution.js';
import { crisis } from '../prompts/crisis.js';
import { research } from '../prompts/research.js';
import { debrief } from '../prompts/debrief.js';
import { context } from '../prompts/context.js';
import { motion } from '../prompts/motion.js';
import { poi } from '../prompts/poi.js';
import { awards } from '../prompts/awards.js';

const router = express.Router();

const TOOLS = {
  speech,
  intel,
  bloc,
  chair,
  resolution,
  crisis,
  research,
  debrief,
  context,
  motion,
  poi,
  awards,
};

router.get('/', (_req, res) => {
  res.json({ ok: true, tools: Object.keys(TOOLS) });
});

router.post('/:tool', async (req, res) => {
  const tool = TOOLS[req.params.tool];
  if (!tool) return res.status(404).json({ ok: false, error: `Unknown tool: ${req.params.tool}` });

  const input = req.body || {};

  // Light input sanitation: cap any string at 12k chars.
  const safe = JSON.parse(
    JSON.stringify(input, (_k, v) => (typeof v === 'string' ? v.slice(0, 12000) : v))
  );

  try {
    let parsed;
    try {
      const raw = await callJSON({
        system: tool.system,
        user: tool.buildUser(safe),
        schemaName: tool.name,
      });
      parsed = tool.validate(raw);
    } catch (firstErr) {
      // One repair attempt: ask the model again, more forceful.
      try {
        const raw2 = await callJSON({
          system:
            tool.system +
            '\n\nYour previous response failed schema validation. Return ONLY valid JSON matching the schema. No prose.',
          user: tool.buildUser(safe),
          schemaName: tool.name,
        });
        parsed = tool.validate(raw2);
      } catch {
        // eslint-disable-next-line no-console
        console.error(`[${tool.name}] failed twice:`, firstErr.message);
        return res.json({ ok: true, data: tool.fallback(), degraded: true, reason: 'Model output invalid; showing fallback.' });
      }
    }
    res.json({ ok: true, data: parsed });
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error(`[${tool.name}] error:`, err);
    res.json({ ok: true, data: tool.fallback(), degraded: true, reason: err.message });
  }
});

export default router;
