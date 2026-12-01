import { mkdirSync, writeFileSync } from "node:fs";

// One-sentence museum wall card from the year 3026, explaining a 2026
// household object (a toaster) to future archaeologists. Deadpan, specific,
// single sentence, 1-280 chars.
const entry =
  "This 2026 toaster browned sliced bread by lowering it between glowing wires, a daily ritual its owners repeated without once questioning why breakfast required a small electric furnace.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
