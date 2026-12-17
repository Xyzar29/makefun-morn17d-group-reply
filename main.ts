// One reply that ends any group-chat argument.
//
// Mechanism: attach a concrete, escalating cost to the *next* message,
// whatever the argument is about. Nobody has to concede, nobody has to be
// proven wrong — continuing simply becomes expensive, so the thread stops.
// The screenshot makes the bet a recorded fact nobody can wriggle out of,
// "all 14 of us" multiplies the price of one more reply, and the final
// beat names what just happened to everyone's certainty.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised for punch: a headcount ("14 of us") prices the next reply far
// better than a vague "everyone", and "convictions" stings more than
// "opinions" — it is the certainty, not the view, that just got expensive.
const reply =
  "Screenshot saved: next reply buys dinner for all 14 of us. " +
  "Funny how fast everyone's convictions got expensive.";

// Self-check against the brief: one message, 25 words or fewer, and the
// gate's 1-280 character window. Fail loudly rather than ship invalid.
const words = reply.trim().split(/\s+/).length;
if (words > 25 || reply.length < 1 || reply.length > 280) {
  throw new Error(`reply out of bounds: ${words} words, ${reply.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), reply + "\n", "utf8");
console.log(reply);
