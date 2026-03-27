#!/usr/bin/env node
import { createCliFromConfigFile } from "../create-cli-from-config.js";

async function main(): Promise<void> {
  const path = process.argv[2] ?? "navmenu.json";
  await createCliFromConfigFile(path);
}

main().catch((err: unknown) => {
  console.error(err);
  process.exit(1);
});
