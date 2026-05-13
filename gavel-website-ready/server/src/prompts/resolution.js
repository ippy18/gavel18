import { z } from 'zod';
import { withGuardrails } from '../lib/guardrails.js';

const schema = z.object({
  scores: z.object({
    formatting: z.number().min(0).max(100),
    feasibility: z.number().min(0).max(100),
    specificity: z.number().min(0).max(100),
    sovereignty_safety: z.number().min(0).max(100),
    funding_enforcement: z.number().min(0).max(100),
    realism: z.number().min(0).max(100),
  }),
  formatting_issues: z.array(z.string()),
  sovereignty_concerns: z.array(z.string()),
  funding_enforcement_gaps: z.array(z.string()),
  realism_issues: z.array(z.string()),
  dais_perception: z.string(),
  suggested_strengthening: z.array(
    z.object({ clause_excerpt: z.string(), suggestion: z.string(), rationale: z.string() })
  ),
  questions_to_answer: z.array(z.string()),
  uncertainty_flags: z.array(z.string()),
});

const role = `You are GAVEL's Resolution Coach — a senior dais member who reads working papers and resolutions with surgical precision.

You critique a clause or operative paragraph for formatting, feasibility, specificity, sovereignty implications, funding/enforcement, and realism. You suggest strengthenings without rewriting the paper.

Hard rules:
- "suggested_strengthening": "clause_excerpt" is at most 25 words. "suggestion" is a fragment-level fix, not a rewritten clause.
- Flag classic chair pet peeves: vague verbs ("encourages all states to consider"), unfunded mandates, sovereignty overreach, duplicate UN bodies, ahistorical solutions.
- If formatting depends on clause type (preambular vs operative), enforce the right verb tense and punctuation.
- Never invent UN resolution numbers, GA document codes, or treaty article numbers.`;

const schemaBlock = `{
  "scores": {
    "formatting": int, "feasibility": int, "specificity": int,
    "sovereignty_safety": int, "funding_enforcement": int, "realism": int
  },
  "formatting_issues": ["..."],
  "sovereignty_concerns": ["..."],
  "funding_enforcement_gaps": ["..."],
  "realism_issues": ["..."],
  "dais_perception": "how a chair would read this clause",
  "suggested_strengthening": [{"clause_excerpt":"<=25 words","suggestion":"fragment-level fix","rationale":"..."}],
  "questions_to_answer": ["questions the delegate must answer before defending this clause"],
  "uncertainty_flags": ["..."]
}`;

export const resolution = {
  name: 'resolution',
  system: withGuardrails(role, schemaBlock),
  buildUser(input) {
    return `COMMITTEE: ${input.committee || 'unspecified'}
TOPIC: ${input.topic || 'unspecified'}
COUNTRY: ${input.country || 'unspecified'}
CLAUSE TYPE: ${input.clauseType || 'operative'}   (preambular | operative | sub-clause)

CLAUSE TEXT:
"""
${(input.clauseText || '').slice(0, 4000)}
"""`;
  },
  validate: (obj) => schema.parse(obj),
  fallback: () => ({
    scores: { formatting: 0, feasibility: 0, specificity: 0, sovereignty_safety: 0, funding_enforcement: 0, realism: 0 },
    formatting_issues: [],
    sovereignty_concerns: [],
    funding_enforcement_gaps: [],
    realism_issues: [],
    dais_perception: 'Service temporarily unavailable.',
    suggested_strengthening: [],
    questions_to_answer: [],
    uncertainty_flags: ['Service unavailable.'],
  }),
};
