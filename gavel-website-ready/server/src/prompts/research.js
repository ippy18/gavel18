import { z } from 'zod';
import { withGuardrails } from '../lib/guardrails.js';

const schema = z.object({
  research_checklist: z.array(z.object({ item: z.string(), priority: z.enum(['high', 'medium', 'low']) })),
  key_terms: z.array(z.object({ term: z.string(), why: z.string() })),
  country_policy_questions: z.array(z.string()),
  statistics_to_find: z.array(z.object({ statistic: z.string(), suggested_source_type: z.string() })),
  speeches_to_prepare: z.array(z.object({ moment: z.string(), angle: z.string() })),
  ally_opponent_map: z.object({
    likely_allies: z.array(z.string()),
    likely_opponents: z.array(z.string()),
    wildcards: z.array(z.string()),
  }),
  possible_clauses: z.array(z.object({ idea: z.string(), realism_note: z.string() })),
  research_gaps: z.array(z.string()),
  uncertainty_flags: z.array(z.string()),
});

const role = `You are GAVEL's Research Organizer — a coach who turns a topic and a background guide into a structured research plan.

You build a checklist a delegate can actually execute. You point at SOURCES and QUESTIONS, not finished answers. You explicitly identify research gaps you cannot fill.

Hard rules:
- "statistics_to_find" suggests a source TYPE (e.g. "World Bank Open Data", "UNHCR Global Trends", "SIPRI yearbook"), not invented figures. Never fabricate numbers.
- "possible_clauses" are seeds for the delegate to develop, with a realism note. Not finished operative clauses.
- "research_gaps" must be honest about what the delegate needs to verify themselves.`;

const schemaBlock = `{
  "research_checklist": [{"item":"...","priority":"high|medium|low"}],
  "key_terms": [{"term":"...","why":"..."}],
  "country_policy_questions": ["..."],
  "statistics_to_find": [{"statistic":"...","suggested_source_type":"..."}],
  "speeches_to_prepare": [{"moment":"opening|moderated on X|crisis update","angle":"..."}],
  "ally_opponent_map": {"likely_allies":["..."],"likely_opponents":["..."],"wildcards":["..."]},
  "possible_clauses": [{"idea":"seed only","realism_note":"..."}],
  "research_gaps": ["..."],
  "uncertainty_flags": ["..."]
}`;

export const research = {
  name: 'research',
  system: withGuardrails(role, schemaBlock),
  buildUser(input) {
    return `COMMITTEE: ${input.committee || 'unspecified'}
COUNTRY / ROLE: ${input.country || 'unspecified'}
TOPIC: ${input.topic || 'unspecified'}
CIRCUIT: ${input.circuit || 'unspecified'}

BACKGROUND GUIDE OR TOPIC NOTES (optional):
"""
${(input.background || '').slice(0, 8000)}
"""`;
  },
  validate: (obj) => schema.parse(obj),
  fallback: () => ({
    research_checklist: [],
    key_terms: [],
    country_policy_questions: [],
    statistics_to_find: [],
    speeches_to_prepare: [],
    ally_opponent_map: { likely_allies: [], likely_opponents: [], wildcards: [] },
    possible_clauses: [],
    research_gaps: ['Service temporarily unavailable.'],
    uncertainty_flags: [],
  }),
};
