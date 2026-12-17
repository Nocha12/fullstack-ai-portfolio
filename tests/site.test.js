const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const file = name => fs.readFileSync(path.join(root, name));
const read = name => file(name).toString("utf8");
const html = read("index.html");
const css = read("styles.css");
const script = read("script.js");
const ids = Array.from(html.matchAll(/\bid="([^"]+)"/g), match => match[1]);
const ieee = "https://ieeexplore.ieee.org/document/11799221/";

test("the Korean page keeps each project readable without JavaScript", () => {
  assert.match(html, /<html lang="ko">/);
  assert.match(html, /<title>양준석 풀스택 AI 포트폴리오/);
  const rows = Array.from(html.matchAll(/<details class="case [^"]+" id="([^"]+)">\s*<summary>([\s\S]*?)<\/summary>/g));
  assert.deepEqual(rows.map(match => match[1]), ["ikms", "ezon", "secuops", "calpas", "geni", "essay", "news", "sona"]);
  const names = ["ikmsRAG", "이지온(EZON)", "SecuOps", "CALPAS AIDL", "지니티처 · 지니클래스", "AI Essay Assist", "육군 공보 sLM 분석 플랫폼", "SONA.AI"];
  rows.forEach(([, id, summary], index) => {
    assert.ok(summary.replace(/<[^>]*>/g, "").includes(names[index]), id);
    assert.match(summary, /class="hook">[^<]+/);
  });
  assert.doesNotMatch(html, /href="#resume"|Resume Narrative|이력서에 들어갈 핵심 문장|file:\/\/|localhost/);
  assert.doesNotMatch(html, /힌트|오답노트|손풀이|이은승|OpenClaw|오픈클로|숏츠|유튜브/i);
});

test("every anchor points to a unique target or a real local asset or HTTPS/mailto URL", () => {
  assert.equal(ids.length, new Set(ids).size);
  for (const [, url] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
    if (url.startsWith("#")) assert.ok(ids.includes(url.slice(1)), url);
    else if (url.startsWith("https://")) assert.ok(new URL(url).hostname);
    else if (url.startsWith("mailto:")) assert.ok(url.includes("@"), url);
    else assert.ok(file(url.split("?")[0]).length > 0, url);
  }
  for (const [, url] of css.matchAll(/url\("([^"]+)"\)/g)) {
    assert.equal(file(url).subarray(0, 4).toString(), "wOF2");
  }
  assert.ok(ids.includes("stack"));
});

test("the photo fallback and the two layouts represent exactly 4,000 marks", () => {
  const matrix = vm.runInNewContext(read("assets/portrait-data.js") + "\nportraitInk");
  assert.equal(matrix.length, 100);
  assert.ok(matrix.every(row => /^[.0-9a-z]{78}$/.test(row)));
  assert.equal(matrix.join("").replaceAll(".", "").length, 4000);
  assert.match(html, /class="fallback" src="assets\/profile-junseok\.jpeg"[^>]+alt="양준석 프로필 사진"/);
  assert.match(html, /aria-controls="dots"/);
  assert.match(html, /100명씩, 총 40묶음/);
  assert.match(script, /prefers-reduced-motion: reduce/);
  assert.match(css, /:focus-visible/);
});

test("project outcomes stay consistent with the submitted resume", () => {
  assert.match(html, /ikmsRAG[\s\S]*MCP[\s\S]*본인 승인/);
  assert.match(html, /이지온\(EZON\)[\s\S]*강사 15명[\s\S]*16\.8원[\s\S]*9\.6원/);
  assert.match(html, /운영 환경[\s\S]*4,000명/);
  assert.match(html, /합산 분석 처리량[\s\S]*약 29 FPS[\s\S]*약 50 FPS/);
  assert.match(html, /지니티처[\s\S]*3만 8천 문항[\s\S]*오류 4건/);
  assert.match(html, /실증 환경[\s\S]*커넥터 13개[\s\S]*약 5,275만 건/);
  const daily = Array.from(html.matchAll(/--value: (\d+)/g), match => Number(match[1]));
  assert.equal(daily.length, 30);
  assert.equal(Math.max(...daily), 230);
  assert.ok(Math.abs(daily.reduce((a, b) => a + b, 0) - 5275) <= daily.length / 2);
});

test("IEEE and DOI links identify the same ACII paper", () => {
  assert.equal(html.split('href="' + ieee + '"').length - 1, 2);
  assert.ok(html.includes('href="https://doi.org/10.1109/ACII71584.2026.11799221"'));
  assert.match(html, /Comparative and Non-Comparative Auxiliary Signals[\s\S]*Junseok Yang, Ja-Hee Kim/);
});

test("project images can open at their original size and keep their aspect ratio", () => {
  const matches = Array.from(html.matchAll(/<a[^>]*href="(assets\/[^"]+\.png)"[^>]*>\s*<figure>\s*<img src="\1" width="(\d+)" height="(\d+)"[^>]*alt="[^"]+"/g));
  assert.equal(matches.length, 4);
  assert.equal((html.match(/<figcaption>[^<]+<span class="original">원본 보기/g) || []).length, 4);
  for (const [, name, width, height] of matches) {
    const png = file(name);
    assert.equal(png.readUInt32BE(16), Number(width), name);
    assert.equal(png.readUInt32BE(20), Number(height), name);
  }
  assert.match(css, /\.news img\s*\{[^}]*object-fit:\s*contain/);
  assert.match(css, /@media \(max-width:[\s\S]*\.inside \{ grid-template-columns: 1fr/);
});

test("print and download keep the complete, shareable A4 edition", () => {
  assert.match(html, /download="[^"]+\.pdf" href="portfolio\.pdf/);
  assert.match(html, /data-action="print"/);
  assert.match(css, /@page\s*\{\s*size: A4/);
  assert.match(css, /@media print[\s\S]*print-color-adjust: exact/);
  assert.match(script, /window\.print\(\)/);
  assert.match(script, /beforeprint[\s\S]*afterprint/);
  const pdf = file("portfolio.pdf");
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
  assert.ok(pdf.equals(file("verification/portfolio.pdf")));
  const data = pdf.toString("latin1");
  assert.equal((data.match(/\/Type\s*\/Page\b/g) || []).length, 5);
  assert.ok(data.includes(ieee));
  assert.doesNotMatch(data, /file:\/\/|\/Users\//);
});

test("local viewing, publishing and PDF generation are documented", () => {
  const readme = read("README.md");
  for (const term of ["GitHub Pages", "index.html", "portfolio.pdf", "tools/export_pdf.py"]) {
    assert.ok(readme.includes(term), term);
  }
});
