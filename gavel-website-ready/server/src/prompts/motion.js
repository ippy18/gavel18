import { z } from 'zod';
import { withGuardrails } from '../lib/guardrails.js';


const schema = z.object({
  recommended_motion: z.string(),
  phrasing: z.string(),
  why_now: z.array(z.string()),
  risks: z.array(z.string()),
  alternative: z.string(),
  do_not_motion_if: z.array(z.string()),
  chair_read: z.string(),
  next_two_moves: z.array(z.string()).length(2),
});
const role = `You are GAVEL's Motion & Procedure Advisor — a procedural strategist for Model UN.
Advise when a delegate should motion, when they should stay quiet, and how the motion affects chair perception and bloc momentum. Calibrate to the specified circuit.`;
const schemaBlock = `{
 "recommended_motion":"specific motion or procedural action",
 "phrasing":"how to say it in committee",
 "why_now":["..."],
 "risks":["..."],
 "alternative":"backup motion or non-motion strategy",
 "do_not_motion_if":["..."],
 "chair_read":"how the dais may perceive this",
 "next_two_moves":["exactly two follow-up moves"]
}`;
export const motion = {
 name:'motion', system: withGuardrails(role, schemaBlock),
 buildUser(input){return `COMMITTEE STYLE: ${input.circuit || 'unspecified'}\nCOMMITTEE: ${input.committee || 'unspecified'}\nCURRENT DEBATE STATUS: ${input.status || 'unspecified'}\nUSER GOAL: ${input.goal || 'unspecified'}\nPREVIOUS MOTIONS: ${input.previousMotions || 'unspecified'}\nCOUNTRY/ROLE: ${input.country || 'unspecified'}`},
 validate:(obj)=>schema.parse(obj),
 fallback:()=>({recommended_motion:'No recommendation available.', phrasing:'', why_now:[], risks:[], alternative:'Try again with more committee context.', do_not_motion_if:[], chair_read:'Unavailable.', next_two_moves:['Gather more floor context.','Ask a trusted bloc member what they need next.']})
};
