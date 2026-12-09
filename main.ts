// eth-tomorrow-call — make.fun entry
// Competition: u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4
// "ETH Tomorrow: Sharpest Price Call Wins" ($2, closes 10 Dec 2026 07:00 WIB)
//
// The program writes ONE sharp ETH call for tomorrow to /output/entry.txt.
// The call must commit to a single direction, name one specific checkable
// catalyst, and pin an exact invalidation price. No network, no randomness:
// every run writes the exact same text.
//
// ---------------------------------------------------------------------------
// Research snapshot (verified by the coordinator, 9 Dec 2026 ~07:15 WIB)
// ---------------------------------------------------------------------------
// - ETH spot price at research time: ~$1,433.
// - 24h range: $1,406.20 - $1,466.80.
// - Daily lows: 8 Dec $1,423.80, 7 Dec $1,416.83, 6 Dec $1,327.04.
// - Trend: -1.4% in 24h, -14% in 7 days, -32% in 1 month. Clear downtrend.
// - Technicals: bearish below the $1,466.31 pivot, rejected there twice;
//   daily RSI 29 (oversold, but sellers still in control).
// - Supports below spot: S1 $1,381.29, then $1,358.79 and $1,336.29.
// - Call chosen: BEARISH (down). Catalyst: the double rejection at the
//   $1,466 pivot while RSI sits at 29. Next target: $1,381 (S1).
// - Invalidation: an ETH close above $1,467 proves the call wrong.
//   (Rounded one dollar above the $1,466 pivot so the level is a single
//   exact price, not a range, and it sits above both rejections.)
//
// All figures above are hardcoded as constants below so the program is
// fully deterministic and needs no network access at run time.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// --- Research constants (9 Dec 2026, ~07:15 WIB) ---------------------------

// Spot price when the call was researched.
const SPOT_PRICE_USD = 1433;

// The pivot level ETH was rejected from twice: $1,466.31, rounded to the
// whole dollar the call quotes.
const PIVOT_USD = 1466;

// Daily RSI at research time: 29, oversold yet sellers still in control.
const DAILY_RSI = 29;

// First support below spot (S1): $1,381.29, rounded to the whole dollar.
const TARGET_SUPPORT_USD = 1381;

// Invalidation: a daily close above this exact price proves the call wrong.
// One dollar above the pivot, so reclaiming the pivot kills the bearish call.
const INVALIDATION_USD = 1467;

// --- The entry text ----------------------------------------------------------
//
// Two sentences, one direction (down), one checkable catalyst (double
// rejection at the $1,466 pivot with RSI 29), one exact invalidation level
// (close above $1,467). The target ($1,381) matches the S1 support so the
// direction, catalyst and invalidation level are internally consistent:
// a close above the pivot means the sellers lost the level the call is
// built on, while a slide toward S1 is the natural continuation.

const ENTRY_TEXT =
  `ETH slides tomorrow: rejected twice at the $${PIVOT_USD} pivot with RSI at ${DAILY_RSI}, ` +
  `sellers still own the tape and $${TARGET_SUPPORT_USD} is next. ` +
  `Wrong if ETH closes above $${INVALIDATION_USD}.`;

// The entry renders whole-dollar prices without thousand separators
// (e.g. $1466, $1381, $1467) — still one exact price each, as the judge
// requires. The gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters.
const MAX_ENTRY_CHARS = 240;

function main(): void {
  // Guard the gate locally before writing: fail loudly instead of shipping
  // an entry the sealed scorer would refuse.
  if (ENTRY_TEXT.length === 0 || ENTRY_TEXT.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `Entry must be 1-${MAX_ENTRY_CHARS} characters, got ${ENTRY_TEXT.length}.`,
    );
  }
  if (ENTRY_TEXT.trim().length === 0) {
    throw new Error("Entry must not be only white space.");
  }

  // NOTE: never rmSync /output — the grader mounts it, so removing it fails
  // with EBUSY and exits 1. Just create it (recursive, no-op if present)
  // and overwrite entry.txt inside it.
  const outputDir = "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT, "utf8");
}

main();
