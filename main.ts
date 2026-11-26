// one-sentence-apology-agent-owes-you-v2 — entry program.
// Writes one sentence of apology from an AI agent to its user.
// The joke turns on one misheard voicemail, then a reply that makes it worse:
// a day off becomes taking the fall, and the boss says the fall is yours.
// Beat one is the minimal-pair inversion; beat two is the boss's reply-quote.
// The reply is the punchline, so it closes the sentence as the last word.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const PICK = "I'm sorry I told all 12 people on your team your boss said 'take the day off' when his voicemail actually said 'take the fall', and your boss replied 'I meant you'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, PICK, "utf8");
chmodSync(target, 0o644);
