import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = "examples/screenshots";

const colors = {
  bg: "#f5efe4",
  window: "#fffaf2",
  panel: "#ffffff",
  rail: "#f0e7d8",
  ink: "#24303a",
  muted: "#66717d",
  faint: "#8d7f6d",
  line: "#d9ccba",
  blue: "#2d6cdf",
  blueFill: "#e7f0ff",
  green: "#2d8065",
  greenFill: "#e6f3ec",
  amber: "#b56b21",
  amberFill: "#fff0d5",
  rose: "#b54860",
  roseFill: "#fde9ee",
  slate: "#51606f",
  slateFill: "#edf0f3",
  codeBg: "#26313b",
  codeInk: "#f7f1e8",
};

const FONT_STACK =
  "Avenir Next, Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";
const MONO_STACK = "SFMono-Regular, ui-monospace, Menlo, Consolas, monospace";

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function text(value, x, y, options = {}) {
  const size = options.size ?? 18;
  const weight = options.weight ?? 520;
  const fill = options.fill ?? colors.ink;
  const anchor = options.anchor ?? "start";
  const family = options.mono ? MONO_STACK : FONT_STACK;
  const lines = String(value).split("\n");
  return lines
    .map((line, i) => {
      const dy = i * (options.lineHeight ?? size * 1.34);
      return `<text x="${x}" y="${y + dy}" text-anchor="${anchor}" dominant-baseline="middle" font-family="${family}" font-size="${size}" font-weight="${weight}" fill="${fill}" letter-spacing="0">${esc(line)}</text>`;
    })
    .join("\n");
}

function line(x1, y1, x2, y2, options = {}) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${options.stroke ?? colors.line}" stroke-width="${options.width ?? 1.5}"/>`;
}

function card(x, y, width, height, options = {}) {
  const radius = options.radius ?? 12;
  const fill = options.fill ?? colors.panel;
  const stroke = options.stroke ?? colors.line;
  const shadow = options.shadow === false ? "" : `<rect x="${x + 3}" y="${y + 4}" width="${width}" height="${height}" rx="${radius}" fill="${colors.ink}" opacity="0.055"/>`;
  return `
  ${shadow}
  <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="${options.strokeWidth ?? 1.5}"/>
  `;
}

function pill(value, x, y, options = {}) {
  const fill = options.fill ?? colors.slateFill;
  const stroke = options.stroke ?? colors.line;
  const width = options.width ?? 132;
  return `
  <rect x="${x}" y="${y}" width="${width}" height="30" rx="15" fill="${fill}" stroke="${stroke}" stroke-width="1.2"/>
  ${text(value, x + width / 2, y + 16, { size: 13, weight: 740, fill: options.textFill ?? colors.ink, anchor: "middle" })}
  `;
}

function sidebar(active = "wiki/index.md") {
  const files = [
    ["README.md", 196],
    ["QUICKSTART.md", 236],
    ["wiki/index.md", 276],
    ["wiki/planning/todo.md", 316],
    ["wiki/vendors/venues.md", 356],
    ["wiki/decisions.md", 396],
    ["raw/unprocessed/", 436],
    [".agents/skills/", 476],
  ];
  return `
  <rect x="58" y="92" width="242" height="610" rx="16" fill="${colors.rail}" stroke="${colors.line}" stroke-width="1.5"/>
  ${text("my-wedding-assistant", 82, 126, { size: 17, weight: 790 })}
  ${text("template repo", 82, 152, { size: 13, weight: 650, fill: colors.faint })}
  ${files
    .map(([label, y]) => {
      const selected = label === active;
      return `
      <rect x="76" y="${y - 19}" width="200" height="32" rx="8" fill="${selected ? colors.panel : "none"}" stroke="${selected ? colors.line : "none"}" stroke-width="1"/>
      ${text(label, 92, y - 2, { size: 14, weight: selected ? 760 : 560, fill: selected ? colors.ink : colors.muted, mono: label.includes("/") || label.includes(".") })}
      `;
    })
    .join("")}
  `;
}

function editorHeader(path, x = 326, y = 92, width = 896) {
  return `
  <rect x="${x}" y="${y}" width="${width}" height="46" rx="14" fill="${colors.window}" stroke="${colors.line}" stroke-width="1.5"/>
  <circle cx="${x + 22}" cy="${y + 23}" r="5.5" fill="${colors.rose}"/>
  <circle cx="${x + 42}" cy="${y + 23}" r="5.5" fill="${colors.amber}"/>
  <circle cx="${x + 62}" cy="${y + 23}" r="5.5" fill="${colors.green}"/>
  ${text(path, x + 92, y + 24, { size: 15, weight: 720, mono: true })}
  `;
}

function shell(title, subtitle, activeFile, body) {
  const width = 1280;
  const height = 760;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}">
  <rect x="0" y="0" width="${width}" height="${height}" fill="${colors.bg}"/>
  <rect x="32" y="30" width="1216" height="700" rx="26" fill="${colors.window}" stroke="${colors.line}" stroke-width="1.5"/>
  ${text(title, 58, 64, { size: 25, weight: 820 })}
  ${text(subtitle, 58, 92, { size: 14, weight: 540, fill: colors.muted })}
  ${sidebar(activeFile)}
  ${body}
</svg>
`;
}

function commandCenter() {
  return shell(
    "Command center after bootstrap",
    "Fictional demo repo. Real template starts blank.",
    "wiki/index.md",
    `
    ${editorHeader("wiki/index.md")}
    ${card(326, 158, 896, 502)}
    ${text("Mina + Theo wedding", 358, 206, { size: 30, weight: 830 })}
    ${text("June 14, 2027  •  Harbor Loft  •  planning stage: vendor outreach", 358, 244, { size: 16, fill: colors.muted })}
    ${line(358, 278, 1190, 278)}
    ${text("Today", 358, 324, { size: 18, weight: 800, fill: colors.rose })}
    ${text("Reply to Harbor Loft with guest-count range and ceremony-time preference.", 358, 354, { size: 19 })}
    ${text("This week", 358, 408, { size: 18, weight: 800, fill: colors.amber })}
    ${text("Decide house sound vs outside DJ. Turn transcript notes into florist ask.", 358, 438, { size: 19 })}
    ${text("Open loops", 358, 492, { size: 18, weight: 800, fill: colors.blue })}
    ${text("Photographer timeline, chair flip, guest count, vendor certificates.", 358, 522, { size: 19 })}
    ${pill("wiki/planning/todo.md", 946, 586, { width: 204, fill: colors.blueFill, stroke: colors.blue })}
    `,
  );
}

function sourceInbox() {
  return shell(
    "Source inbox before processing",
    "Messy inputs stay preserved before agent curation.",
    "raw/unprocessed/",
    `
    ${editorHeader("raw/unprocessed/2027-01-08-planner-call.md")}
    ${card(326, 158, 430, 210, { fill: colors.panel })}
    ${text("planner-call-transcript.md", 356, 198, { size: 18, weight: 800, mono: true })}
    ${text("105-115 guests\n5 PM ceremony preferred\nDJ decision due Feb 1\nSimple coastal flowers", 356, 244, { size: 18, lineHeight: 30 })}
    ${pill("🎙️ transcript", 590, 320, { width: 132, fill: colors.roseFill, stroke: colors.rose })}

    ${card(792, 158, 390, 210, { fill: colors.panel })}
    ${text("harbor-loft-email.eml", 822, 198, { size: 18, weight: 800, mono: true })}
    ${text("Need guest-count range,\nceremony time,\nDJ / house sound direction.", 822, 244, { size: 18, lineHeight: 30 })}
    ${pill("Gmail export", 1014, 320, { width: 132, fill: colors.blueFill, stroke: colors.blue })}

    ${card(326, 414, 856, 180, { fill: colors.slateFill, stroke: colors.slate })}
    ${text("Agent prompt", 356, 456, { size: 17, weight: 820, fill: colors.slate })}
    ${text("Process the wedding source inbox. Preserve sources.\nUpdate tasks and draft replies only.", 356, 494, { size: 22, lineHeight: 30, weight: 760 })}
    ${pill("raw/unprocessed/", 966, 548, { width: 168, fill: colors.panel, stroke: colors.slate })}
    `,
  );
}

function taskTracker() {
  return shell(
    "Task tracker after source ingest",
    "Emails and meeting notes become owner-backed next actions.",
    "wiki/planning/todo.md",
    `
    ${editorHeader("wiki/planning/todo.md")}
    ${card(326, 158, 896, 474)}
    ${text("Urgent", 358, 206, { size: 22, weight: 850, fill: colors.rose })}
    ${text("Status", 358, 254, { size: 13, weight: 820, fill: colors.faint })}
    ${text("Due", 526, 254, { size: 13, weight: 820, fill: colors.faint })}
    ${text("Owner", 662, 254, { size: 13, weight: 820, fill: colors.faint })}
    ${text("Task", 818, 254, { size: 13, weight: 820, fill: colors.faint })}
    ${line(358, 278, 1188, 278)}
    ${pill("Need to send", 358, 306, { width: 126, fill: colors.roseFill, stroke: colors.rose })}
    ${text("Jan 20", 526, 322, { size: 17 })}
    ${text("Mina / Theo", 662, 322, { size: 17 })}
    ${text("Reply with guest-count range, ceremony time, and DJ direction.", 818, 322, { size: 17 })}
    ${line(358, 366, 1188, 366)}
    ${pill("In progress", 358, 394, { width: 126, fill: colors.amberFill, stroke: colors.amber })}
    ${text("Feb 1", 526, 410, { size: 17 })}
    ${text("Theo", 662, 410, { size: 17 })}
    ${text("Decide house sound vs outside DJ.", 818, 410, { size: 17 })}
    ${line(358, 454, 1188, 454)}
    ${pill("Not started", 358, 482, { width: 126, fill: colors.blueFill, stroke: colors.blue })}
    ${text("Jan 25", 526, 498, { size: 17 })}
    ${text("Mina", 662, 498, { size: 17 })}
    ${text("Turn coastal flower preference into florist note.", 818, 498, { size: 17 })}
    ${text("Source: planner-call-transcript.md, harbor-loft-email.eml", 358, 588, { size: 14, fill: colors.muted, mono: true })}
    `,
  );
}

function vendorDraft() {
  return shell(
    "Draft from current repo state",
    "Agent writes the draft. User still approves sending.",
    "wiki/vendors/venues.md",
    `
    ${editorHeader("drafts/harbor-loft-reply.md")}
    ${card(326, 158, 896, 482)}
    ${text("Subject: Re: June 14 wedding details and open questions", 358, 206, { size: 20, weight: 820 })}
    ${line(358, 236, 1188, 236)}
    ${text("Hi Lena,\n\nThank you. We are currently planning around 105-115 guests.\n\nOur preferred ceremony time is 5:00 PM, pending final photographer timeline confirmation.\nWe are still deciding whether to use house sound or bring an outside DJ, and we will send\ninsurance and equipment details if we go that route.\n\nCould you also confirm whether the ceremony-to-dinner chair flip is still available if our\nfinal count stays under 120?\n\nBest,\nMina and Theo", 358, 278, { size: 16, lineHeight: 25 })}
    ${pill("Draft only", 894, 594, { width: 120, fill: colors.roseFill, stroke: colors.rose })}
    ${pill("User approves send", 1028, 594, { width: 160, fill: colors.greenFill, stroke: colors.green })}
    `,
  );
}

function codexClaudeSession() {
  return shell(
    "Same repo, Codex or Claude Code",
    "Both tools follow repo instructions and produce comparable updates.",
    ".agents/skills/",
    `
    ${editorHeader("agent session examples")}
    ${card(326, 158, 426, 362, { fill: colors.codeBg, stroke: colors.codeBg })}
    ${text("Codex", 358, 204, { size: 26, weight: 830, fill: colors.codeInk })}
    ${text("> process wedding source inbox\n\nread AGENTS.md\nread .agents/skills/daily-curation.md\nfound 2 source files\nupdated wiki/planning/todo.md\nwrote draft: harbor-loft-reply.md\n\nblocked: sending email needs approval", 358, 252, {
      size: 15,
      lineHeight: 24,
      fill: colors.codeInk,
      mono: true,
    })}

    ${card(794, 158, 388, 362, { fill: colors.panel })}
    ${text("Claude Code", 826, 204, { size: 26, weight: 830, fill: colors.slate })}
    ${text("$ claude\n> Process the wedding source inbox\n\n• Read CLAUDE.md and AGENTS.md\n• Curated transcript + Gmail export\n• Updated decisions and todo\n• Drafted reply, did not send", 826, 252, {
      size: 15,
      lineHeight: 25,
      fill: colors.ink,
      mono: true,
    })}

    ${card(326, 562, 856, 82, { fill: colors.greenFill, stroke: colors.green })}
    ${text("Same result: tasks updated, decisions tracked, source preserved.\nSend approval still required.", 358, 594, { size: 18, lineHeight: 28, weight: 760 })}
    `,
  );
}

function write(name, svg) {
  writeFileSync(join(OUT_DIR, name), `${svg.split("\n").map((line) => line.trimEnd()).join("\n").trimEnd()}\n`);
}

mkdirSync(OUT_DIR, { recursive: true });
write("codex-claude-session.svg", codexClaudeSession());
write("command-center.svg", commandCenter());
write("source-inbox.svg", sourceInbox());
write("task-tracker.svg", taskTracker());
write("vendor-draft.svg", vendorDraft());
