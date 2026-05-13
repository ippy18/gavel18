import { z } from 'zod';
import { withGuardrails } from '../lib/guardrails.js';


const schema = z.object({
  pressure_level: z.string(),
  tough_questions: z.array(z.object({ question: z.string(), trap: z.string(), answer_strategy: z.string() })),
  diplomatic_answer_framework: z.array(z.string()),
  likely_followups: z.array(z.string()),
  traps_to_avoid: z.array(z.string()),
  practice_score_focus: z.array(z.string()),
});
const role = `You are GAVEL's POI / Crossfire Trainer — a committee opponent and chair simulator.
Generate tough but fair questions and coach answers without writing a full script. The goal is composure, country alignment, and diplomatic precision.`;
const schemaBlock = `{
 "pressure_level":"low/medium/high with reason",
 "tough_questions":[{"question":"...","trap":"...","answer_strategy":"..."}],
 "diplomatic_answer_framework":["..."],
 "likely_followups":["..."],
 "traps_to_avoid":["..."],
 "practice_score_focus":["what the user should drill"]
}`;
export const poi = {
 name:'poi', system: withGuardrails(role, schemaBlock),
 buildUser(input){return `COUNTRY/ROLE: ${input.country || 'unspecified'}\nCOMMITTEE: ${input.committee || 'unspecified'}\nTOPIC: ${input.topic || 'unspecified'}\nSTANCE: ${input.stance || 'unspecified'}\nDIFFICULTY: ${input.difficulty || 'medium'}\nCIRCUIT: ${input.circuit || 'unspecified'}`},
 validate:(obj)=>schema.parse(obj),
 fallback:()=>({pressure_level:'unavailable', tough_questions:[], diplomatic_answer_framework:[], likely_followups:[], traps_to_avoid:[], practice_score_focus:['Try again with your stance and committee topic.']})
};
