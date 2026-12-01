import { mkdirSync, writeFileSync } from "node:fs";

const PARTS = [
  "My car updated overnight",
  "and moved the indicators",
  "into a submenu.",
];
const LINE = PARTS.join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
