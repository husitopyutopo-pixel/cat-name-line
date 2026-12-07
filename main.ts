// Cat-name entry: one original line naming a cat and the reason behind the name.
// The program writes that single line to /output/entry.txt and nothing else.
// Gate: /output/entry.txt must hold UTF-8 text between 1 and 280 characters.
// The file must contain exactly one line, with no extra lines around it.
// That line must not be blank or only white space; it carries real content.
// The entry is written as plain UTF-8 text, one line, within the length limit.
// This program is deterministic: it takes no input from anywhere.
// It uses no network, no clock, and no randomness of any kind.
// With the same fixed line, it writes the same line on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I named her Sardine because on her first night home she climbed into an empty sardine tin, curled up, and refused to come out.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
