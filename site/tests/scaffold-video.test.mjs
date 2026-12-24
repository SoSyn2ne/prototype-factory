import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../../", import.meta.url));

test("daily reruns reuse their Korea date, skip repeats and never spill into a ninth slot", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "pf-daily-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const now = new Date(Date.now() + 9 * 3600000);
  const date = now.toISOString().slice(0, 10);
  // Make the host's local date different from Korea's throughout the day.
  const env = { ...process.env, TZ: now.getUTCHours() < 21 ? "Etc/GMT+12" : "Pacific/Kiritimati" };
  function create(n, ...args) {
    return execFileSync(process.execPath, [
      join(root, "scripts/new-proto.mjs"), "--title", `아이디어 ${n}`, "--template", "none",
      "--no-demo", ...args,
    ], { cwd, env, encoding: "utf8" });
  }

  assert.ok(create(1, "--slug", "idea-1", "--status", "phase-a").includes(`${date}-p001`));
  function markDemo(folder) {
    const file = join(cwd, "prototypes", folder, "meta.json");
    const meta = JSON.parse(readFileSync(file, "utf8"));
    writeFileSync(file, JSON.stringify({ ...meta, status: "demo" }));
  }
  markDemo(`${date}-p001-idea-1`);
  assert.match(create(1, "--slug", "other-name"), /Skipped/);
  assert.match(create(2, "--slug", "idea-1"), /Skipped/);
  for (let n = 2; n <= 8; n++) {
    assert.ok(create(n, "--status", n % 2 ? "phase-a" : "phase-a-spec").includes(`${date}-p00${n}`));
  }
  assert.match(create(9), /Skipped.*p001.*p008/);
  for (const folder of readdirSync(join(cwd, "prototypes"))) markDemo(folder);
  assert.match(create(10, "--status", "phase-a"), /Skipped.*p001.*p008/);
  assert.match(create(10, "--status", "demo"), /Skipped.*p001.*p008/);
  assert.equal(readdirSync(join(cwd, "prototypes")).length, 8);
  assert.ok(create(9, "--extra").includes(`${date}-p009`));
  assert.ok(create(1, "--date", "2030-03-08", "--status", "phase-a").includes("2030-03-08-p001"));
});

test("daily scaffolds keep film checks even before their demo is implemented", (t) => {
  const cwd = mkdtempSync(join(tmpdir(), "pf-scaffold-"));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  const template = "templates/demo/dashboard";
  cpSync(join(root, template), join(cwd, template), { recursive: true });

  function scaffold(slot, ...args) {
    const title = "약속 시간 맞추기";
    const oneLiner = "출발 시간을 바꾸면 몇 분 늦을지 보여 줘요.";
    execFileSync(process.execPath, [
      join(root, "scripts/new-proto.mjs"), "--date", "2030-01-02", "--title", title,
      "--oneLiner", oneLiner, "--slug", "example", "--template", "none", ...args,
    ], { cwd });
    const dir = join(cwd, "prototypes", `2030-01-02-${slot}-example`);
    const meta = JSON.parse(readFileSync(join(dir, "meta.json"), "utf8"));
    assert.equal(meta.title, title);
    assert.equal(meta.oneLiner, oneLiner);
    assert.equal(existsSync(join(dir, "demo/index.html")), !args.includes("--no-demo"));
    return readFileSync(join(dir, "spec/qa-checklist.md"), "utf8");
  }

  const idea = scaffold("p001", "--no-demo");
  assert.ok(idea.includes("../../../docs/HARNESS.md#idea-presentation"));
  assert.ok(idea.includes("site/lib/idea-captions.json"));
  assert.match(idea, /메인.*상세.*제목.*한 줄 설명/);
  assert.match(idea, /세 단계.*그림/);
  assert.match(idea, /관계 그래프/);
  assert.match(idea, /예시.*출처/);
  assert.match(idea, /AI.*프롬프트/);
  assert.doesNotMatch(idea, /영상|produce\.mjs/);
  const demo = scaffold("p002");
  assert.ok(demo.startsWith(idea));
  assert.ok(demo.includes("`node video/produce.mjs 2030-01-02-p002`"));
  assert.ok(demo.includes("`node video/produce.mjs --check 2030-01-02-p002`"));
  const daily = scaffold("p003", "--status", "phase-a", "--no-demo");
  assert.ok(daily.includes("`node video/produce.mjs --check 2030-01-02-p003`"));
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
