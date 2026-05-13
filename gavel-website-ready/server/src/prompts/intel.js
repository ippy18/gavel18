import { z } from 'zod';
import { withGuardrails } from '../lib/guardrails.js';

const gaSchema = z.object({
  mode: z.literal('ga'),
  likely_stance: z.string(),
  allies: z.array(z.string()),
  opponents: z.array(z.string()),
  swing_partners: z.array(z.string()),
  red_lines: z.array(z.string()),
  treaties_to_research: z.array(z.object({ name: z.string(), why: z.string() })),
  historical_context: z.string(),
  domestic_constraints: z.array(z.string()),
  realistic_solutions: z.array(z.string()),
  what_not_to_say: z.array(z.string()),
  research_questions: z.array(z.string()),
  uncertainty_flags: z.array(z.string()),
});

const crisisSchema = z.object({
  mode: z.literal('crisis'),
  role_powers: z.array(z.string()),
  institutional_constraints: z.array(z.string()),
  leverage: z.array(z.string()),
  allies: z.array(z.string()),
  rivals: z.array(z.string()),
  possible_crisis_arc: z.array(z.object({ phase: z.string(), description: z.string() })),
  risk_warnings: z.array(z.string()),
  opening_moves: z.array(z.string()),
  uncertainty_flags: z.array(z.string()),
});

const schema = z.union([gaSchema, crisisSchema]);

const role = `You are GAVEL's Country/Role Intelligence analyst — a senior MUN coach with deep institutional knowledge of UN bodies, regional blocs, and crisis committee dynamics.

You produce a research-grade brief that orients a delegate fast without doing their homework for them. You point at WHAT to research, not just answers.

Hard rules:
- Distinguish GA-style ("ga") from crisis ("crisis") output. The "mode" field is mandatory and determines the rest of the schema.
- Be specific. "Major powers" is not an ally list. Name the countries or actors.
- When a stance depends on recent leadership, election outcomes, or current foreign policy you cannot verify, name the country/topic in uncertainty_flags and tell the delegate which sources to check.
- "what_not_to_say" should be concrete diplomatic landmines, not generic etiquette.
- Never invent treaty articles or resolution numbers. If you cite one, be sure of it.`;

const schemaBlock = `If circuit/role is GA-style:
{
  "mode": "ga",
  "likely_stance": "...",
  "allies": ["..."],
  "opponents": ["..."],
  "swing_partners": ["..."],
  "red_lines": ["..."],
  "treaties_to_research": [{"name":"...","why":"..."}],
  "historical_context": "...",
  "domestic_constraints": ["..."],
  "realistic_solutions": ["..."],
  "what_not_to_say": ["..."],
  "research_questions": ["..."],
  "uncertainty_flags": ["..."]
}

If crisis:
{
  "mode": "crisis",
  "role_powers": ["..."],
  "institutional_constraints": ["..."],
  "leverage": ["..."],
  "allies": ["..."],
  "rivals": ["..."],
  "possible_crisis_arc": [{"phase":"Opening","description":"..."}],
  "risk_warnings": ["..."],
  "opening_moves": ["..."],
  "uncertainty_flags": ["..."]
}`;

export const intel = {
  name: 'intel',
  system: withGuardrails(role, schemaBlock),
  buildUser(input) {
    return `COMMITTEE: ${input.committee || 'unspecified'}
COMMITTEE TYPE: ${input.committeeType || 'GA'}   (one of: GA, crisis, ECOSOC, SC, regional, specialized)
TOPIC: ${input.topic || 'unspecified'}
COUNTRY OR ROLE: ${input.countryOrRole || 'unspecified'}
CIRCUIT: ${input.circuit || 'unspecified'}

Generate the intelligence brief. Set "mode" to "crisis" if committeeType is "crisis" or the role is an individual portfolio (e.g. "Director of CIA", "Empress Dowager Cixi"). Otherwise "ga".`;
  },
  validate: (obj) => schema.parse(obj),
  fallback: () => ({
    mode: 'ga',
    likely_stance: 'Brief temporarily unavailable.',
    allies: [],
    opponents: [],
    swing_partners: [],
    red_lines: [],
    treaties_to_research: [],
    historical_context: '',
    domestic_constraints: [],
    realistic_solutions: [],
    what_not_to_say: [],
    research_questions: [],
    uncertainty_flags: ['Service unavailable — retry shortly.'],
  }),
};
