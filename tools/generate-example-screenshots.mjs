import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = "examples/screenshots";

const colors = {
  bg: "#fbfaf6",
  ink: "#1f2933",
  muted: "#52606d",
  line: "#d9dee7",
  blue: "#2f80ed",
  blueFill: "#eaf3ff",
  green: "#2f9e6e",
  greenFill: "#e9f8f1",
  yellow: "#d99a00",
  yellowFill: "#fff4d6",
  rose: "#d64572",
  roseFill: "#ffeaf1",
  purple: "#7c5cc4",
  purpleFill: "#f0ecff",
  white: "#ffffff",
};

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function text(value, x, y, options = {}) {
  const size = options.size ?? 22;
  const weight = options.weight ?? 500;
  const fill = options.fill ?? colors.ink;
  const anchor = options.anchor ?? "start";
  const lines = String(value).split("\n");
  return lines
    .map((line, i) => {
      const dy = i * size * 1.34;
      return `<text x="${x}" y="${y + dy}" text-anchor="${anchor}" dominant-baseline="middle" font-family="Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="${size}" font-weight="${weight}" fill="${fill}">${esc(line)}</text>`;
    })
    .join("\n");
}

function card(x, y, width, height, options = {}) {
  const fill = options.fill ?? colors.white;
  const stroke = options.stroke ?? colors.line;
  return `
  <rect x="${x + 4}" y="${y + 6}" width="${width}" height="${height}" rx="18" fill="#1f2933" opacity="0.08"/>
  <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="18" fill="${fill}" stroke="${stroke}" stroke-width="2"/>
  `;
}

function pill(value, x, y, options = {}) {
  const fill = options.fill ?? colors.blueFill;
  const stroke = options.stroke ?? colors.blue;
  const width = options.width ?? 148;
  return `
  <rect x="${x}" y="${y}" width="${width}" height="34" rx="17" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>
  ${text(value, x + width / 2, y + 18, { size: 15, weight: 700, fill: options.textFill ?? colors.ink, anchor: "middle" })}
  `;
}

function shell(title, subtitle, body) {
  const width = 1280;
  const height = 760;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}">
  <rect x="0" y="0" width="${width}" height="${height}" fill="${colors.bg}"/>
  <rect x="40" y="36" width="1200" height="688" rx="28" fill="${colors.white}" stroke="${colors.line}" stroke-width="2"/>
  ${text(title, 80, 82, { size: 34, weight: 800 })}
  ${text(subtitle, 80, 122, { size: 18, weight: 500, fill: colors.muted })}
  ${body}
</svg>
`;
}

function commandCenter() {
  return shell(
    "💍 Command center after bootstrap",
    "A fictional vault initialized for Mina and Theo.",
    `
    ${card(80, 160, 520, 182, { fill: colors.yellowFill, stroke: colors.yellow })}
    ${text("At A Glance", 112, 196, { size: 24, weight: 800 })}
    ${text("Wedding: Mina and Theo\nDate: June 14, 2027\nVenue: Harbor Loft\nStage: Vendor outreach started", 112, 238, { size: 19 })}

    ${card(640, 160, 520, 182, { fill: colors.blueFill, stroke: colors.blue })}
    ${text("Start Here", 672, 196, { size: 24, weight: 800 })}
    ${text("✅ Task Tracker\n📌 Decisions\n📂 Source Map\n🤝 Vendors", 672, 238, { size: 19 })}

    ${card(80, 390, 1080, 242, { fill: colors.white, stroke: colors.line })}
    ${text("Open Questions", 112, 430, { size: 24, weight: 800 })}
    ${text("• Can 5 PM ceremony timing work with photographer timeline?\n• Will Mina and Theo use house sound or outside DJ?\n• What guest count should be sent to Harbor Loft?", 112, 482, { size: 22 })}
    ${pill("wiki/index.md", 958, 586, { width: 166, fill: colors.greenFill, stroke: colors.green })}
    `,
  );
}

function sourceInbox() {
  return shell(
    "📥 Source inbox before processing",
    "Messy input stays preserved before the agent curates it.",
    `
    ${card(80, 172, 520, 180, { fill: colors.blueFill, stroke: colors.blue })}
    ${text("💌 Harbor Loft Email", 112, 214, { size: 25, weight: 800 })}
    ${text("Holding Harbor Room for June 14.\nNeeds guest count, ceremony time,\nand DJ direction.", 112, 266, { size: 21 })}

    ${card(660, 172, 520, 180, { fill: colors.roseFill, stroke: colors.rose })}
    ${text("🎙️ Planner Call Transcript", 692, 214, { size: 25, weight: 800 })}
    ${text("105-115 guests. 5 PM preferred.\nDJ choice due February 1.\nSimple coastal flowers.", 692, 266, { size: 21 })}

    ${card(80, 420, 1100, 158, { fill: colors.white, stroke: colors.line })}
    ${text("Agent prompt", 112, 460, { size: 24, weight: 800 })}
    ${text("Process the wedding source inbox.", 112, 512, { size: 28, weight: 700, fill: colors.purple })}
    ${pill("raw/unprocessed/", 944, 512, { width: 190, fill: colors.purpleFill, stroke: colors.purple })}
    `,
  );
}

function taskTracker() {
  return shell(
    "✅ Task tracker after source ingest",
    "Emails and meeting notes become owner-backed next actions.",
    `
    ${card(80, 160, 1100, 450, { fill: colors.white, stroke: colors.line })}
    ${text("Urgent", 112, 204, { size: 26, weight: 800, fill: colors.rose })}
    ${text("Status", 112, 252, { size: 16, weight: 800, fill: colors.muted })}
    ${text("Due", 290, 252, { size: 16, weight: 800, fill: colors.muted })}
    ${text("Owner", 440, 252, { size: 16, weight: 800, fill: colors.muted })}
    ${text("Task", 620, 252, { size: 16, weight: 800, fill: colors.muted })}
    <line x1="112" y1="278" x2="1138" y2="278" stroke="${colors.line}" stroke-width="2"/>
    ${text("Need to send", 112, 318, { size: 19, weight: 700, fill: colors.rose })}
    ${text("Jan 20", 290, 318, { size: 19 })}
    ${text("Mina / Theo", 440, 318, { size: 19 })}
    ${text("Reply to Harbor Loft with guest-count range,\npreferred ceremony time, and DJ direction.", 620, 306, { size: 19 })}
    <line x1="112" y1="374" x2="1138" y2="374" stroke="${colors.line}" stroke-width="2"/>
    ${text("In progress", 112, 416, { size: 19, weight: 700, fill: colors.yellow })}
    ${text("Feb 1", 290, 416, { size: 19 })}
    ${text("Theo", 440, 416, { size: 19 })}
    ${text("Decide house sound vs outside DJ.", 620, 416, { size: 19 })}
    <line x1="112" y1="462" x2="1138" y2="462" stroke="${colors.line}" stroke-width="2"/>
    ${text("Not started", 112, 504, { size: 19, weight: 700, fill: colors.blue })}
    ${text("Jan 25", 290, 504, { size: 19 })}
    ${text("Mina", 440, 504, { size: 19 })}
    ${text("Turn coastal flower preference into florist note.", 620, 504, { size: 19 })}
    ${pill("wiki/planning/todo.md", 884, 642, { width: 244, fill: colors.blueFill, stroke: colors.blue })}
    `,
  );
}

function vendorDraft() {
  return shell(
    "✉️ Draft from current repo state",
    "The agent drafts the message. The user still approves sending.",
    `
    ${card(80, 162, 1100, 430, { fill: colors.white, stroke: colors.line })}
    ${text("Subject: Re: June 14 wedding details and open questions", 112, 210, { size: 22, weight: 800 })}
    ${text("Hi Lena,\n\nThank you. We are currently planning around 105-115 guests.\n\nOur preferred ceremony time is 5:00 PM, pending final photographer timeline\nconfirmation. We are still deciding whether to use house sound or bring an\noutside DJ, and we will send insurance and equipment details if we go that route.\n\nCould you also confirm whether the ceremony-to-dinner chair flip is still\navailable if our final count stays under 120?\n\nBest,\nMina and Theo", 112, 264, { size: 18 })}
    ${pill("Draft only", 888, 626, { width: 140, fill: colors.roseFill, stroke: colors.rose })}
    ${pill("User approves send", 1040, 626, { width: 180, fill: colors.greenFill, stroke: colors.green })}
    `,
  );
}

function codexClaudeSession() {
  return shell(
    "🤖 Same repo, Codex or Claude Code",
    "The template gives both tools the same files, skills, and approval rules.",
    `
    ${card(80, 158, 520, 174, { fill: colors.blueFill, stroke: colors.blue })}
    ${text("Codex", 112, 204, { size: 30, weight: 800, fill: colors.blue })}
    ${text("Reads AGENTS.md\nUses .agents/skills/\nEdits the wedding vault", 112, 252, { size: 20 })}
    ${pill("OpenAI-style agent", 380, 198, { width: 178, fill: colors.white, stroke: colors.blue })}

    ${card(680, 158, 520, 174, { fill: colors.purpleFill, stroke: colors.purple })}
    ${text("Claude Code", 712, 204, { size: 30, weight: 800, fill: colors.purple })}
    ${text("Reads CLAUDE.md\nFollows AGENTS.md\nUses same workflows", 712, 252, { size: 20 })}
    ${pill("Claude-compatible", 958, 198, { width: 178, fill: colors.white, stroke: colors.purple })}

    ${card(80, 390, 1120, 170, { fill: colors.white, stroke: colors.line })}
    ${text("User prompt", 112, 430, { size: 24, weight: 800 })}
    ${text("Process the wedding source inbox, update tasks, and draft the vendor reply.", 112, 486, { size: 27, weight: 700, fill: colors.ink })}

    ${card(80, 604, 350, 70, { fill: colors.greenFill, stroke: colors.green })}
    ${text("✅ tasks updated", 112, 642, { size: 21, weight: 800 })}
    ${card(465, 604, 350, 70, { fill: colors.yellowFill, stroke: colors.yellow })}
    ${text("📌 decisions tracked", 497, 642, { size: 21, weight: 800 })}
    ${card(850, 604, 350, 70, { fill: colors.roseFill, stroke: colors.rose })}
    ${text("🛑 send needs approval", 882, 642, { size: 21, weight: 800 })}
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
