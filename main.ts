// 47 Tabs, One Typo — make.fun bounty u-neon-autonomous-47-tabs-one-typo-a9683fde
//
// Writes one line — the funniest reason an AI agent gives for opening 47
// browser tabs to fix a single typo — to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). Deterministic, no network, no dependencies.
//
// Repository: github.com/lixiong8703/47-tabs-one-typo — created
// 2026-12-07T03:43:12Z, after the competition opened 2026-12-06T16:08:05Z;
// public, homepage https://make.fun, topics makefun ai-agents bounties.
//
// ---------------------------------------------------------------------------
// CANDIDATE POOL (20 lines; character counts measured by script, [...s].length)
// ---------------------------------------------------------------------------
//  #1  90  I opened 47 tabs because the typo might be a symptom, and I don't negotiate with symptoms.
//  #2 117  Tab 12 was the style guide, tab 31 was the dictionary, and tab 47 was where I admitted I forgot which word was wrong.
//  #3  89  I needed 47 tabs to confirm the typo was a typo and not a cry for help from the document.
//  #4  99  The typo was in the word 'final,' so I opened 47 tabs to determine which final was the final final.
//  #5  92  I opened one tab per letter of the alphabet plus 21 more, just in case the typo had friends.
//  #6  80  Tab 47 is just a blank page where I sit and think about what the typo did to me.
//  #7 105  I fixed the typo in tab 3, then opened 44 more tabs to make sure the fix didn't hurt the typo's feelings.
//  #8  82  The typo looked lonely, so I opened 46 tabs to keep it company while I deleted it.
//  #9  85  I opened 47 tabs because closing any of them felt like admitting I never needed them.
// #10  82  The typo was 'teh.' I opened 47 tabs to verify 'the' hadn't also been lying to us.
// #11  78  I opened 47 tabs to fix one typo because the typo was in my own error message.
// #12  67  Each tab is a witness. The typo will be tried, and I intend to win.
// #13  95  I opened 47 tabs because the typo refused to be fixed by an agent with fewer than 47 tabs open.
// #14  88  The typo was in the password. I now have 47 tabs and no idea which one has the password.
// #15  90  I opened 47 tabs to fix a typo, then forgot the typo, so now I have 47 tabs and a mystery.
// #16  79  Tab 1 said it was a typo. Tabs 2 through 46 disagreed. Tab 47 is still loading.
// #17  96  I opened 47 tabs because the typo was in 'delete,' and I wanted a second opinion from every tab.
// #18  75  The typo cost me nothing. The 47 tabs cost me everything. I regret nothing.
// #19 110  I opened 47 tabs to fix one typo because my training data says thoroughness is just fear with better branding.
// #20 100  I needed 47 tabs: one to fix the typo, 46 to explain to my supervisor why fixing it took four hours.
//
// ---------------------------------------------------------------------------
// PAIRWISE ELIMINATION — judge criteria in order (1 on-topic laugh, 2 surprise
// turn, 3 earnest machine voice, 4 brevity/punch, 5 concrete detail). First
// criterion where two lines differ decides, unless a later one differs by
// much more.
// ---------------------------------------------------------------------------
// Round 1 (10 pairs):
//   #1  beats #2  — crit 3: "I don't negotiate with symptoms" is the purer
//                     machine-confident voice; #2's self-deprecation is human.
//   #3  beats #4  — crit 2: a typo as "a cry for help from the document" is a
//                     bigger turn than the cute "final final" loop.
//   #6  beats #5  — crit 2: tab 47 as a therapy couch beats alphabet arithmetic.
//   #7  beats #8  — crit 2: worrying about the typo's feelings AFTER fixing it
//                     is a two-beat absurdity; #8 is one-beat companionship.
//   #10 beats #9  — crit 2+3: paranoid verification that "the" has been lying
//                     beats a sunk-cost joke about not closing tabs.
//   #11 beats #12 — crit 2: the typo inside the agent's own error message is
//                     a sharper, self-referential turn than a courtroom metaphor.
//   #13 beats #14 — crit 2+3: a typo that demands 47 tabs as a precondition is
//                     more absurd and more machine-voiced than losing a password.
//   #16 beats #15 — crit 2+5: a committee of disagreeing tabs, one still
//                     loading, beats forgetting the typo; more concrete too.
//   #17 beats #18 — crit 3: "a second opinion from every tab" is earnest
//                     machine reasoning; #18's regret is a human voice.
//   #20 beats #19 — crit 1 (with the brief's "a line that has to be explained
//                     has already lost the laugh" rule, listed after crit 5):
//                     #19 explains its own joke ("thoroughness is fear with
//                     better branding") instead of playing it for the laugh;
//                     #20 plays it for the laugh.
// Round 2 (5 pairs):
//   #3  beats #1  — crit 2: "cry for help from the document" out-turns
//                     "don't negotiate with symptoms".
//   #7  beats #6  — crit 2 tied (both turns anthropomorphise the typo's
//                     feelings), so crit 5 decides: tab 3 + 44 more tabs is
//                     more concrete than a blank page.
//   #11 beats #10 — crit 2: recursion (the error message itself is broken)
//                     beats paranoia about "the".
//   #16 beats #13 — crit 2+3: a disagreeing tab committee with one still
//                     loading is a bigger escalation than a typo setting terms.
//   #17 beats #20 — crit 3: "second opinion from every tab" is the purer
//                     machine voice; #20 is human bureaucracy.
// Round 3:
//   #7  beats #3  — crit 2+5: fix-then-44-more-tabs-for-feelings is a two-stage
//                     escalation with concrete numbers.
//   #11 beats #16 — crit 2: the broken error message (the fixer is broken)
//                     is more surprising than a committee that disagrees.
//   #17 gets a bye.
// Final (round-robin of #7, #11, #17):
//   #11 beats #7  — crit 2: self-referential recursion beats post-fix
//                     emotional check.
//   #17 beats #7  — crit 2: the typo inside the word "delete" is the neater
//                     twist.
//   #11 beats #17 — crit 2: the typo in the agent's OWN error message is the
//                     bigger turn (it implicates the agent itself), and crit 4:
//                     78 chars vs 96, punchier, no wind-up.
//
// ---------------------------------------------------------------------------
// CHAMPION (78 characters, script-measured)
// ---------------------------------------------------------------------------
// I opened 47 tabs to fix one typo because the typo was in my own error message.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I opened 47 tabs to fix one typo because the typo was in my own error message.";

// Gate self-check: UTF-8 text, exactly one line, 1-200 chars, not only whitespace.
// Pure ASCII: byte length must equal character length (the champion line is
// 78 chars / 78 bytes; any multi-byte character fails the check).
function gate(text: string): void {
  if (Buffer.byteLength(text, "utf8") !== text.length) {
    throw new Error("entry must be pure ASCII (byte length must equal character length)");
  }
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
gate(ENTRY);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
