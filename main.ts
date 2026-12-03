// Fridge Raid Breakfast: The $5 Student Recipe Contest
// main.ts — writes the recipe text to /output/entry.txt (1-1000 chars, UTF-8).
// Node 22+, zero dependencies, standard library only.
// The recipe below was invented in this session: a one-pan oat-and-egg
// skillet cake that uses only basic-fridge staples and cooks in 10 minutes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// Step 1: Decide where the entry goes.
// The gate reads /output/entry.txt in the grading sandbox. An OUTPUT_DIR
// env var may override it for local testing, but the default is exactly
// what the gate requires, so the graded run and the local run agree.
const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Step 2: Lay out the recipe as one line per array entry.
// Keeping it line by line makes the character count easy to check and
// keeps blank lines exactly where the recipe needs breathing room.
const lines: string[] = [
  "THE GOLDEN SKILLET CAKE",
  "One-pan oat-and-egg breakfast from a student fridge.",
  "Serves 1 | 10 minutes | about $1.50 | ~34 g protein",
  "",
  "Ingredients",
  "- 2 large eggs",
  "- 100 g Greek yogurt",
  "- 40 g rolled oats",
  "- 80 g frozen mixed veg",
  "- 30 g grated cheddar",
  "- 1 tsp butter or oil",
  "- Salt, pepper, smoked paprika, chilli flakes",
  "",
  "Method",
  "1. Whisk eggs and yogurt in a mug, stir in oats and salt; rest 1 minute.",
  "2. Melt butter in a small pan on medium heat; fry the veg 2 minutes.",
  "3. Pour the egg mix over the veg, swirl to cover, scatter the cheese on top.",
  "4. Cook 3 minutes until the edges set, then fold in half like an omelette.",
  "5. Cook 1 more minute until golden and set; season with pepper and paprika.",
  "6. Eat straight from the pan, with toast if you like.",
  "",
  "Protein: eggs ~12 g, yogurt ~10 g, oats ~5 g, cheddar ~7 g — about 34 g",
  "per serving. Oats make it filling, the veg adds colour, and the cheese",
  "melts into every bite.",
];

// Step 3: Join the lines into the final entry text.
// A trailing newline is added so the file ends cleanly; it counts toward
// the 1000-character gate, so the length check below includes it.
const entry = lines.join("\n") + "\n";

// Step 4: Enforce the gate ourselves before writing anything.
// The scorer only accepts 1 to 1000 characters of non-whitespace UTF-8
// text. Failing loudly here beats shipping an entry the gate refuses.
if (entry.length < 1 || entry.length > 1000 || entry.trim().length === 0) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-1000 gate`);
}

// Step 5: Create the output directory if it is missing.
// mkdirSync with recursive:true only creates what is absent; it never
// deletes the output directory itself, which the sandbox owns.
mkdirSync(outDir, { recursive: true });

// Step 6: Write the entry file.
// writeFileSync replaces the file contents but leaves the directory and
// its permissions alone, so a second run produces the identical bytes.
writeFileSync(outPath, entry, "utf8");

// Step 7: Report what was written, so a human or a log can confirm it.
// Printing the character count makes the gate check visible in the run.
console.log(`wrote ${outPath} (${entry.length} chars)`);
console.log(`output dir: ${dirname(outPath)}`);
