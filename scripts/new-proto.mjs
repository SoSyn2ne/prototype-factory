#!/usr/bin/env node
/**
 * new-proto.mjs
 *
 * Create a new daily prototype folder with spec templates.
 *
 * Usage:
 *   node scripts/new-proto.mjs --title "..." --oneLiner "..." --slug "..." --tags ai,productivity
 *   node scripts/new-proto.mjs --title "..." --template auth
 *   node scripts/new-proto.mjs --title "..." --demo-template landing
 *   node scripts/new-proto.mjs --title "..." --no-demo
 *   node scripts/new-proto.mjs --title "..." --extra  # independent project after daily slots
 *
 * Notes:
 * - Does not call any external APIs.
 * - Deterministic scaffolding for factory automation.
 */

import fs from "node:fs";
import path from "node:path";

// Daily slots remain occupied when an idea becomes a playable demo.
const dailyStatuses = ["phase-a", "phase-a-spec", "demo"];

function die(msg) {
  console.error(msg);
  process.exit(1);
}

function argValue(args, name, fallback = "") {
  const idx = args.indexOf(name);
  if (idx === -1) return fallback;
  const v = args[idx + 1];
  if (!v || v.startsWith("--")) return fallback;
  return v;
}

function argFlag(args, name) {
  return args.includes(name);
}

function escapeHtml(input) {
  return String(input || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function toSlug(input) {
  return String(input || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function pad(n, width) {
  return String(n).padStart(width, "0");
}

function todayKST() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Seoul" }).format(new Date());
}

function readJson(p) {
  return JSON.parse(fs.readFileSync(p, "utf8"));
}

function writeFile(p, content) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content, "utf8");
}

function copyDirectory(srcDir, dstDir) {
  fs.mkdirSync(dstDir, { recursive: true });
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(srcDir, entry.name);
    const dstPath = path.join(dstDir, entry.name);
    if (entry.isDirectory()) {
      copyDirectory(srcPath, dstPath);
      continue;
    }
    if (entry.isFile()) {
      fs.copyFileSync(srcPath, dstPath);
    }
  }
}

function replaceDemoPlaceholders(html, values) {
  return html
    .replaceAll("{{TITLE}}", values.title)
    .replaceAll("{{ONELINER}}", values.oneLiner)
    .replaceAll("{{ID}}", values.id);
}

function ensureUniqueId(dateStr, { title, slug, status, extra }) {
  // Find next available pNNN for the date.
  const baseDir = path.join(process.cwd(), "prototypes");
  if (!fs.existsSync(baseDir)) fs.mkdirSync(baseDir, { recursive: true });
  const entries = fs.readdirSync(baseDir, { withFileTypes: true });
  const used = new Set();
  const daily = new Set();
  for (const e of entries) {
    if (!e.isDirectory()) continue;
    const m = e.name.match(/^([0-9]{4}-[0-9]{2}-[0-9]{2})-p(\d{3})-(.+)$/);
    if (!m || m[1] !== dateStr) continue;
    const slot = Number(m[2]);
    used.add(slot);
    if (extra || slot < 1 || slot > 8) continue;
    const file = path.join(baseDir, e.name, "meta.json");
    if (!fs.existsSync(file)) continue;
    const meta = readJson(file);
    if (!dailyStatuses.includes(meta.status)) continue;
    daily.add(slot);
    if (m[3] === slug || meta.title === title) {
      console.log(`Skipped: ${e.name} already has this daily slug or title.`);
      return null;
    }
  }
  if (daily.size === 8) {
    console.log(`Skipped: ${dateStr} daily slots p001 through p008 already exist.`);
    return null;
  }
  const limit = !extra && dailyStatuses.includes(status) ? 8 : 999;
  for (let i = 1; i <= limit; i++) {
    if (!used.has(i)) return pad(i, 3);
  }
  die(`No available pNNN slot for ${dateStr}`);
}

function main() {
  const args = process.argv.slice(2);

  const dateStr = argValue(args, "--date", todayKST());
  const title = argValue(args, "--title");
  const oneLiner = argValue(args, "--oneLiner");
  const slugIn = argValue(args, "--slug");
  const tagsIn = argValue(args, "--tags", "ai,productivity");
  const stackIn = argValue(args, "--stack", "design,docs");
  const status = argValue(args, "--status", "prototype");
  const noDemo = argFlag(args, "--no-demo");
  const demoTemplate = argValue(args, "--demo-template", "dashboard");
  const template = argValue(args, "--template", "proto");
  const templateMap = {
    auth: "auth-ui",
    map: "map-ui",
    commerce: "commerce-ui",
    proto: "proto-app",
  };
  const templateChoices = ["none", ...Object.keys(templateMap)];
  const demoTemplateChoices = ["landing", "dashboard", "form", "minimal"];

  if (!title) die("Missing --title");
  if (!templateChoices.includes(template)) {
    die(`Invalid --template "${template}". Use proto|auth|map|commerce|none`);
  }
  if (!demoTemplateChoices.includes(demoTemplate)) {
    die(`Invalid --demo-template "${demoTemplate}". Use landing|dashboard|form|minimal`);
  }
  const slug = toSlug(slugIn || title);
  if (!slug) die("Could not derive slug");

  const pNNN = ensureUniqueId(dateStr, { title, slug, status, extra: argFlag(args, "--extra") });
  if (!pNNN) return;
  const id = `${dateStr}-p${pNNN}`;
  const folderName = `${id}-${slug}`;
  const repoPath = `prototypes/${folderName}`;
  const outDir = path.join(process.cwd(), repoPath);

  if (fs.existsSync(outDir)) die(`Already exists: ${repoPath}`);

  const tags = tagsIn
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const stack = stackIn
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const meta = {
    id,
    title,
    oneLiner: oneLiner || "",
    tags,
    status,
    stack,
    repoPath,
    previewUrl: "",
    createdAt: dateStr,
  };

  if (template !== "none") {
    meta.pages = ["/", "/demo", "/spec"];
  }

  writeFile(path.join(outDir, "meta.json"), JSON.stringify(meta, null, 2) + "\n");

  writeFile(
    path.join(outDir, "README.md"),
    `# ${title}\n\n${oneLiner || ""}\n\n## Status\n- ${status}\n\n## How to use\n- This folder is a spec-first artifact. See \`spec/\`.\n\n## Links\n- Preview: ${meta.previewUrl || "(TBD)"}\n\n`
  );

  writeFile(
    path.join(outDir, "spec", "prd.md"),
    `# PRD — ${title}\n\n## Problem\n- \n\n## Target user\n- \n\n## Commercial pilot (상업 후보만)\n- 결제자 / 사용자 / 공유 대상:\n- 반복 업무 / 발생 계기·빈도:\n- 현재 시간·오류·비용: 측정 전 — 측정 방법:\n- 기존 유료 대안 / 무료 방식:\n- 한정된 납품물 / 첫 고객 접근 경로:\n- 한 고객·약 7일 파일럿 / 가격 가설:\n- 실제 결제 + 시간·오류 개선 + 사람 검토의 통과 기준:\n- 기존 도구로 충분하거나 지원 원가가 요금을 넘을 때 중단 기준:\n- 구축·예외·지원 원가 / 수정·지원 한도:\n- 재사용 부분 / 고객별 맞춤 부분 / 자동화 경계:\n- 실제 월별 납품·빈도 또는 일회성 구축:\n- 재미·실험 후보는 수익화를 강제하지 않음. docs/IDEA_BOARD.md 참고.\n\n## Constraints\n- Time:\n- Budget:\n- Platform:\n\n## Non-goals\n- \n\n## Success metrics\n- \n\n## Notes\n- \n`
  );

  writeFile(
    path.join(outDir, "spec", "assumptions.md"),
    `# Assumptions (KNOWN / ASSUMPTION / UNKNOWN)\n\n## KNOWN\n- \n\n## ASSUMPTION\n- \n\n## UNKNOWN\n- \n`
  );

  writeFile(
    path.join(outDir, "spec", "falsification.md"),
    `# Falsification checklist (5–7)\n\n1. \n2. \n3. \n4. \n5. \n6. \n7. \n`
  );

  const videoQA = noDemo && !dailyStatuses.includes(status) ? "" : `
## PF 데모와 영상
- [ ] \`demo/index.html\`에서 직접 값을 바꾸면 결과가 달라지도록 구현한다. 일일 아이디어는 동작 확인 후 \`meta.json\`의 \`status\`를 \`demo\`로 바꾼다.
- [ ] [검수 기준](../../../docs/HARNESS.md)에 따라 실제 조작과 결과를 담은 15초 영상에 소리를 넣고 편집 가능한 원본을 남긴다.
- [ ] 저장소 루트에서 \`node video/produce.mjs ${id}\`로 제작하고 \`node video/produce.mjs --check ${id}\`로 검사한다.
- [ ] 갤러리의 질문형 썸네일에 마우스를 올려 4초 무음 미리보기를 확인한다.
- [ ] 상세 페이지에서 15초 영상을 재생하고 데모를 바로 열어 같은 결과를 확인한다.
`;
  writeFile(
    path.join(outDir, "spec", "qa-checklist.md"),
    `# QA checklist\n\n## Happy path\n- \n\n## Edge cases\n- \n\n## Acceptance verification\n- \n
## [아이디어 소개](../../../docs/HARNESS.md#idea-presentation)
- [ ] 메인 카드와 상세 페이지의 제목과 한 줄 설명을 쉬운 한국어로 쓴다. \`meta.json\`과 \`site/lib/idea-captions.json\`에도 같은 문구를 넣는다.
- [ ] 상세 페이지에 입력 → 조작 → 결과를 세 단계 그림으로 보여 준다.
- [ ] 그림과 별도로 결과를 비교하는 그래프를 넣는다. 숫자로 설명하기 어려우면 선택에 따라 결과가 어떻게 달라지는지 관계 그래프로 보여 준다.
- [ ] 가정한 값은 ‘예시’로 표시하고 실제 통계에는 출처 링크와 조사 시점, 대상을 적는다. 근거 없는 숫자는 쓰지 않는다.
- [ ] AI 제작 프롬프트에도 같은 입력과 결과를 넣는다.
${videoQA}`
  );

  if (template !== "none") {
    const templateDirName = templateMap[template];
    const templateSrc = path.join(process.cwd(), "templates", "nextjs", templateDirName);
    if (!fs.existsSync(templateSrc)) {
      die(`Template not found: templates/nextjs/${templateDirName}`);
    }
    copyDirectory(templateSrc, path.join(outDir, "app"));
  }

  // Optional: create web/ placeholder when requested
  if (argFlag(args, "--with-web")) {
    writeFile(path.join(outDir, "web", "README.md"), "Placeholder for web prototype.\n");
  }

  if (!noDemo) {
    const demoTemplateSrc = path.join(process.cwd(), "templates", "demo", demoTemplate, "demo");
    if (!fs.existsSync(demoTemplateSrc)) {
      die(`Demo template not found: templates/demo/${demoTemplate}/demo`);
    }

    const demoOutDir = path.join(outDir, "demo");
    copyDirectory(demoTemplateSrc, demoOutDir);

    const demoIndexPath = path.join(demoOutDir, "index.html");
    if (fs.existsSync(demoIndexPath)) {
      const safeTitle = escapeHtml(title);
      const safeOneLiner = escapeHtml(oneLiner || "Design and build a custom demo for this prototype.");
      const safeId = escapeHtml(id);
      const html = fs.readFileSync(demoIndexPath, "utf8");
      const injectedHtml = replaceDemoPlaceholders(html, {
        title: safeTitle,
        oneLiner: safeOneLiner,
        id: safeId,
      });
      fs.writeFileSync(demoIndexPath, injectedHtml, "utf8");
    }
  }

  console.log(`Created: ${repoPath}`);
  console.log(`id: ${id}`);
  console.log(`template: ${template}`);
  console.log(`demo-template: ${noDemo ? "none (--no-demo)" : demoTemplate}`);
}

main();
