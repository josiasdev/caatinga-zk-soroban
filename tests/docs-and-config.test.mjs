import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

test("documentation, license, env example, and vercel config exist", () => {
  const files = [
    "README.md",
    "README.pt.md",
    "README.es.md",
    "FRICTION_LOG.md",
    "METRICS.md",
    "LICENSE",
    ".env.example",
    "vercel.json",
  ];

  for (const rel of files) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `Missing ${rel}`);
  }
});

test("vercel.json configures Vite dist output and SPA rewrite", () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, "vercel.json"), "utf8"));
  assert.equal(cfg.framework, "vite");
  assert.equal(cfg.outputDirectory, "dist");
  assert.ok(Array.isArray(cfg.rewrites) && cfg.rewrites.length > 0);
});
