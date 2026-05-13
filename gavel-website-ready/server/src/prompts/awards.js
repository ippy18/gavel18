import { z } from 'zod';
import { withGuardrails } from '../lib/guardrails.js';


const schema = z.object({
  trajectory: z.string(),
  scores: z.object({ visibility:z.number().min(0).max(100), substance:z.number().min(0).max(100), diplomacy:z.number().min(0).max(100), writing:z.number().min(0).max(100), adaptability:z.number().min(0).max(100) }),
  what_is_helping: z.array(z.string()),
  what_is_hurting: z.array(z.string()),
  overdoing: z.array(z.string()),
  missing_behaviors: z.array(z.string()),
  next_moves: z.array(z.string()).length(3),
  chair_warning: z.string(),
});
const role = `You are GAVEL's Award Pathway Tracker — a candid but fair Model UN chair evaluating award competitiveness.
Do not promise awards. Infer a trajectory from the delegate's self-report, explain uncertainty, and give the highest-leverage next moves.`;
const schemaBlock = `{
 "trajectory":"needs work / verbal contention / outstanding contention / best delegate contention, with caution",
 "scores":{"visibility":0-100,"substance":0-100,"diplomacy":0-100,"writing":0-100,"adaptability":0-100},
 "what_is_helping":["..."],
 "what_is_hurting":["..."],
 "overdoing":["..."],
 "missing_behaviors":["..."],
 "next_moves":["exactly three moves"],
 "chair_warning":"one candid warning"
}`;
export const awards = {
 name:'awards', system: withGuardrails(role, schemaBlock),
 buildUser(input){return `COMMITTEE: ${input.committee || 'unspecified'}\nCIRCUIT: ${input.circuit || 'unspecified'}\nCOUNTRY/ROLE: ${input.country || 'unspecified'}\nSPEECH COUNT/QUALITY: ${input.speeches || 'unspecified'}\nBLOC ROLE: ${input.blocRole || 'unspecified'}\nWRITING CONTRIBUTION: ${input.writing || 'unspecified'}\nCHAIR INTERACTIONS: ${input.chair || 'unspecified'}\nCRISIS ACTIONS: ${input.crisis || 'not applicable'}\nSELF-REPORT: ${input.reflection || 'unspecified'}`},
 validate:(obj)=>schema.parse(obj),
 fallback:()=>({trajectory:'unavailable', scores:{visibility:0,substance:0,diplomacy:0,writing:0,adaptability:0}, what_is_helping:[], what_is_hurting:[], overdoing:[], missing_behaviors:[], next_moves:['Try again with more specifics.','Log concrete speeches/motions/writing.','Ask a chair or captain for outside feedback.'], chair_warning:'Not enough information.'})
};
