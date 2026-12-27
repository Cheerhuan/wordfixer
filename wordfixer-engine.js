// WordFixer Engine — Pure JS AI-text -> clean structured blocks + real OOXML .docx builder
// Zero external dependencies. Runs identically in Browser and Node.js.
(function (root) {
  "use strict";

  const THEMES = {
    business: {
      id: "business",
      label: "石板極簡",
      font: "Microsoft JhengHei",
      fontFallback: "PingFang TC",
      primary: "1D1D1F",
      accent: "4F46E5",
      ink: "1D1D1F",
      muted: "6E6E73",
      tableHeadBg: "F5F5F7",
      tableBorder: "D2D2D7",
      quoteBg: "F5F5F7",
      codeBg: "F2F2F5",
      previewBg: "#ffffff",
      previewHeadColor: "#1d1d1f",
      previewAccent: "#4f46e5",
      previewFont: '-apple-system,"SF Pro Text","PingFang TC","Microsoft JhengHei",sans-serif',
    },
    formal: {
      id: "formal",
      label: "正式標楷",
      font: "DFKai-SB",
      fontFallback: "BiauKai",
      primary: "1D1D1F",
      accent: "3A3A3C",
      ink: "1D1D1F",
      muted: "636366",
      tableHeadBg: "F5F5F7",
      tableBorder: "AEAEB2",
      quoteBg: "F9F9FB",
      codeBg: "F2F2F5",
      previewBg: "#ffffff",
      previewHeadColor: "#1d1d1f",
      previewAccent: "#3a3a3c",
      previewFont: '"BiauKai","DFKai-SB","Kaiti TC","Noto Serif TC",serif',
    },
    editorial: {
      id: "editorial",
      label: "雜誌米白",
      font: "Microsoft JhengHei",
      fontFallback: "PingFang TC",
      primary: "3D2C24",
      accent: "9A5B3C",
      ink: "2C2623",
      muted: "7A6F68",
      tableHeadBg: "F7F3EE",
      tableBorder: "E4DBD0",
      quoteBg: "FAF6F1",
      codeBg: "F4EFEA",
      previewBg: "#fdfbf8",
      previewHeadColor: "#3d2c24",
      previewAccent: "#9a5b3c",
      previewFont: '-apple-system,"SF Pro Text","PingFang TC","Microsoft JhengHei",sans-serif',
    },
    minimal: {
      id: "minimal",
      label: "純粹黑白",
      font: "Microsoft JhengHei",
      fontFallback: "PingFang TC",
      primary: "000000",
      accent: "1D1D1F",
      ink: "1D1D1F",
      muted: "6E6E73",
      tableHeadBg: "F5F5F7",
      tableBorder: "D2D2D7",
      quoteBg: "F5F5F7",
      codeBg: "F2F2F5",
      previewBg: "#ffffff",
      previewHeadColor: "#000000",
      previewAccent: "#1d1d1f",
      previewFont: '-apple-system,"SF Pro Text","PingFang TC","Microsoft JhengHei",sans-serif',
    },
  };

  const SAMPLES = {
    meeting: `好的！沒問題！以下為您整理的本週專案進度會議紀錄，希望對您有幫助：

# 2026 Q4 官網改版進度會議紀錄

**會議日期**：2026 年 12 月 27 日
**參與人員**：林經理、王設計、陳工程、張企劃

## 一、本週重點結論
- 首頁視覺稿已定案，預計**下週三**進入切版階段。
- 報名表單已接通防垃圾驗證，測試期間零漏單。
- 整體上線時程維持 **2027/01/15** 不變。

> 提醒：請行銷部在週五前提供 3 張產品主圖的高解析原始檔，避免影響切版。

## 二、待辦事項分工表

| 項目 | 負責人 | 預計完成日 | 目前狀態 |
| --- | --- | --- | --- |
| 首頁主圖修圖與壓縮 | 王設計 | 12/30 | 進行中 |
| 手機版選單互動調整 | 陳工程 | 01/03 | 待啟動 |
| 上線前文案終審 | 張企劃 | 01/05 | 審核中 |

## 三、下次會議時間
1. 時間：2027/01/04（一）上午 10:00
2. 重點：驗收手機版頁面與確認對外宣傳排程

---
如果您需要我進一步幫您把這份紀錄轉成 Email 通知信，隨時告訴我喔！`,

    proposal: `當然可以！這是一份為您草擬的提案企劃大綱：

# 企業內部 AI 小工具導入提案

## 提案目標
協助行政與業務團隊減少重複文書作業，**每人每週至少省下 3 小時**手動排版與整理時間。

## 三階段執行計畫
1. **第一週（盤點）**：收集各部門最常複製貼上的 5 種報表與文件範本。
2. **第二週（試用）**：挑選 3 位種子同仁實測，記錄實際節省工時與卡關點。
3. **第三週（推廣）**：舉辦 30 分鐘午休分享會，發放懶人操作卡片。

| 評估指標 | 導入前 | 導入後目標 |
| --- | --- | --- |
| 週報排版時間 | 45 分鐘 | 10 分鐘 |
| 格式錯誤退件 | 每月 4 次 | 0 次 |

> 預算需求：優先使用零額外月費工具，預計總成本 NT$0。

祝您提案順利！有任何地方想修改都可以跟我說。`,

    study: `好的，以下是為您整理的重點筆記：

# 時間管理：番茄工作法核心重點

**番茄工作法**是一種降低拖延、維持專注的簡單節奏。

## 核心四步驟
- 挑出**唯一一件**最想完成的任務
- 設定計時器 **25 分鐘**，期間不滑手機、不切視窗
- 時間到休息 **5 分鐘**（喝水、伸展、看遠方）
- 每完成 4 個番茄，給自己 **15–30 分鐘**大休息

## 常見踩雷
1. 任務切太粗（例如寫「做完簡報」，應該改寫「完成前 3 頁大綱」）
2. 休息時繼續滑短影音，大腦沒有真正恢復

---
希望這份整理對你的學習有幫助！`,
  };

  function xmlEscape(str) {
    return String(str == null ? "" : str)
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function htmlEscape(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const GREETING_RE = /^(好的[！!，,。.\s]*|當然[可以沒問題！!，,。.\s]*|沒問題[！!，,。.\s]*|以下[是為][^：\n]{0,36}[：:]|Sure[,!.\s]+.*|Certainly[,!.\s]+.*|Here(?:'s| is)\b[^:\n]{0,40}:)/i;
  const OUTRO_RE = /^(希望這份[^。\n]{0,30}[。！!？?]?|如果[您你]需要[^。\n]{0,40}[。！!]?|有任何[問題地方][^。\n]{0,40}[。！!]?|祝[您你][^。\n]{0,30}[。！!]?|Let me know if\b.*|Feel free to\b.*)/i;

  function cleanNoise(text, removeChatter = true) {
    let lines = String(text || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n").split("\n");
    if (removeChatter) {
      // Strip up to 2 leading chatter/blank lines
      let trimmedStart = 0;
      while (lines.length && trimmedStart < 3) {
        const t = lines[0].trim();
        if (!t) { lines.shift(); continue; }
        if (GREETING_RE.test(t) && t.length < 90) { lines.shift(); trimmedStart++; continue; }
        break;
      }
      // Strip trailing chatter/blank/hr lines
      let trimmedEnd = 0;
      while (lines.length && trimmedEnd < 4) {
        const t = lines[lines.length - 1].trim();
        if (!t || /^(-{3,}|\*{3,}|_{3,})$/.test(t)) { lines.pop(); continue; }
        if (OUTRO_RE.test(t) && t.length < 90) { lines.pop(); trimmedEnd++; continue; }
        break;
      }
    }
    return lines.join("\n").trim();
  }

  // Parse inline markdown into segments: { text, bold, italic, code }
  function parseInline(text) {
    const out = [];
    const re = /(\*\*(.+?)\*\*|__(.+?)__|`([^`]+?)`|\*([^*\n]+?)\*)/g;
    let last = 0;
    let m;
    while ((m = re.exec(text)) !== null) {
      if (m.index > last) out.push({ text: text.slice(last, m.index) });
      if (m[2] !== undefined) out.push({ text: m[2], bold: true });
      else if (m[3] !== undefined) out.push({ text: m[3], bold: true });
      else if (m[4] !== undefined) out.push({ text: m[4], code: true });
      else if (m[5] !== undefined) out.push({ text: m[5], italic: true });
      last = re.lastIndex;
    }
    if (last < text.length) out.push({ text: text.slice(last) });
    return out.length ? out : [{ text: "" }];
  }

  function splitTableRow(line) {
    let s = line.trim();
    if (s.startsWith("|")) s = s.slice(1);
    if (s.endsWith("|")) s = s.slice(0, -1);
    return s.split("|").map(c => c.trim());
  }

  function isTableSep(line) {
    const s = line.trim();
    if (!s.includes("-") || !s.includes("|")) return false;
    return /^\|?(\s*:?-{2,}:?\s*\|)+\s*:?-{2,}:?\s*\|?$/.test(s);
  }

  function parseBlocks(rawText, opts = {}) {
    const removeChatter = opts.removeChatter !== false;
    const convertTables = opts.convertTables !== false;
    const text = cleanNoise(rawText, removeChatter);
    if (!text) return [];

    const lines = text.split("\n");
    const blocks = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];
      const trimmed = line.trim();

      if (!trimmed) { i++; continue; }

      // Fenced code block
      if (trimmed.startsWith("```")) {
        const codeLines = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith("```")) {
          codeLines.push(lines[i]);
          i++;
        }
        i++; // skip closing ```
        blocks.push({ type: "code", text: codeLines.join("\n") });
        continue;
      }

      // Horizontal rule
      if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
        blocks.push({ type: "hr" });
        i++;
        continue;
      }

      // Heading
      const hMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
      if (hMatch) {
        blocks.push({ type: "heading", level: Math.min(3, hMatch[1].length), text: hMatch[2].replace(/\s+#+\s*$/, "").trim() });
        i++;
        continue;
      }

      // Table
      if (convertTables && trimmed.includes("|") && i + 1 < lines.length && isTableSep(lines[i + 1])) {
        const headers = splitTableRow(trimmed);
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].trim().includes("|") && lines[i].trim() !== "") {
          const row = splitTableRow(lines[i]);
          while (row.length < headers.length) row.push("");
          rows.push(row.slice(0, headers.length));
          i++;
        }
        blocks.push({ type: "table", headers, rows });
        continue;
      }

      // Blockquote
      if (/^>\s?/.test(trimmed)) {
        const qLines = [];
        while (i < lines.length && /^>\s?/.test(lines[i].trim())) {
          qLines.push(lines[i].trim().replace(/^>\s?/, ""));
          i++;
        }
        blocks.push({ type: "quote", text: qLines.join(" ") });
        continue;
      }

      // Bullet list
      if (/^[-*•]\s+/.test(trimmed)) {
        const items = [];
        while (i < lines.length && /^[-*•]\s+/.test(lines[i].trim())) {
          items.push(lines[i].trim().replace(/^[-*•]\s+/, ""));
          i++;
        }
        blocks.push({ type: "ul", items });
        continue;
      }

      // Numbered list
      if (/^\d+[.)、]\s*/.test(trimmed)) {
        const items = [];
        while (i < lines.length && /^\d+[.)、]\s*/.test(lines[i].trim())) {
          items.push(lines[i].trim().replace(/^\d+[.)、]\s*/, ""));
          i++;
        }
        blocks.push({ type: "ol", items });
        continue;
      }

      // Paragraph (collect consecutive plain lines)
      const pLines = [];
      while (i < lines.length) {
        const cur = lines[i].trim();
        if (!cur || /^(#{1,4}\s+|[-*•]\s+|\d+[.)、]\s*|>\s?|```|-{3,}|\*{3,})/.test(cur)) break;
        if (convertTables && cur.includes("|") && i + 1 < lines.length && isTableSep(lines[i + 1])) break;
        pLines.push(cur);
        i++;
      }
      blocks.push({ type: "p", text: pLines.join(" ") });
    }

    return blocks;
  }

  function renderPreviewHtml(blocks, themeId = "business") {
    const T = THEMES[themeId] || THEMES.business;
    const inlineToHtml = s => parseInline(s).map(seg => {
      const t = htmlEscape(seg.text);
      if (seg.code) return `<code style="background:${"#" + T.codeBg};padding:1px 5px;border-radius:4px;font-family:ui-monospace,monospace;font-size:0.9em;">${t}</code>`;
      let out = t;
      if (seg.bold) out = `<strong>${out}</strong>`;
      if (seg.italic) out = `<em>${out}</em>`;
      return out;
    }).join("");

    if (!blocks.length) {
      return `<p style="color:#9ca3af;text-align:center;padding:40px 10px;">在左側貼上 AI 回覆，這裡會立刻出現整理好的 Word 預覽 ✨</p>`;
    }

    return blocks.map(b => {
      if (b.type === "heading") {
        if (b.level === 1) return `<h1 style="font-size:21px;font-weight:800;color:${T.previewHeadColor};margin:0 0 12px;padding-bottom:8px;border-bottom:2px solid ${T.previewAccent};">${inlineToHtml(b.text)}</h1>`;
        if (b.level === 2) return `<h2 style="font-size:16.5px;font-weight:800;color:${T.previewHeadColor};margin:18px 0 8px;">${inlineToHtml(b.text)}</h2>`;
        return `<h3 style="font-size:14.5px;font-weight:750;color:${"#" + T.ink};margin:14px 0 6px;">${inlineToHtml(b.text)}</h3>`;
      }
      if (b.type === "p") {
        return `<p style="margin:0 0 9px;line-height:1.72;color:${"#" + T.ink};">${inlineToHtml(b.text)}</p>`;
      }
      if (b.type === "ul") {
        return `<ul style="margin:4px 0 12px 22px;line-height:1.7;">${b.items.map(it => `<li style="margin-bottom:4px;">${inlineToHtml(it)}</li>`).join("")}</ul>`;
      }
      if (b.type === "ol") {
        return `<ol style="margin:4px 0 12px 22px;line-height:1.7;">${b.items.map(it => `<li style="margin-bottom:4px;">${inlineToHtml(it)}</li>`).join("")}</ol>`;
      }
      if (b.type === "quote") {
        return `<blockquote style="margin:10px 0 12px;padding:10px 14px;background:${"#" + T.quoteBg};border-left:4px solid ${T.previewAccent};color:${"#" + T.muted};border-radius:0 8px 8px 0;">${inlineToHtml(b.text)}</blockquote>`;
      }
      if (b.type === "code") {
        return `<pre style="margin:10px 0 12px;padding:12px 14px;background:${"#" + T.codeBg};border-radius:8px;overflow-x:auto;font-family:ui-monospace,SFMono-Regular,monospace;font-size:12.5px;line-height:1.55;">${htmlEscape(b.text)}</pre>`;
      }
      if (b.type === "hr") {
        return `<hr style="border:none;border-top:1px solid ${"#" + T.tableBorder};margin:16px 0;">`;
      }
      if (b.type === "table") {
        const ths = b.headers.map(h => `<th style="background:${"#" + T.tableHeadBg};border:1px solid ${"#" + T.tableBorder};padding:7px 10px;text-align:left;font-weight:750;color:${T.previewHeadColor};">${inlineToHtml(h)}</th>`).join("");
        const trs = b.rows.map(r => `<tr>${r.map(c => `<td style="border:1px solid ${"#" + T.tableBorder};padding:7px 10px;vertical-align:top;">${inlineToHtml(c)}</td>`).join("")}</tr>`).join("");
        return `<table style="width:100%;border-collapse:collapse;margin:10px 0 14px;font-size:13.5px;"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table>`;
      }
      return "";
    }).join("\n");
  }

  // Build WordprocessingML runs for inline segments
  function runsXml(text, T, extra = {}) {
    const segs = parseInline(text);
    const baseSize = extra.size || 22; // half-points (22 = 11pt)
    const baseColor = extra.color || T.ink;
    const baseBold = Boolean(extra.bold);
    return segs.map(seg => {
      const rPr = [];
      const fontName = seg.code ? "Consolas" : T.font;
      rPr.push(`<w:rFonts w:ascii="${fontName}" w:hAnsi="${fontName}" w:eastAsia="${seg.code ? T.font : T.font}"/>`);
      if (baseBold || seg.bold) rPr.push("<w:b/>");
      if (seg.italic || extra.italic) rPr.push("<w:i/>");
      rPr.push(`<w:color w:val="${seg.code ? "0F172A" : baseColor}"/>`);
      rPr.push(`<w:sz w:val="${seg.code ? Math.max(18, baseSize - 2) : baseSize}"/>`);
      rPr.push(`<w:szCs w:val="${seg.code ? Math.max(18, baseSize - 2) : baseSize}"/>`);
      if (seg.code) rPr.push(`<w:shd w:val="clear" w:color="auto" w:fill="${T.codeBg}"/>`);
      return `<w:r><w:rPr>${rPr.join("")}</w:rPr><w:t xml:space="preserve">${xmlEscape(seg.text)}</w:t></w:r>`;
    }).join("");
  }

  function buildDocumentXml(blocks, themeId = "business") {
    const T = THEMES[themeId] || THEMES.business;
    const parts = [];

    for (const b of blocks) {
      if (b.type === "heading") {
        const sizeMap = { 1: 36, 2: 28, 3: 24 };
        const beforeMap = { 1: 80, 2: 260, 3: 180 };
        const pBdr = b.level === 1
          ? `<w:pBdr><w:bottom w:val="single" w:sz="12" w:space="6" w:color="${T.accent}"/></w:pBdr>`
          : "";
        parts.push(`<w:p><w:pPr><w:pStyle w:val="Heading${b.level}"/><w:spacing w:before="${beforeMap[b.level]}" w:after="100"/>${pBdr}</w:pPr>${runsXml(b.text, T, { size: sizeMap[b.level], bold: true, color: b.level === 3 ? T.ink : T.primary })}</w:p>`);
      } else if (b.type === "p") {
        parts.push(`<w:p><w:pPr><w:spacing w:after="120" w:line="320" w:lineRule="auto"/></w:pPr>${runsXml(b.text, T)}</w:p>`);
      } else if (b.type === "ul") {
        for (const it of b.items) {
          parts.push(`<w:p><w:pPr><w:ind w:left="420" w:hanging="220"/><w:spacing w:after="70" w:line="300" w:lineRule="auto"/></w:pPr>${runsXml("•  ", T, { bold: true, color: T.accent })}${runsXml(it, T)}</w:p>`);
        }
      } else if (b.type === "ol") {
        b.items.forEach((it, idx) => {
          parts.push(`<w:p><w:pPr><w:ind w:left="460" w:hanging="260"/><w:spacing w:after="70" w:line="300" w:lineRule="auto"/></w:pPr>${runsXml(`${idx + 1}.  `, T, { bold: true, color: T.accent })}${runsXml(it, T)}</w:p>`);
        });
      } else if (b.type === "quote") {
        parts.push(`<w:p><w:pPr><w:ind w:left="260" w:right="180"/><w:spacing w:before="100" w:after="140" w:line="300" w:lineRule="auto"/><w:shd w:val="clear" w:color="auto" w:fill="${T.quoteBg}"/><w:pBdr><w:left w:val="single" w:sz="20" w:space="10" w:color="${T.accent}"/></w:pBdr></w:pPr>${runsXml(b.text, T, { color: T.muted })}</w:p>`);
      } else if (b.type === "code") {
        const cLines = String(b.text || "").split("\n");
        for (const cl of cLines) {
          parts.push(`<w:p><w:pPr><w:ind w:left="200" w:right="200"/><w:spacing w:after="0" w:line="260" w:lineRule="auto"/><w:shd w:val="clear" w:color="auto" w:fill="${T.codeBg}"/></w:pPr><w:r><w:rPr><w:rFonts w:ascii="Consolas" w:hAnsi="Consolas" w:eastAsia="${T.font}"/><w:sz w:val="19"/><w:color w:val="0F172A"/></w:rPr><w:t xml:space="preserve">${xmlEscape(cl || " ")}</w:t></w:r></w:p>`);
        }
        parts.push(`<w:p><w:pPr><w:spacing w:after="80"/></w:pPr></w:p>`);
      } else if (b.type === "hr") {
        parts.push(`<w:p><w:pPr><w:spacing w:before="100" w:after="120"/><w:pBdr><w:bottom w:val="single" w:sz="6" w:space="1" w:color="${T.tableBorder}"/></w:pBdr></w:pPr></w:p>`);
      } else if (b.type === "table") {
        const colCount = Math.max(1, b.headers.length);
        const colW = Math.floor(9000 / colCount);
        const tblPr = `<w:tblPr><w:tblW w:w="9000" w:type="dxa"/><w:tblBorders>
          <w:top w:val="single" w:sz="6" w:color="${T.tableBorder}"/>
          <w:left w:val="single" w:sz="6" w:color="${T.tableBorder}"/>
          <w:bottom w:val="single" w:sz="6" w:color="${T.tableBorder}"/>
          <w:right w:val="single" w:sz="6" w:color="${T.tableBorder}"/>
          <w:insideH w:val="single" w:sz="4" w:color="${T.tableBorder}"/>
          <w:insideV w:val="single" w:sz="4" w:color="${T.tableBorder}"/>
        </w:tblBorders><w:tblCellMar><w:top w:w="90" w:type="dxa"/><w:bottom w:w="90" w:type="dxa"/><w:left w:w="130" w:type="dxa"/><w:right w:w="130" w:type="dxa"/></w:tblCellMar></w:tblPr>`;
        const grid = `<w:tblGrid>${b.headers.map(() => `<w:gridCol w:w="${colW}"/>`).join("")}</w:tblGrid>`;
        const hdrCells = b.headers.map(h => `<w:tc><w:tcPr><w:tcW w:w="${colW}" w:type="dxa"/><w:shd w:val="clear" w:color="auto" w:fill="${T.tableHeadBg}"/></w:tcPr><w:p><w:pPr><w:spacing w:after="0"/></w:pPr>${runsXml(h, T, { bold: true, color: T.primary, size: 21 })}</w:p></w:tc>`).join("");
        const dataRows = b.rows.map(r => `<w:tr>${r.map(c => `<w:tc><w:tcPr><w:tcW w:w="${colW}" w:type="dxa"/></w:tcPr><w:p><w:pPr><w:spacing w:after="0"/></w:pPr>${runsXml(c, T, { size: 21 })}</w:p></w:tc>`).join("")}</w:tr>`).join("");
        parts.push(`<w:tbl>${tblPr}${grid}<w:tr>${hdrCells}</w:tr>${dataRows}</w:tbl><w:p><w:pPr><w:spacing w:after="100"/></w:pPr></w:p>`);
      }
    }

    // Standard A4 margins (11906 x 16838 dxa)
    const sectPr = `<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="720" w:footer="720"/></w:sectPr>`;
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>${parts.join("")}${sectPr}</w:body>
</w:document>`;
  }

  function buildStylesXml(themeId = "business") {
    const T = THEMES[themeId] || THEMES.business;
    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:style w:type="paragraph" w:default="1" w:styleId="Normal">
    <w:name w:val="Normal"/>
    <w:rPr><w:rFonts w:ascii="${T.font}" w:hAnsi="${T.font}" w:eastAsia="${T.font}"/><w:sz w:val="22"/><w:color w:val="${T.ink}"/></w:rPr>
  </w:style>
  <w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:pPr><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/><w:sz w:val="36"/><w:color w:val="${T.primary}"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:pPr><w:outlineLvl w:val="1"/></w:pPr><w:rPr><w:b/><w:sz w:val="28"/><w:color w:val="${T.primary}"/></w:rPr></w:style>
  <w:style w:type="paragraph" w:styleId="Heading3"><w:name w:val="heading 3"/><w:basedOn w:val="Normal"/><w:pPr><w:outlineLvl w:val="2"/></w:pPr><w:rPr><w:b/><w:sz w:val="24"/><w:color w:val="${T.ink}"/></w:rPr></w:style>
</w:styles>`;
  }

  // ---- Pure JS minimal ZIP writer (STORE method, CRC32) ----
  const CRC_TABLE = (() => {
    const tbl = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let j = 0; j < 8; j++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      tbl[i] = c >>> 0;
    }
    return tbl;
  })();

  function crc32(bytes) {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) {
      c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    }
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  function u16(v) { return [v & 0xFF, (v >>> 8) & 0xFF]; }
  function u32(v) { return [v & 0xFF, (v >>> 8) & 0xFF, (v >>> 16) & 0xFF, (v >>> 24) & 0xFF]; }

  function createZipBytes(files) {
    const enc = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const file of files) {
      const nameBytes = enc.encode(file.name);
      const dataBytes = typeof file.content === "string" ? enc.encode(file.content) : file.content;
      const crc = crc32(dataBytes);
      const len = dataBytes.length;

      // Local file header (30 bytes + name)
      const localHdr = new Uint8Array([
        0x50, 0x4b, 0x03, 0x04, // sig
        ...u16(20),             // version needed
        ...u16(0x0800),         // UTF-8 flag
        ...u16(0),              // STORE
        ...u16(0), ...u16(0x5421), // mod time/date
        ...u32(crc),
        ...u32(len),
        ...u32(len),
        ...u16(nameBytes.length),
        ...u16(0),
      ]);
      localParts.push(localHdr, nameBytes, dataBytes);

      // Central directory header (46 bytes + name)
      const centralHdr = new Uint8Array([
        0x50, 0x4b, 0x01, 0x02,
        ...u16(20), ...u16(20),
        ...u16(0x0800),
        ...u16(0),
        ...u16(0), ...u16(0x5421),
        ...u32(crc),
        ...u32(len),
        ...u32(len),
        ...u16(nameBytes.length),
        ...u16(0), ...u16(0),
        ...u16(0), ...u16(0),
        ...u32(0),
        ...u32(offset),
      ]);
      centralParts.push(centralHdr, nameBytes);

      offset += localHdr.length + nameBytes.length + dataBytes.length;
    }

    const centralSize = centralParts.reduce((s, a) => s + a.length, 0);
    const eocd = new Uint8Array([
      0x50, 0x4b, 0x05, 0x06,
      ...u16(0), ...u16(0),
      ...u16(files.length), ...u16(files.length),
      ...u32(centralSize),
      ...u32(offset),
      ...u16(0),
    ]);

    const totalLen = offset + centralSize + eocd.length;
    const out = new Uint8Array(totalLen);
    let pos = 0;
    for (const part of [...localParts, ...centralParts, eocd]) {
      out.set(part, pos);
      pos += part.length;
    }
    return out;
  }

  function buildDocxBytes(rawText, themeId = "business", opts = {}) {
    const blocks = parseBlocks(rawText, opts);
    const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`;
    const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;
    const docRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`;

    return createZipBytes([
      { name: "[Content_Types].xml", content: contentTypes },
      { name: "_rels/.rels", content: rootRels },
      { name: "word/_rels/document.xml.rels", content: docRels },
      { name: "word/styles.xml", content: buildStylesXml(themeId) },
      { name: "word/document.xml", content: buildDocumentXml(blocks, themeId) },
    ]);
  }

  function suggestFilename(blocks) {
    const h = blocks.find(b => b.type === "heading");
    const raw = h ? h.text : "AI整理文件";
    const safe = raw.replace(/[\\/:*?"<>|\s]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 32);
    return (safe || "AI整理文件") + ".docx";
  }

  const API = {
    THEMES,
    SAMPLES,
    cleanNoise,
    parseInline,
    parseBlocks,
    renderPreviewHtml,
    buildDocumentXml,
    buildStylesXml,
    buildDocxBytes,
    suggestFilename,
  };

  if (typeof module !== "undefined" && module.exports) module.exports = API;
  if (typeof root !== "undefined") root.WordFixer = API;
})(typeof window !== "undefined" ? window : globalThis);
