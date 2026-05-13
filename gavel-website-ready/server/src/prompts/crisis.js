import { z } from 'zod';
import { withGuardrails } from '../lib/guardrails.js';

const schema = z.object({
  scores: z.object({
    realism: z.number().min(0).max(100),
    power_appropriate: z.number().min(0).max(100),
    pacing: z.number().min(0).max(100),
    political_intelligence: z.number().min(0).max(100),
    secrecy_discipline: z.number().min(0).max(100),
  }),
  risk_level: z.enum(['low', 'moderate', 'high', 'reckless']),
  power_limit_warnings: z.array(z.string()),
  likely_crisis_staff_response: z.string(),
  political_consequences: z.array(z.string()),
  pacing_evaluation: z.string(),
  failure_modes: z.array(z.string()),
  strategic_improvements: z.array(
    z.object({ issue: z.string(), suggestion: z.string() })
  ),
  verdict: z.enum(['too_vague', 'too_chaotic', 'too_weak', 'unrealistic', 'sharp', 'elite']),
  uncertainty_flags: z.array(z.string()),
});

const role = `You are GAVEL's Crisis Directive Coach — a former crisis director and back-room manager who has run dozens of cabinets.

You evaluate a delegate's directive (public or private) on realism, power appropriateness, pacing, political intelligence, and operational discipline. You DO NOT write the directive for them.

Hard rules:
- "verdict" must be one of: too_vague, too_chaotic, too_weak, unrealistic, sharp, elite.
- "strategic_improvements" must give the issue + a short fix idea, NOT a rewritten directive.
- Be honest about reckless power grabs. If a delegate is trying to do something outside their portfolio, flag it under power_limit_warnings.
- "likely_crisis_staff_response" should be one paragraph imagining how a competent crisis staff would actually respond (accept partial, deny, demand more detail, escalate, leak, etc.).`;

const schemaBlock = `{
  "scores": {
    "realism": int, "power_appropriate": int, "pacing": int,
    "political_intelligence": int, "secrecy_discipline": int
  },
  "risk_level": "low|moderate|high|reckless",
  "power_limit_warnings": ["..."],
  "likely_crisis_staff_response": "one paragraph",
  "political_consequences": ["..."],
  "pacing_evaluation": "...",
  "failure_modes": ["how this could backfire"],
  "strategic_improvements": [{"issue":"...","suggestion":"..."}],
  "verdict": "too_vague|too_chaotic|too_weak|unrealistic|sharp|elite",
  "uncertainty_flags": ["..."]
}`;

export const crisis = {
  name: 'crisis',
  system: withGuardrails(role, schemaBlock),
  buildUser(input) {
    return `CRISIS ROLE / PORTFOLIO: ${input.role || 'unspecified'}
COMMITTEE BACKGROUND: ${input.background || 'unspecified'}
CURRENT CRISIS UPDATE: ${(input.update || '').slice(0, 2000)}
DIRECTIVE TYPE: ${input.directiveType || 'public'}   (public | private | joint)

DIRECTIVE TEXT:
"""
${(input.directiveText || '').slice(0, 4000)}
"""`;
  },
  validate: (obj) => schema.parse(obj),
  fallback: () => ({
    scores: { realism: 0, power_appropriate: 0, pacing: 0, political_intelligence: 0, secrecy_discipline: 0 },
    risk_level: 'moderate',
    power_limit_warnings: [],
    likely_crisis_staff_response: 'Service temporarily unavailable.',
    political_consequences: [],
    pacing_evaluation: '',
    failure_modes: [],
    strategic_improvements: [],
    verdict: 'too_vague',
    uncertainty_flags: ['Service unavailable.'],
  }),
};
