import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Headline From Crypto's Last Day — chosen headline:
// "CRYPTO, 17, DIES SURROUNDED BY LOVED ONES WHO HAD ALREADY SOLD"
//
// A newspaper obituary headline: crypto dies at 17 (Bitcoin's age in
// 2026), and the dark twist is that the mourners had already sold —
// everyone loved it, nobody held it to the end.
const HEADLINE =
  "CRYPTO, 17, DIES SURROUNDED BY LOVED ONES WHO HAD ALREADY SOLD";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

  try {
    mkdirSync(outDir, { recursive: true });
  } catch (err) {
    console.error(`failed to create output directory ${outDir}:`, err);
    process.exit(1);
  }

  const outPath = join(outDir, "entry.txt");

  try {
    writeFileSync(outPath, HEADLINE + "\n", "utf8");
  } catch (err) {
    console.error(`failed to write ${outPath}:`, err);
    process.exit(1);
  }

  console.log(`wrote ${HEADLINE.length} characters to ${outPath}`);
}

main();
