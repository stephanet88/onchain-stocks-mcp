import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

// The registry rejects a listing whose name or version differs from the npm package.
test("package.json, server.json and the server report the same name and version", () => {
  const read = (file: string): string => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
  const field = (text: string, name: string): string[] => [...text.matchAll(new RegExp(`"?${name}"?: "([^"]+)"`, "g"))].map((m) => m[1] ?? "");
  const version = field(read("package.json"), "version")[0];
  assert.deepEqual(field(read("server.json"), "version"), [version, version]);
  assert.equal(field(read("src/mcp.ts"), "version")[0], version);
  assert.equal(field(read("package.json"), "mcpName")[0], field(read("server.json"), "name")[0]);
});
