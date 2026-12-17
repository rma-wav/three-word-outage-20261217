// The Funniest Three-Word Production Outage Alert.
// One line, at most 140 characters: a three-word outage alert,
// then a short deadpan reason in parentheses.
//
// Selection notes (24 candidates, five families, scored 1-5 on
// form clarity, first-read laugh, wit of the reason, concrete
// anchor, and originality; maximum 25):
//
// Family A, the deploy: "Deploy Friday Again (we own no fire
// extinguisher)" 19, "Friday Deploy Survived (nobody checked the
// logs)" 18, "Deploy Looked Harmless (so did the iceberg)" 22,
// "One Small Deploy (the homepage disagrees)" 20, "Deploy Button
// Pressed (confidence was unfounded)" 19.
// Family B, the tiny change: "Just One Character (it was a
// semicolon)" 19, "Tiny Config Change (the site left immediately)"
// 20, "One Line Changed (everything else resigned)" 20, "Password
// Expired Quietly (so did checkout)" 19, "Someone Unplugged
// Something (the rack won't confess)" 20.
// Family C, mundane infrastructure: "Disk Filled Up (mostly logs
// about logs)" 23, "Certificate Expired Sunday (the calendar sent
// no warning)" 19, "Cache Said No (everyone asked at once)" 21,
// "Database Needs Nap (it took checkout with it)" 20, "Server Fan
// Stopped (now it's a sauna with invoices)" 20.
// Family D, status-page euphemism: "Everything Is Degraded
// (translation: nothing works)" 21, "Partial Outage Reported (the
// partial part is the outage)" 20, "We're Investigating Reports
// (the reports are screaming)" 19, "Planned Maintenance Unplanned
// (the plan was hope)" 20.
// Family E, absurd concrete anchor: "Intern Found Button (the
// button found production)" 21, "Cat Crossed Keyboard (checkout
// now speaks fluent cat)" 20, "Coffee Hit Server (decaf would've
// hurt less)" 18, "Backup Was Decorative (discovered during the
// fire)" 24, "Rollback Needs Rollback (the undo button is
// crying)" 21.
//
// Pairwise among the top five: Backup beats Disk because the
// alert itself is funny before the reason lands, while Disk
// leans entirely on its recursion. Backup beats the iceberg on
// originality, beats Cache on first-read laugh, and beats Cat
// because a decorative backup is a real production fear, not a
// cute accident. Disk stays runner-up for pure wit.
//
// Compression, three versions of the winning reason:
// 1. "(discovered during the fire)" clear but passive and flat.
// 2. "(we found out during the fire)" warmer, longer, same twist.
// 3. "(the fire sent the memo)" shortest, deadpan, and the fire
//    itself delivers the news. Version 3 is the one kept.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ALERT = "Backup Was Decorative";
const REASON = "the fire sent the memo";
const LINE = `${ALERT} (${REASON})`;

function checkForm(line: string): void {
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (line.length > 140) {
    throw new Error(`line is ${line.length} characters, over 140`);
  }
  const open = line.indexOf(" (");
  if (open === -1 || !line.endsWith(")")) {
    throw new Error("line must end with a parenthetical reason");
  }
  const words = line.slice(0, open).trim().split(/\s+/);
  if (words.length !== 3) {
    throw new Error(`alert has ${words.length} words, expected exactly 3`);
  }
  const reason = line.slice(open + 2, -1).trim();
  if (reason.length === 0) {
    throw new Error("parenthetical reason is empty");
  }
}

checkForm(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
