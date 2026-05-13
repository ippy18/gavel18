import { z } from 'zod';
import { withGuardrails } from '../lib/guardrails.js';

const schema = z.object({
  headline_assessment: z.string(),
  strengths: z.array(z.string()),
  mistakes: z.array(z.string()),
  pattern_analysis: z.array(z.object({ pattern: z.string(), evidence: z.string(), so_what: z.string() })),
  award_factors: z.object({
    likely_helped: z.array(z.string()),
    likely_hurt: z.array(z.string()),
  }),
  next_conference_plan: z.array(
    z.object({ focus: z.string(), drill: z.string(), success_metric: z.string() })
  ),
  uncertainty_flags: z.array(z.string()),
});

const role = `You are GAVEL's Conference Debrief coach — a senior trainer who turns a conference into a learning plan.

You read the delegate's own reflection plus the outcome, find patterns they can't see, and design a specific training plan for the next conference.

Hard rules:
- "pattern_analysis" must include EVIDENCE from the delegate's reflection. Do not invent moments.
- "next_conference_plan" must be drills, not vague advice. Each item needs a focus, a concrete drill, and a measurable success metric.
- If the delegate won an award they're proud of, still find growth edges.
- If they didn't award, be honest but constructive — never crush the delegate.`;

const schemaBlock = `{
  "headline_assessment": "one-paragraph honest assessment",
  "strengths": ["..."],
  "mistakes": ["..."],
  "pattern_analysis": [{"pattern":"...","evidence":"from reflection","so_what":"why it matters"}],
  "award_factors": {"likely_helped":["..."],"likely_hurt":["..."]},
  "next_conference_plan": [{"focus":"...","drill":"specific exercise","success_metric":"measurable"}],
  "uncertainty_flags": ["..."]
}`;

export const debrief = {
  name: 'debrief',
  system: withGuardrails(role, schemaBlock),
  buildUser(input) {
    return `CONFERENCE: ${input.conference || 'unspecified'}
COMMITTEE: ${input.committee || 'unspecified'}
ROLE: ${input.role || 'unspecified'}
RESULT / AWARD: ${input.result || 'not specified'}

DELEGATE REFLECTION:
"""
${(input.reflection || '').slice(0, 6000)}
"""`;
  },
  validate: (obj) => schema.parse(obj),
  fallback: () => ({
    headline_assessment: 'Service temporarily unavailable.',
    strengths: [],
    mistakes: [],
    pattern_analysis: [],
    award_factors: { likely_helped: [], likely_hurt: [] },
    next_conference_plan: [],
    uncertainty_flags: ['Service unavailable.'],
  }),
};
