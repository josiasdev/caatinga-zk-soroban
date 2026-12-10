import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

test("essential project manifests and config files exist", () => {
  const required = [
    "package.json",
    "tsconfig.json",
    "vite.config.ts",
    "caatinga.config.ts",
    "index.html",
    "circuits/main.circom",
    "contracts/verifier/Cargo.toml",
  ];

  for (const rel of required) {
    assert.ok(fs.existsSync(path.join(ROOT, rel)), `Expected ${rel} to exist`);
  }
});

test("package.json exposes expected scripts", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
  assert.equal(pkg.name, "caatinga-zk-soroban");
  assert.ok(pkg.scripts?.build, "Missing build script");
  assert.ok(pkg.scripts?.dev, "Missing dev script");
  assert.ok(pkg.scripts?.test, "Missing test script");
});

test("multiplier circuit declares expected signals", () => {
  const circom = fs.readFileSync(path.join(ROOT, "circuits/main.circom"), "utf8");
  assert.match(circom, /signal input a;/);
  assert.match(circom, /signal input b;/);
  assert.match(circom, /signal output c;/);
  assert.match(circom, /c <== a \* b;/);
});
