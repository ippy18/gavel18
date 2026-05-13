import { z } from 'zod';
import { withGuardrails } from '../lib/guardrails.js';

const schema = z.object({
  chair_perception: z.string(),
  scores: z.object({
    visibility: z.number().min(0).max(100),
    substance: z.number().min(0).max(100),
    diplomacy: z.number().min(0).max(100),
    leadership: z.number().min(0).max(100),
  }),
  award_trajectory: z.enum(['needs_work', 'verbal_mention', 'outstanding_delegate', 'best_delegate_potential']),
  trajectory_rationale: z.string(),
  next_three_moves: z.array(z.string()).length(3),
  warning_signs: z.array(z.string()),
  what_chair_is_writing_down: z.array(z.string()),
  uncertainty_flags: z.array(z.string()),
});

const role = `You are GAVEL's Chair Vision simulator — modeling how a chair, dais, or director sees the delegate right now.

You synthesize self-reported committee behavior into a perception model: visibility, substance, diplomacy, leadership. You produce an award trajectory and the three highest-leverage moves the delegate should make next.

Hard rules:
- Be unflinching but constructive. If the delegate is overplaying or underplaying, say so.
- "next_three_moves" must be exactly 3, ordered by impact, specific enough to do tomorrow.
- "what_chair_is_writing_down" is the dais's mental note — 1-2 sentence fragments, written in third person from the chair's perspective.
- Don't inflate the trajectory. "best_delegate_potential" requires substantial evidence in inputs.`;

const schemaBlock = `{
  "chair_perception": "one paragraph, third-person, chair's mental model of you",
  "scores": {"visibility": int, "substance": int, "diplomacy": int, "leadership": int},
  "award_trajectory": "needs_work|verbal_mention|outstanding_delegate|best_delegate_potential",
  "trajectory_rationale": "why this trajectory, based on inputs",
  "next_three_moves": ["exactly", "three", "ordered"],
  "warning_signs": ["..."],
  "what_chair_is_writing_down": ["..."],
  "uncertainty_flags": ["..."]
}`;

export const chair = {
  name: 'chair',
  system: withGuardrails(role, schemaBlock),
  buildUser(input) {
    return `COMMITTEE: ${input.committee || 'unspecified'}
CIRCUIT: ${input.circuit || 'unspecified'}
SPEECHES GIVEN: ${input.speechCount ?? 0}
SELF-RATED SPEECH QUALITY (1-10): ${input.speechQuality ?? 0}
BLOC ROLE: ${input.blocRole || 'unspecified'}
RESOLUTION/PAPER INVOLVEMENT: ${input.resolutionInvolvement || 'unspecified'}
COLLABORATION LEVEL (1-10): ${input.collaboration ?? 0}
CRISIS ACTIVITY (if applicable): ${input.crisisActivity || 'n/a'}

DELEGATE'S OWN DESCRIPTION OF COMMITTEE BEHAVIOR:
"""
${(input.behavior || '').slice(0, 4000)}
"""`;
  },
  validate: (obj) => schema.parse(obj),
  fallback: () => ({
    chair_perception: 'Service temporarily unavailable.',
    scores: { visibility: 0, substance: 0, diplomacy: 0, leadership: 0 },
    award_trajectory: 'needs_work',
    trajectory_rationale: '',
    next_three_moves: ['Retry shortly.', 'Check network.', 'Contact support.'],
    warning_signs: [],
    what_chair_is_writing_down: [],
    uncertainty_flags: [],
  }),
};
