import { writeFileSync, mkdirSync } from "node:fs";
mkdirSync("/output", { recursive: true });
const line = "My 5-minute shortcut had a 23-minute queue of people taking the same 5-minute shortcut.";
writeFileSync("/output/entry.txt", line);
