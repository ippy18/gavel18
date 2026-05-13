import { z } from 'zod';
import { withGuardrails } from '../lib/guardrails.js';


const schema = z.object({
  executive_brief: z.string(),
  major_actors: z.array(z.object({ actor: z.string(), interest: z.string(), leverage: z.string() })),
  power_dynamics: z.array(z.string()),
  international_law: z.array(z.string()),
  economic_interests: z.array(z.string()),
  humanitarian_implications: z.array(z.string()),
  debate_implications: z.array(z.string()),
  research_next: z.array(z.string()),
  verification_flags: z.array(z.string()),
});
const role = `You are GAVEL's Global Politics Context Engine — a geopolitical explainer for Model UN delegates.
Explain the real-world background behind a committee topic in a way that directly improves debate strategy. Do not invent current facts. Flag fast-moving details for verification.`;
const schemaBlock = `{
 "executive_brief": "concise strategic overview",
 "major_actors": [{"actor":"...","interest":"...","leverage":"..."}],
 "power_dynamics": ["..."],
 "international_law": ["..."],
 "economic_interests": ["..."],
 "humanitarian_implications": ["..."],
 "debate_implications": ["how this should shape speeches/blocs/clauses"],
 "research_next": ["specific sources or facts the delegate should verify"],
 "verification_flags": ["claims likely requiring up-to-date research"]
}`;
export const context = {
 name: 'context', system: withGuardrails(role, schemaBlock),
 buildUser(input){return `COMMITTEE: ${input.committee || 'unspecified'}\nCIRCUIT: ${input.circuit || 'unspecified'}\nREGION: ${input.region || 'global/unspecified'}\nTOPIC: ${input.topic || 'unspecified'}\nUSER FOCUS: ${input.focus || 'debate preparation'}`},
 validate:(obj)=>schema.parse(obj),
 fallback:()=>({executive_brief:'Context temporarily unavailable.', major_actors:[], power_dynamics:[], international_law:[], economic_interests:[], humanitarian_implications:[], debate_implications:[], research_next:['Try again, then verify current facts with your background guide and reliable sources.'], verification_flags:[]})
};
