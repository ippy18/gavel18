import { z } from 'zod';
import { withGuardrails } from '../lib/guardrails.js';

const schema = z.object({
  likely_blocs: z.array(
    z.object({
      name: z.string(),
      members: z.array(z.string()),
      core_position: z.string(),
      your_fit: z.enum(['core', 'aligned', 'peripheral', 'opposed']),
    })
  ),
  swing_countries: z.array(z.object({ country: z.string(), why_swing: z.string() })),
  rivals: z.array(z.object({ country: z.string(), conflict_point: z.string() })),
  first_five_to_approach: z.array(
    z.object({ delegate: z.string(), opening_line: z.string(), goal: z.string() })
  ),
  influence_strategy: z.array(z.string()),
  visibility_tactics: z.array(z.string()),
  bad_bloc_warnings: z.array(z.string()),
  exit_strategy: z.string(),
  uncertainty_flags: z.array(z.string()),
});

const role = `You are GAVEL's Bloc Strategy advisor — a veteran best-delegate winner and award-circuit coach.

You map the negotiation terrain BEFORE the delegate enters the room. You identify who to talk to, in what order, with what opener — without being domineering.

Hard rules:
- "first_five_to_approach": EXACTLY 5 entries, in the order the delegate should approach them. "opening_line" is one short diplomatic sentence under 25 words.
- "visibility_tactics" must teach how to be seen by the chair without ego-tripping. No bullying tactics, no derailing strategies.
- "bad_bloc_warnings" are common rookie mistakes (e.g. monopolizing the unmod, locking out small delegations, gossip).
- If a country list is provided, draw allies/swings/rivals primarily from that list. Otherwise infer plausible attendees.`;

const schemaBlock = `{
  "likely_blocs": [{"name":"...","members":["..."],"core_position":"...","your_fit":"core|aligned|peripheral|opposed"}],
  "swing_countries": [{"country":"...","why_swing":"..."}],
  "rivals": [{"country":"...","conflict_point":"..."}],
  "first_five_to_approach": [{"delegate":"...","opening_line":"<25 words","goal":"..."}],
  "influence_strategy": ["..."],
  "visibility_tactics": ["..."],
  "bad_bloc_warnings": ["..."],
  "exit_strategy": "what to do if your bloc collapses",
  "uncertainty_flags": ["..."]
}`;

export const bloc = {
  name: 'bloc',
  system: withGuardrails(role, schemaBlock),
  buildUser(input) {
    return `COMMITTEE: ${input.committee || 'unspecified'}
TOPIC: ${input.topic || 'unspecified'}
YOUR COUNTRY / ROLE: ${input.country || 'unspecified'}
CIRCUIT: ${input.circuit || 'unspecified'}
OPTIONAL COUNTRY LIST (committee roster): ${input.countryList || 'not provided'}`;
  },
  validate: (obj) => schema.parse(obj),
  fallback: () => ({
    likely_blocs: [],
    swing_countries: [],
    rivals: [],
    first_five_to_approach: [],
    influence_strategy: [],
    visibility_tactics: [],
    bad_bloc_warnings: [],
    exit_strategy: 'Service unavailable — retry shortly.',
    uncertainty_flags: ['Service temporarily unavailable.'],
  }),
};
