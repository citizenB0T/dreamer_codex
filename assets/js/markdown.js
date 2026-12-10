/**
 * Parseur Markdown autonome (zéro dépendance externe) pour le portail DREAMER.
 * Prend en charge :
 * - Frontmatter YAML (--- ... ---)
 * - Titres H1–H6 avec ancres stables (accents normalisés)
 * - Encadrés enrichis (> [!MJ], [!INGAME], [!HORSJEU], [!EMI], [!SCRIPT], [!NOO], [!KERNEL], [!TIP], [!NOTE], [!IMPORTANT], [!WARNING], [!CAUTION])
 * - Bouton « Copier » automatique sur les blocs [!SCRIPT] et les blocs de code
 * - Listes imbriquées et Checklists interactives (- [ ] / - [x])
 * - Tableaux GFM avec alignement
 * - Blocs <details> / <summary> pour les FAQ dépliables
 * - Inline : gras, italique, barré, code, liens, images, <kbd>
 */
(function (global) {
  "use strict";

  const CALLOUT_DEFS = {
    MJ: { label: "Conseil Maître du Jeu", cls: "callout-mj", icon: "🎭" },
    INGAME: { label: "Séquence In-Game (TINAG)", cls: "callout-ingame", icon: "🎬" },
    HORSJEU: { label: "Séquence Hors-Jeu", cls: "callout-horsjeu", icon: "🧭" },
    EMI: { label: "Ancrage EMI & Citoyenneté", cls: "callout-emi", icon: "📌" },
    SCRIPT: { label: "Éléments de langage / À dire", cls: "callout-script", icon: "💬", copyable: true },
    NOO: { label: "Point de vue NOO (Corporate)", cls: "callout-noo", icon: "🔷" },
    KERNEL: { label: "Point de vue Le Kernel", cls: "callout-kernel", icon: "⚡" },
    TIP: { label: "Astuce", cls: "callout-tip", icon: "💡" },
    NOTE: { label: "Note", cls: "callout-note", icon: "ℹ️" },
    IMPORTANT: { label: "Important", cls: "callout-important", icon: "⭐" },
    WARNING: { label: "Attention", cls: "callout-warning", icon: "⚠️" },
    CAUTION: { label: "Vigilance critique", cls: "callout-caution", icon: "🛑" }
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function slugify(text) {
    return String(text)
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/<[^>]+>/g, "")
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-") || "section";
  }

  function sanitizeUrl(url) {
    const trimmed = String(url || "").trim();
    if (/^(https?:|mailto:|#|\.|\/)/i.test(trimmed)) {
      return trimmed;
    }
    return "#";
  }

  function parseFrontmatter(raw) {
    const text = String(raw || "").replace(/\r\n/g, "\n");
    if (!text.startsWith("---\n")) {
      return { meta: {}, body: text };
    }
    const endIdx = text.indexOf("\n---\n", 4);
    if (endIdx === -1) {
      return { meta: {}, body: text };
    }
    const fmRaw = text.slice(4, endIdx);
    const body = text.slice(endIdx + 5);
    const meta = {};
    fmRaw.split("\n").forEach((line) => {
      const m = line.match(/^([a-zA-Z0-9_-]+)\s*:\s*(.*)$/);
      if (!m) return;
      const key = m[1].trim();
      let val = m[2].trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      meta[key] = val;
    });
    return { meta, body };
  }

  function renderInline(raw) {
    if (!raw) return "";
    // Protect inline code spans first
    const codeTokens = [];
    let text = String(raw).replace(/`([^`\n]+)`/g, (_, code) => {
      const idx = codeTokens.length;
      codeTokens.push("<code>" + escapeHtml(code) + "</code>");
      return "\u0000CODE" + idx + "\u0000";
    });

    // Protect <kbd>...</kbd> and <mark>...</mark> and <br>
    const htmlTokens = [];
    text = text.replace(/<(kbd|mark)>([^<\n]+)<\/\1>/gi, (_, tag, inner) => {
      const idx = htmlTokens.length;
      const safeTag = tag.toLowerCase();
      htmlTokens.push("<" + safeTag + ">" + escapeHtml(inner) + "</" + safeTag + ">");
      return "\u0000HTML" + idx + "\u0000";
    });
    text = text.replace(/<br\s*\/?>/gi, () => {
      const idx = htmlTokens.length;
      htmlTokens.push("<br>");
      return "\u0000HTML" + idx + "\u0000";
    });

    text = escapeHtml(text);

    // Images ![alt](url)
    text = text.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+&quot;([^&]*)&quot;)?\)/g, (_, alt, url, title) => {
      const safeUrl = escapeHtml(sanitizeUrl(url));
      const titleAttr = title ? ' title="' + title + '"' : "";
      return '<img src="' + safeUrl + '" alt="' + alt + '" loading="lazy"' + titleAttr + ">";
    });

    // Links [label](url)
    text = text.replace(/\[([^\]]+)\]\(([^)\s]+)(?:\s+&quot;([^&]*)&quot;)?\)/g, (_, label, url, title) => {
      const safeUrl = sanitizeUrl(url);
      const isExternal = /^https?:/i.test(safeUrl);
      const attrs = isExternal
        ? ' target="_blank" rel="noopener noreferrer"'
        : "";
      const titleAttr = title ? ' title="' + title + '"' : "";
      const extIcon = isExternal ? '<span class="ext-arrow" aria-hidden="true">↗</span>' : "";
      return '<a href="' + escapeHtml(safeUrl) + '"' + attrs + titleAttr + ">" + label + extIcon + "</a>";
    });

    // Bold + Italic ***text***
    text = text.replace(/\*\*\*([^\*\n]+)\*\*\*/g, "<strong><em>$1</em></strong>");
    // Bold **text** or __text__
    text = text.replace(/\*\*([^\*\n]+)\*\*/g, "<strong>$1</strong>");
    text = text.replace(/__([^_\n]+)__/g, "<strong>$1</strong>");
    // Italic *text* or _text_
    text = text.replace(/(^|[^\*])\*([^\*\n]+)\*(?!\*)/g, "$1<em>$2</em>");
    text = text.replace(/(^|[^a-zA-Z0-9_])_([^_\n]+)_(?![a-zA-Z0-9_])/g, "$1<em>$2</em>");
    // Strikethrough ~~text~~
    text = text.replace(/~~([^~\n]+)~~/g, "<del>$1</del>");

    // Restore tokens
    text = text.replace(/\u0000HTML(\d+)\u0000/g, (_, idx) => htmlTokens[Number(idx)]);
    text = text.replace(/\u0000CODE(\d+)\u0000/g, (_, idx) => codeTokens[Number(idx)]);

    return text;
  }

  function isTableDivider(line) {
    return /^\s*\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/.test(line);
  }

  function splitTableRow(line) {
    let trimmed = line.trim();
    if (trimmed.startsWith("|")) trimmed = trimmed.slice(1);
    if (trimmed.endsWith("|")) trimmed = trimmed.slice(0, -1);
    const cells = [];
    let current = "";
    for (let i = 0; i < trimmed.length; i++) {
      if (trimmed[i] === "\\" && trimmed[i + 1] === "|") {
        current += "|";
        i++;
      } else if (trimmed[i] === "|") {
        cells.push(current.trim());
        current = "";
      } else {
        current += trimmed[i];
      }
    }
    cells.push(current.trim());
    return cells;
  }

  function parseBlocks(bodyText, ctx) {
    const lines = bodyText.split("\n");
    const out = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i];

      // Blank line
      if (/^\s*$/.test(line)) {
        i++;
        continue;
      }

      // <details> ... </details> safe FAQ/collapsible block
      if (/^\s*<details(\s+open)?>\s*$/i.test(line)) {
        const isOpen = /\bopen\b/i.test(line);
        i++;
        let summaryHtml = "Détails";
        const innerLines = [];
        while (i < lines.length && !/^\s*<\/details>\s*$/i.test(lines[i])) {
          const sumMatch = lines[i].match(/^\s*<summary>(.*)<\/summary>\s*$/i);
          if (sumMatch && innerLines.length === 0) {
            summaryHtml = renderInline(sumMatch[1].trim());
          } else {
            innerLines.push(lines[i]);
          }
          i++;
        }
        if (i < lines.length && /^\s*<\/details>\s*$/i.test(lines[i])) i++;
        const innerHtml = parseBlocks(innerLines.join("\n"), ctx);
        out.push(
          '<details class="md-details"' +
            (isOpen ? " open" : "") +
            '><summary>' +
            summaryHtml +
            '</summary><div class="md-details-body">' +
            innerHtml +
            "</div></details>"
        );
        continue;
      }

      // Fenced code block
      const fenceMatch = line.match(/^```([a-zA-Z0-9_-]*)\s*$/);
      if (fenceMatch) {
        const lang = fenceMatch[1] || "";
        i++;
        const codeLines = [];
        while (i < lines.length && !/^```\s*$/.test(lines[i])) {
          codeLines.push(lines[i]);
          i++;
        }
        if (i < lines.length) i++;
        const rawCode = codeLines.join("\n");
        const langBadge = lang ? '<span class="code-lang">' + escapeHtml(lang) + "</span>" : "";
        out.push(
          '<div class="code-block"><div class="code-block-header">' +
            langBadge +
            '<button type="button" class="copy-btn" data-copy-target="code">Copier</button></div>' +
            "<pre><code>" +
            escapeHtml(rawCode) +
            "</code></pre></div>"
        );
        continue;
      }

      // Horizontal rule
      if (/^\s*(?:---|\*\*\*|___)\s*$/.test(line)) {
        out.push("<hr>");
        i++;
        continue;
      }

      // Heading
      const headingMatch = line.match(/^(#{1,6})\s+(.+?)\s*#*$/);
      if (headingMatch) {
        const level = headingMatch[1].length;
        const rawHeading = headingMatch[2].trim();
        let slug = slugify(rawHeading);
        const count = ctx.slugCounts[slug] || 0;
        ctx.slugCounts[slug] = count + 1;
        if (count > 0) slug = slug + "-" + count;

        if (level === 2 || level === 3) {
          ctx.headings.push({
            level,
            id: slug,
            text: stripInlineFormatting(rawHeading)
          });
        }
        out.push(
          "<h" +
            level +
            ' id="' +
            slug +
            '">' +
            renderInline(rawHeading) +
            '<a class="heading-anchor" href="#/' +
            encodeURIComponent(ctx.pageId) +
            "#" +
            slug +
            '" aria-label="Lien vers cette section">#</a></h' +
            level +
            ">"
        );
        i++;
        continue;
      }

      // Blockquote / Callout
      if (/^\s*>/.test(line)) {
        const quoteLines = [];
        while (i < lines.length && (/^\s*>/.test(lines[i]) || (/^\s*$/.test(lines[i]) && i + 1 < lines.length && /^\s*>/.test(lines[i + 1])))) {
          if (/^\s*>/.test(lines[i])) {
            quoteLines.push(lines[i].replace(/^\s*>\s?/, ""));
          } else {
            quoteLines.push("");
          }
          i++;
        }

        const firstLine = quoteLines[0] || "";
        const calloutMatch = firstLine.match(/^\[!([A-Z]+)\](?:\s+(.*))?$/);
        if (calloutMatch && CALLOUT_DEFS[calloutMatch[1]]) {
          const typeKey = calloutMatch[1];
          const def = CALLOUT_DEFS[typeKey];
          const titleText = calloutMatch[2] && calloutMatch[2].trim() ? calloutMatch[2].trim() : def.label;
          const bodyMd = quoteLines.slice(1).join("\n").trim();
          const bodyHtml = parseBlocks(bodyMd, ctx);
          const copyBtn = def.copyable
            ? '<button type="button" class="copy-btn" data-copy-target="callout">Copier le texte</button>'
            : "";
          out.push(
            '<div class="callout ' +
              def.cls +
              '" role="note">' +
              '<div class="callout-header">' +
              '<span class="callout-title"><span class="callout-icon" aria-hidden="true">' +
              def.icon +
              "</span>" +
              renderInline(titleText) +
              "</span>" +
              copyBtn +
              "</div>" +
              '<div class="callout-body">' +
              bodyHtml +
              "</div></div>"
          );
        } else {
          const innerHtml = parseBlocks(quoteLines.join("\n"), ctx);
          out.push("<blockquote>" + innerHtml + "</blockquote>");
        }
        continue;
      }

      // GFM Table
      if (line.includes("|") && i + 1 < lines.length && isTableDivider(lines[i + 1])) {
        const headers = splitTableRow(line);
        const aligns = splitTableRow(lines[i + 1]).map((cell) => {
          const t = cell.trim();
          if (t.startsWith(":") && t.endsWith(":")) return "center";
          if (t.endsWith(":")) return "right";
          return "left";
        });
        i += 2;
        const rows = [];
        while (i < lines.length && lines[i].includes("|") && !/^\s*$/.test(lines[i])) {
          rows.push(splitTableRow(lines[i]));
          i++;
        }
        let tableHtml = '<div class="table-wrap"><table><thead><tr>';
        headers.forEach((h, idx) => {
          const align = aligns[idx] || "left";
          tableHtml += '<th style="text-align:' + align + '">' + renderInline(h) + "</th>";
        });
        tableHtml += "</tr></thead><tbody>";
        rows.forEach((row) => {
          tableHtml += "<tr>";
          headers.forEach((_, idx) => {
            const align = aligns[idx] || "left";
            tableHtml += '<td style="text-align:' + align + '">' + renderInline(row[idx] || "") + "</td>";
          });
          tableHtml += "</tr>";
        });
        tableHtml += "</tbody></table></div>";
        out.push(tableHtml);
        continue;
      }

      // Lists (unordered, ordered, task lists, nested)
      if (/^(\s*)([-*+]|\d+\.)\s+/.test(line)) {
        const listResult = parseList(lines, i, ctx);
        out.push(listResult.html);
        i = listResult.nextIndex;
        continue;
      }

      // Paragraph (accumulate until next block boundary)
      const paraLines = [];
      while (
        i < lines.length &&
        !/^\s*$/.test(lines[i]) &&
        !/^#{1,6}\s+/.test(lines[i]) &&
        !/^```/.test(lines[i]) &&
        !/^\s*>/.test(lines[i]) &&
        !/^\s*(?:---|\*\*\*|___)\s*$/.test(lines[i]) &&
        !/^\s*<details(\s+open)?>\s*$/i.test(lines[i]) &&
        !/^(\s*)([-*+]|\d+\.)\s+/.test(lines[i]) &&
        !(lines[i].includes("|") && i + 1 < lines.length && isTableDivider(lines[i + 1]))
      ) {
        paraLines.push(lines[i]);
        i++;
      }
      if (paraLines.length > 0) {
        out.push("<p>" + renderInline(paraLines.join(" ").trim()) + "</p>");
      } else {
        i++;
      }
    }

    return out.join("\n");
  }

  function parseList(lines, startIdx, ctx) {
    const firstMatch = lines[startIdx].match(/^(\s*)([-*+]|\d+\.)\s+(.*)$/);
    const baseIndent = firstMatch[1].length;
    const isOrdered = /\d+\./.test(firstMatch[2]);
    let hasTasks = false;
    const items = [];
    let i = startIdx;

    while (i < lines.length) {
      const line = lines[i];
      if (/^\s*$/.test(line)) {
        // Peek ahead: continue list only if next non-empty line is a list item at >= baseIndent
        let peek = i + 1;
        while (peek < lines.length && /^\s*$/.test(lines[peek])) peek++;
        if (peek < lines.length) {
          const nextM = lines[peek].match(/^(\s*)([-*+]|\d+\.)\s+/);
          if (nextM && nextM[1].length >= baseIndent) {
            i = peek;
            continue;
          }
        }
        break;
      }

      const itemMatch = line.match(/^(\s*)([-*+]|\d+\.)\s+(.*)$/);
      if (!itemMatch) {
        // Continuation line indented deeper than baseIndent
        const indentMatch = line.match(/^(\s+)/);
        if (indentMatch && indentMatch[1].length > baseIndent && items.length > 0) {
          items[items.length - 1].content += " " + line.trim();
          i++;
          continue;
        }
        break;
      }

      const indent = itemMatch[1].length;
      if (indent < baseIndent) break;

      if (indent > baseIndent && items.length > 0) {
        const nested = parseList(lines, i, ctx);
        items[items.length - 1].children += nested.html;
        i = nested.nextIndex;
        continue;
      }

      const currentOrdered = /\d+\./.test(itemMatch[2]);
      if (currentOrdered !== isOrdered) break;

      let content = itemMatch[3];
      let isTask = false;
      let checked = false;
      const taskMatch = content.match(/^\[([ xX])\]\s+(.*)$/);
      if (!isOrdered && taskMatch) {
        isTask = true;
        hasTasks = true;
        checked = taskMatch[1].toLowerCase() === "x";
        content = taskMatch[2];
      }

      items.push({ content, isTask, checked, children: "" });
      i++;
    }

    const tag = isOrdered ? "ol" : "ul";
    const cls = hasTasks ? ' class="task-list"' : "";
    let html = "<" + tag + cls + ">";
    items.forEach((item) => {
      if (item.isTask) {
        const taskIdx = ctx.taskCount++;
        html +=
          '<li class="task-list-item">' +
          '<label class="task-label">' +
          '<input type="checkbox" class="task-checkbox" data-task-index="' +
          taskIdx +
          '"' +
          (item.checked ? " checked" : "") +
          ">" +
          '<span class="task-text">' +
          renderInline(item.content) +
          "</span></label>" +
          item.children +
          "</li>";
      } else {
        html += "<li>" + renderInline(item.content) + item.children + "</li>";
      }
    });
    html += "</" + tag + ">";

    return { html, nextIndex: i };
  }

  function stripInlineFormatting(str) {
    return String(str || "")
      .replace(/`([^`]+)`/g, "$1")
      .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/(\*\*\*|\*\*|\*|__|_|~~)/g, "")
      .replace(/<[^>]+>/g, "")
      .trim();
  }

  function stripMarkdown(raw) {
    const parsed = parseFrontmatter(raw);
    return parsed.body
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/^>\s*\[![A-Z]+\]\s*/gm, " ")
      .replace(/^>\s?/gm, " ")
      .replace(/^#{1,6}\s+/gm, " ")
      .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_`~|>]/g, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function render(rawMarkdown, options) {
    const opts = options || {};
    const parsed = parseFrontmatter(rawMarkdown);
    const ctx = {
      pageId: opts.pageId || "accueil",
      headings: [],
      slugCounts: {},
      taskCount: 0
    };
    const html = parseBlocks(parsed.body, ctx);
    return {
      meta: parsed.meta,
      html,
      headings: ctx.headings,
      taskCount: ctx.taskCount
    };
  }

  global.DreamerMarkdown = {
    render,
    parseFrontmatter,
    stripMarkdown,
    slugify
  };
})(typeof window !== "undefined" ? window : globalThis);
