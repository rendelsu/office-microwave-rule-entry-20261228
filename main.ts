import { mkdirSync, writeFileSync } from "node:fs";

const rule = "Please wipe your splatters while they're still warm: left till Friday, they harden into office archaeology, and nobody wants to excavate your Tuesday soup.";

process.umask(0o022);
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", rule, "utf8");
