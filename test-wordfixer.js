"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const W = require("./wordfixer-engine.js");

let pass = 0, total = 0;
function t(name, fn) {
  total++;
  try { fn(); pass++; console.log(`PASS ${name}`); }
  catch (e) { console.log(`FAIL ${name}: ${e.message}`); }
}

t("cleanNoise strips ChatGPT-style greeting and outro", () => {
  const out = W.cleanNoise("好的！以下是為您整理的重點：\n\n# 標題\n內容\n\n---\n希望這份整理對您有幫助！");
  assert.ok(!out.includes("好的！"));
  assert.ok(!out.includes("希望這份"));
  assert.ok(out.startsWith("# 標題"));
});

t("parseInline handles bold, italic, and inline code", () => {
  const segs = W.parseInline("請在 **週五** 使用 `Excel` 做 *最終* 確認");
  assert.ok(segs.some(s => s.bold && s.text === "週五"));
  assert.ok(segs.some(s => s.code && s.text === "Excel"));
  assert.ok(segs.some(s => s.italic && s.text === "最終"));
});

t("parseBlocks parses meeting sample with heading, lists, quote, and table", () => {
  const blocks = W.parseBlocks(W.SAMPLES.meeting);
  assert.ok(blocks.some(b => b.type === "heading" && b.level === 1));
  assert.ok(blocks.some(b => b.type === "ul" && b.items.length === 3));
  assert.ok(blocks.some(b => b.type === "ol" && b.items.length === 2));
  assert.ok(blocks.some(b => b.type === "quote"));
  const tbl = blocks.find(b => b.type === "table");
  assert.ok(tbl && tbl.headers.length === 4 && tbl.rows.length === 3);
});

t("parseBlocks respects convertTables=false", () => {
  const blocks = W.parseBlocks(W.SAMPLES.meeting, { convertTables: false });
  assert.ok(!blocks.some(b => b.type === "table"));
});

t("renderPreviewHtml outputs real HTML table and escapes script injection", () => {
  const blocks = W.parseBlocks("# 測試 <script>alert(1)</script>\n\n| A | B |\n| --- | --- |\n| 1 | 2 |");
  const html = W.renderPreviewHtml(blocks, "business");
  assert.ok(html.includes("<table"));
  assert.ok(!html.includes("<script>"));
  assert.ok(html.includes("&lt;script&gt;"));
});

t("buildDocxBytes creates valid PKZIP header and exports sample docx for Python validation", () => {
  const bytes = W.buildDocxBytes(W.SAMPLES.meeting, "formal");
  assert.ok(bytes instanceof Uint8Array && bytes.length > 2000);
  assert.strictEqual(bytes[0], 0x50); // P
  assert.strictEqual(bytes[1], 0x4b); // K
  assert.strictEqual(bytes[2], 0x03);
  assert.strictEqual(bytes[3], 0x04);
  const outPath = path.join(__dirname, "_test_sample.docx");
  fs.writeFileSync(outPath, Buffer.from(bytes));
});

t("suggestFilename returns clean .docx name", () => {
  const blocks = W.parseBlocks("# 2026 Q4 官網改版/報告");
  assert.strictEqual(W.suggestFilename(blocks), "2026-Q4-官網改版-報告.docx");
});

console.log(`\n${pass}/${total} PASS`);
process.exit(pass === total ? 0 : 1);
