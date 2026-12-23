import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));

test("scaffolds defer video production and only request it for runnable demos", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "pf-scaffold-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const template = "templates/demo/dashboard";
  cpSync(join(root, template), join(cwd, template), { recursive: true });

  function scaffold(slot, ...args) {
    execFileSync(process.execPath, [
      join(root, "scripts/new-proto.mjs"), "--date", "2030-01-02", "--title", "Example", "--template", "none", ...args,
    ], { cwd });
    const dir = join(cwd, "prototypes", `2030-01-02-${slot}-example`);
    assert.equal(existsSync(join(dir, "demo/index.html")), !args.includes("--no-demo"));
    return readFileSync(join(dir, "spec/qa-checklist.md"), "utf8");
  }

  const idea = scaffold("p001", "--no-demo");
  assert.doesNotMatch(idea, /영상|produce\.mjs/);
  const demo = scaffold("p002");
  assert.ok(demo.startsWith(idea));
  assert.ok(demo.includes("`node video/produce.mjs 2030-01-02-p002`"));
  assert.ok(demo.includes("`node video/produce.mjs --check 2030-01-02-p002`"));
  // A scaffold with a demo entry point still needs its own film before it can pass.
  cpSync(join(root, "video/produce.mjs"), join(cwd, "video/produce.mjs"));
  const check = spawnSync(process.execPath, ["video/produce.mjs", "--check", "2030-01-02-p002"], {
    cwd, encoding: "utf8",
  });
  assert.equal(check.status, 1);
  assert.match(check.stderr, /2030-01-02-p002: expected one editable video/);
  assert.equal(existsSync(join(cwd, "site/public/previews")), false);
  assert.equal(existsSync(join(cwd, "video/out")), false);
});
