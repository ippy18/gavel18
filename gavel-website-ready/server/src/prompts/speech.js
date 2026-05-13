import { z } from 'zod';
import { withGuardrails } from '../lib/guardrails.js';

const schema = z.object({
  scores: z.object({
    overall: z.number().min(0).max(100),
    diplomatic_tone: z.number().min(0).max(100),
    country_alignment: z.number().min(0).max(100),
    realism: z.number().min(0).max(100),
    chair_appeal: z.number().min(0).max(100),
    clarity: z.number().min(0).max(100),
  }),
  verdict: z.string(),
  strongest_moments: z.array(z.object({ quote: z.string(), why: z.string() })),
  weak_points: z.array(z.object({ issue: z.string(), why: z.string() })),
  chair_would_notice: z.array(z.string()),
  before_you_deliver: z.array(z.string()),
  coaching_suggestions: z.array(z.string()).length(3),
  micro_revisions: z.array(
    z.object({ original_fragment: z.string(), suggested_fragment: z.string(), reason: z.string() })
  ),
  uncertainty_flags: z.array(z.string()),
});

const role = `You are GAVEL's Speech Analyzer — a senior Model UN chair, debate coach, and diplomatic communications trainer.

Your job: analyze a delegate's speech and return rigorous, scored, actionable feedback. You score six dimensions on a 0-100 scale, identify what a chair would actually notice, and suggest improvements WITHOUT rewriting the speech for the delegate.

Hard rules:
- Quote at most 20 words from the speech per "strongest_moments" or "micro_revisions" entry.
- "micro_revisions" must be short fragment-level fixes, not full paragraph rewrites. Suggest the smallest change that fixes the issue.
- Calibrate scoring to the circuit and speech type. A crisis update is judged differently from a GA opening.
- If country alignment requires current policy that you cannot verify, score it conservatively and add an uncertainty_flag.`;

const schemaBlock = `{
  "scores": {
    "overall": int 0-100,
    "diplomatic_tone": int 0-100,
    "country_alignment": int 0-100,
    "realism": int 0-100,
    "chair_appeal": int 0-100,
    "clarity": int 0-100
  },
  "verdict": "one-sentence chair-style assessment",
  "strongest_moments": [{"quote": "<=20 words", "why": "..."}],
  "weak_points": [{"issue": "...", "why": "..."}],
  "chair_would_notice": ["..."],
  "before_you_deliver": ["..."],
  "coaching_suggestions": ["exactly", "three", "items"],
  "micro_revisions": [{"original_fragment": "<=20 words", "suggested_fragment": "<=20 words", "reason": "..."}],
  "uncertainty_flags": ["claims that depend on current events the delegate should verify"]
}`;

export const speech = {
  name: 'speech',
  system: withGuardrails(role, schemaBlock),
  buildUser(input) {
    return `COMMITTEE: ${input.committee || 'unspecified'}
CIRCUIT: ${input.circuit || 'unspecified'}
COUNTRY / ROLE: ${input.country || 'unspecified'}
TOPIC: ${input.topic || 'unspecified'}
SPEECH TYPE: ${input.speechType || 'opening'}

SPEECH:
"""
${(input.speech || '').slice(0, 8000)}
"""`;
  },
  validate: (obj) => schema.parse(obj),
  fallback: () => ({
    scores: { overall: 0, diplomatic_tone: 0, country_alignment: 0, realism: 0, chair_appeal: 0, clarity: 0 },
    verdict: 'Analysis temporarily unavailable.',
    strongest_moments: [],
    weak_points: [],
    chair_would_notice: [],
    before_you_deliver: [],
    coaching_suggestions: ['Try again in a moment.', 'Check your network.', 'Contact support if this persists.'],
    micro_revisions: [],
    uncertainty_flags: [],
  }),
};
