// The Useless Invention Pitch Tank — entry program.
//
// Writes one single-line pitch (200 characters or fewer) to
// /output/entry.txt. The pitch sells a completely useless everyday
// invention: a named object, an ordinary job it does worse than
// nothing, and a straight face throughout.
import { mkdirSync, writeFileSync } from "node:fs";

// The pitch. One line, spoken to the investor, closing on its
// strongest beat.
const pitch =
  "The UnToaster: it takes your toast and gently returns it to bread, because every morning deserves a second chance. Investors, the future of breakfast is raw.";

// The gate only accepts 1 to 200 characters, so fail loudly instead
// of writing an entry the scorer would refuse.
if ([...pitch].length > 200 || pitch.trim().length === 0) {
  throw new Error("pitch must be 1 to 200 characters");
}

// The grader reads the entry from /output/entry.txt.
const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, pitch, "utf8");
