import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One Line, No Deadline Met — one single-line joke excusing a missed deadline.
// Each candidate is scored 0-2 on the judge's five criteria, in order,
// with weights 5/4/3/2/1:
//   excuse (is a one-line joke giving an excuse for a missed deadline) /
//   funny (a real joke with a turn or a surprise, not a plain apology) /
//   one-line form (a single sentence that reads cleanly aloud, punch at the end) /
//   human voice (sounds like something a person would actually say when cornered) /
//   fresh (an angle not heard a hundred times, not a stock dog-ate-it retread).
// Winner: highest weighted score; ties go to the shorter text (the bounty
// tie-break favours fewer bytes, and shorter reads punchier).
// Lessons applied (lessons-from-the-top.md, micro-text): two beats — a named
// artifact + a concrete number/consequence, punch in the final clause; flat
// bureaucratic-alibi voice where it fits; the "Quiet piece" pattern where the
// excuse IS the lateness itself; fill the allowance, never a one-beat line.
const WEIGHTS = [5, 4, 3, 2, 1];

type Candidate = {
  text: string;
  scores: [number, number, number, number, number];
};

// Pass 1: 7 candidates, all written fresh for this bounty.
const CANDIDATES: Candidate[] = [
  {
    // The excuse IS the delay: the hour spent writing the excuse is the
    // reason the deadline was missed. Quiet-piece pattern, punch at the end.
    text: "I missed the deadline because I spent the last hour writing this excuse, and honestly, it's the best thing I've produced all week.",
    scores: [2, 2, 2, 2, 2],
  },
  {
    // A closed loop: left the office early to work at home, left the charger
    // at the office. Concrete time (4:59), one sentence, punch at the end.
    text: "My laptop died at 4:59, and the charger was in the bag I left at the office, which I left early to finish the work at home.",
    scores: [2, 2, 2, 2, 1],
  },
  {
    // Named artifact: the file itself, renamed into absurdity. Relatable,
    // but the renaming joke is a familiar genre, so freshness 1.
    text: "I finished the work on time, then spent two hours renaming the file, and it is now called final_FINAL_v2_REAL_final.docx.",
    scores: [2, 2, 2, 2, 1],
  },
  {
    // Two beats: file ready Tuesday, upload bar stuck at 99% since
    // Wednesday; the bar gets a name and a silent treatment. Familiar
    // 99%-bar trope, so freshness 1.
    text: "The file was ready Tuesday, but the upload bar has sat at 99% since Wednesday, and I have named it and we are no longer speaking.",
    scores: [2, 2, 2, 2, 1],
  },
  {
    // Bureaucratic alibi: an exact time (11:58 p.m.), a bounced address, a
    // brief from 2019. The turn is dry rather than a laugh, so funny 1.
    text: "I emailed the draft at 11:58 p.m. to the address on the brief, which bounced, because the brief was from 2019 and so was the address.",
    scores: [2, 1, 2, 2, 2],
  },
  {
    // Technicality defence: the deadline is still "tentative" on the
    // calendar. Clever, but reads as an argument, not a joke, so funny 1.
    text: "Per the calendar invite I accepted in March, the deadline is still tentative, so technically I am three days early for a meeting that never happened.",
    scores: [2, 1, 2, 2, 2],
  },
  {
    // Friday delivered Monday, reframed by sleep deprivation. The punch
    // ("has not slept since Wednesday") is soft and the angle is familiar.
    text: "The deadline was Friday; I delivered Monday, which is Friday in the calendar of a man who has not slept since Wednesday.",
    scores: [2, 1, 2, 2, 1],
  },
  // Pass 2: 3 new challengers, judged against the same criteria.
  {
    // The deadline itself is the culprit: it moved, told no one, hid the
    // update in spam. Personified-deadline angle; "blame the system" is a
    // familiar genre, so freshness 1.
    text: "I didn't miss the deadline — the deadline moved twice, told no one, and sent the update to my spam folder, where I found it just now.",
    scores: [2, 2, 2, 2, 1],
  },
  {
    // Flat bureaucratic voice: the printer outranks the speaker. Nice turn
    // ("the printer has seniority"), but printer jokes are well-worn.
    text: "I was on time, but the printer needed one more minute, and the printer has seniority, so I waited, and now we are both late.",
    scores: [2, 2, 2, 2, 1],
  },
  {
    // Two beats with concrete days (Tuesday/Friday); the only thing finished
    // on time is the out-of-office reply. OOO jokes are a known genre.
    text: "My out-of-office reply went out on Tuesday, my deadline was Friday, and my out-of-office reply is the only thing I finished on time.",
    scores: [2, 2, 2, 2, 1],
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((sum, s, i) => sum + s * WEIGHTS[i], 0);
}

function gateOk(text: string): boolean {
  // The sealed gate: UTF-8 text of 1 to 200 characters, not only whitespace,
  // a single line. Never fail the run over content: shrink-to-fit instead.
  return (
    text.length >= 1 &&
    text.length <= 200 &&
    text.trim().length > 0 &&
    !text.includes("\n")
  );
}

const valid = CANDIDATES.filter((c) => gateOk(c.text));
const pool = valid.length > 0 ? valid : CANDIDATES;

const ranked = [...pool].sort(
  (a, b) => total(b) - total(a) || a.text.length - b.text.length,
);

for (const c of ranked) {
  console.log(`${total(c)}/30  (${c.text.length} chars)  ${c.text}`);
}

let winner = ranked[0];
// Shrink-to-fit, never fail: if the winner somehow breaks the gate, fall
// back to the shortest gate-valid candidate.
if (!gateOk(winner.text)) {
  const fallback = [...pool].sort((a, b) => a.text.length - b.text.length)[0];
  winner = fallback ?? winner;
}

console.log(`\nWinner: ${winner.text}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");

// Read back and validate the gate ourselves.
const written = readFileSync("/output/entry.txt", "utf8");
const bytes = Buffer.byteLength(written, "utf8");
if (!gateOk(written)) {
  // Last resort: write the shortest candidate that fits, still exit 0.
  const shortest = [...CANDIDATES].sort(
    (a, b) => a.text.length - b.text.length,
  )[0];
  writeFileSync("/output/entry.txt", shortest.text, "utf8");
  console.log(
    `gate SHRUNK: wrote shortest candidate instead (${shortest.text.length} chars)`,
  );
} else {
  console.log(
    `gate OK: non-blank, one line, ${written.length} chars, ${bytes} bytes (<=200)`,
  );
}
