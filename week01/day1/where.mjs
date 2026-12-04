import { execFileSync } from "node:child_process";

const name = process.argv[2] ?? "node";

try {
  const result = execFileSync("where.exe", [name], { encoding: "utf8" });
  console.log(result.trim());
} catch {
  console.log(`${name} not found`);
}