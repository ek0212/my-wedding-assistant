import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = "attachments/diagrams";

const palette = {
  paper: "#f7f2e8",
  paperGrid: "#e8dcc8",
  card: "#fffaf0",
  white: "#ffffff",
  ink: "#24303a",
  muted: "#66717d",
  line: "#cfc3ae",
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
};

const FONT_STACK =
  "Avenir Next, Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

let seq = 0;

function id(prefix) {
  seq += 1;
  return `${prefix}_${seq.toString(36).padStart(4, "0")}`;
}

function base(type, x, y, width, height, opts = {}) {
  return {
    id: id(type),
    type,
    x,
    y,
    width,
    height,
    angle: opts.angle ?? 0,
    strokeColor: opts.strokeColor ?? palette.ink,
    backgroundColor: opts.backgroundColor ?? "transparent",
    fillStyle: "solid",
    strokeWidth: opts.strokeWidth ?? 2,
    strokeStyle: opts.strokeStyle ?? "solid",
    roughness: opts.roughness ?? 1,
    opacity: opts.opacity ?? 100,
    groupIds: [],
    frameId: null,
    index: null,
    roundness: type === "rectangle" ? { type: 3 } : null,
    seed: 100000 + seq,
    version: 1,
    versionNonce: 200000 + seq,
    isDeleted: false,
    boundElements: null,
    updated: 1,
    link: null,
    locked: false,
  };
}

function text(label, x, y, width, height, opts = {}) {
  const fontSize = opts.fontSize ?? 22;
  return {
    ...base("text", x, y, width, height, {
      strokeColor: opts.textColor ?? palette.ink,
      backgroundColor: "transparent",
      roughness: 0,
      strokeWidth: 1,
      angle: opts.angle,
    }),
    text: label,
    fontSize,
    fontFamily: 2,
    textAlign: opts.textAlign ?? "center",
    verticalAlign: opts.verticalAlign ?? "middle",
    containerId: null,
    originalText: label,
    autoResize: false,
    lineHeight: 1.2,
  };
}

function rect(label, x, y, width, height, opts = {}) {
  return [
    base("rectangle", x, y, width, height, opts),
    text(label, x + 18, y + 14, width - 36, height - 28, opts),
  ];
}

function lane(label, x, y, width, height, opts = {}) {
  return [
    base("rectangle", x, y, width, height, {
      strokeColor: opts.strokeColor ?? palette.line,
      backgroundColor: opts.backgroundColor ?? "transparent",
      strokeStyle: opts.strokeStyle ?? "dashed",
      strokeWidth: 1.5,
      roughness: 1,
    }),
    text(label, x + 18, y + 12, width - 36, 34, {
      fontSize: opts.fontSize ?? 16,
      textColor: opts.textColor ?? palette.muted,
      textAlign: "left",
      verticalAlign: "top",
    }),
  ];
}

function note(label, x, y, width, height, opts = {}) {
  return [
    base("rectangle", x, y, width, height, {
      strokeColor: opts.strokeColor ?? palette.amber,
      backgroundColor: opts.backgroundColor ?? palette.amberFill,
      strokeWidth: 1.5,
      roughness: 1.3,
      angle: opts.angle ?? -0.02,
    }),
    text(label, x + 16, y + 12, width - 32, height - 24, {
      fontSize: opts.fontSize ?? 16,
      textColor: opts.textColor ?? palette.ink,
      textAlign: opts.textAlign ?? "left",
      verticalAlign: "middle",
      angle: opts.angle ?? -0.02,
    }),
  ];
}

function arrow(label, x1, y1, x2, y2, opts = {}) {
  const color = opts.strokeColor ?? palette.ink;
  const elements = [
    {
      ...base("arrow", x1, y1, x2 - x1, y2 - y1, {
        strokeColor: color,
        strokeWidth: opts.strokeWidth ?? 2.5,
        roughness: 1.1,
      }),
      points: [
        [0, 0],
        [x2 - x1, y2 - y1],
      ],
      lastCommittedPoint: null,
      startBinding: null,
      endBinding: null,
      startArrowhead: null,
      endArrowhead: "arrow",
      elbowed: false,
    },
  ];
  if (label) {
    elements.push(
      text(
        label,
        (x1 + x2) / 2 - 72 + (opts.labelDx ?? 0),
        (y1 + y2) / 2 - 20 + (opts.labelDy ?? 0),
        144,
        34,
        { fontSize: 15, textColor: color },
      ),
    );
  }
  return elements;
}

function excalidraw(elements) {
  return {
    type: "excalidraw",
    version: 2,
    source: "https://github.com/excalidraw/excalidraw",
    elements,
    appState: {
      viewBackgroundColor: palette.paper,
      currentItemFontFamily: 2,
      gridSize: null,
    },
    files: {},
  };
}

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function svgText(label, x, y, width, opts = {}) {
  const lines = label.split("\n");
  const size = opts.size ?? 22;
  const lineHeight = opts.lineHeight ?? size * 1.25;
  const anchor = opts.anchor ?? "middle";
  const textX = anchor === "middle" ? x + width / 2 : x;
  const startY = y - ((lines.length - 1) * lineHeight) / 2;
  return `<g>${lines
    .map(
      (line, i) =>
        `<text x="${textX}" y="${startY + i * lineHeight}" text-anchor="${anchor}" dominant-baseline="middle" font-family="${FONT_STACK}" font-size="${size}" font-weight="${opts.weight ?? 560}" fill="${opts.fill ?? palette.ink}">${esc(line)}</text>`,
    )
    .join("")}</g>`;
}

function svgRect(label, x, y, width, height, opts = {}) {
  const stroke = opts.stroke ?? palette.ink;
  const fill = opts.fill ?? palette.white;
  const dash = opts.dash ? ` stroke-dasharray="${opts.dash}"` : "";
  const radius = opts.radius ?? 14;
  const labelY = y + height / 2 + (opts.labelOffsetY ?? 0);
  const shadow =
    opts.shadow === false
      ? ""
      : `<rect x="${x + 3}" y="${y + 4}" width="${width}" height="${height}" rx="${radius}" fill="${palette.ink}" opacity="0.055"/>`;
  return `
    ${shadow}
    <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="${opts.strokeWidth ?? 2}"${dash}/>
    ${svgText(label, x + 16, labelY, width - 32, {
      size: opts.size ?? 21,
      fill: opts.textFill ?? palette.ink,
      weight: opts.weight ?? 650,
      anchor: opts.anchor ?? "middle",
      lineHeight: opts.lineHeight,
    })}
  `;
}

function svgLabel(label, x, y, opts = {}) {
  return `<text x="${x}" y="${y}" font-family="${FONT_STACK}" font-size="${opts.size ?? 15}" font-weight="${opts.weight ?? 700}" fill="${opts.fill ?? palette.muted}" letter-spacing="0">${esc(label)}</text>`;
}

function svgLane(label, x, y, width, height, opts = {}) {
  return `
    <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="20" fill="${opts.fill ?? "none"}" stroke="${opts.stroke ?? palette.line}" stroke-width="1.5" stroke-dasharray="8 8"/>
    ${svgLabel(label, x + 20, y + 30, { fill: opts.textFill ?? palette.muted, size: opts.size ?? 14 })}
  `;
}

function svgNote(label, x, y, width, height, opts = {}) {
  const rotate = opts.rotate ?? -1.4;
  return `
    <g transform="rotate(${rotate} ${x + width / 2} ${y + height / 2})">
      <rect x="${x + 3}" y="${y + 4}" width="${width}" height="${height}" rx="9" fill="${palette.ink}" opacity="0.05"/>
      <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="9" fill="${opts.fill ?? palette.amberFill}" stroke="${opts.stroke ?? palette.amber}" stroke-width="1.5"/>
      ${svgText(label, x + 16, y + height / 2, width - 32, {
        size: opts.size ?? 15,
        fill: opts.textFill ?? palette.ink,
        weight: opts.weight ?? 620,
        anchor: "start",
        lineHeight: opts.lineHeight ?? (opts.size ?? 15) * 1.25,
      })}
    </g>
  `;
}

function svgArrow(label, x1, y1, x2, y2, opts = {}) {
  const stroke = opts.stroke ?? palette.ink;
  const marker = opts.marker ?? "ink";
  const midX = (x1 + x2) / 2 + (opts.labelDx ?? 0);
  const midY = (y1 + y2) / 2 + (opts.labelDy ?? 0);
  const path = opts.straight
    ? `M ${x1} ${y1} L ${x2} ${y2}`
    : `M ${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`;
  const labelPart = label
    ? `<g>
        <rect x="${midX - 59}" y="${midY - 17}" width="118" height="30" rx="15" fill="${palette.paper}" stroke="${stroke}" stroke-width="1" opacity="0.96"/>
        ${svgText(label, midX - 55, midY - 1, 110, {
          size: opts.labelSize ?? 13,
          fill: stroke,
          weight: 760,
        })}
      </g>`
    : "";
  return `
    <path d="${path}" fill="none" stroke="${stroke}" stroke-width="${opts.strokeWidth ?? 2.6}" stroke-linecap="round" marker-end="url(#arrow-${marker})"/>
    ${labelPart}
  `;
}

function svgShell(title, width, height, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title desc">
  <title id="title">${esc(title)}</title>
  <desc id="desc">Editorial Excalidraw-style system diagram for My Wedding Assistant.</desc>
  <defs>
    <pattern id="paper-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M 32 0 L 0 0 0 32" fill="none" stroke="${palette.paperGrid}" stroke-width="0.8" opacity="0.34"/>
    </pattern>
    <marker id="arrow-ink" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto" markerUnits="strokeWidth">
      <path d="M2,2 L10,6 L2,10" fill="none" stroke="${palette.ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="arrow-blue" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto" markerUnits="strokeWidth">
      <path d="M2,2 L10,6 L2,10" fill="none" stroke="${palette.blue}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="arrow-green" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto" markerUnits="strokeWidth">
      <path d="M2,2 L10,6 L2,10" fill="none" stroke="${palette.green}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="arrow-amber" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto" markerUnits="strokeWidth">
      <path d="M2,2 L10,6 L2,10" fill="none" stroke="${palette.amber}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="arrow-rose" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto" markerUnits="strokeWidth">
      <path d="M2,2 L10,6 L2,10" fill="none" stroke="${palette.rose}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="${width}" height="${height}" fill="${palette.paper}"/>
  <rect x="0" y="0" width="${width}" height="${height}" fill="url(#paper-grid)"/>
  ${body}
</svg>
`;
}

function capabilityMap() {
  seq = 0;
  const elements = [
    ...lane("INPUTS", 50, 125, 300, 375),
    ...lane("WORKSPACE", 402, 125, 440, 375),
    ...lane("OUTPUTS", 895, 125, 330, 375),
    ...lane("PLANNING HUBS", 50, 560, 1175, 150),
    ...rect("Gmail + Drive\nconnected by the agent", 86, 185, 230, 86, {
      strokeColor: palette.blue,
      backgroundColor: palette.blueFill,
      fontSize: 18,
    }),
    ...rect("Transcripts\nrecordings + notes", 86, 302, 230, 86, {
      strokeColor: palette.rose,
      backgroundColor: palette.roseFill,
      fontSize: 18,
    }),
    ...rect("Local files\nPDFs, exports, notes", 86, 419, 230, 86, {
      strokeColor: palette.green,
      backgroundColor: palette.greenFill,
      fontSize: 18,
    }),
    ...rect("💍 My Wedding Assistant\nrepo command center", 450, 206, 345, 118, {
      strokeColor: palette.ink,
      backgroundColor: palette.card,
      fontSize: 24,
    }),
    ...rect("Agent workflows\ncurate, draft, update", 450, 365, 345, 92, {
      strokeColor: palette.slate,
      backgroundColor: palette.slateFill,
      fontSize: 19,
    }),
    ...rect("Task tracker\nowners, dates, next actions", 932, 170, 250, 84, {
      strokeColor: palette.blue,
      backgroundColor: palette.blueFill,
      fontSize: 17,
    }),
    ...rect("Decision log\nconfirmed, pending, stale", 932, 286, 250, 84, {
      strokeColor: palette.amber,
      backgroundColor: palette.amberFill,
      fontSize: 17,
    }),
    ...rect("Drafts + recaps\nready for approval", 932, 402, 250, 84, {
      strokeColor: palette.green,
      backgroundColor: palette.greenFill,
      fontSize: 17,
    }),
    ...rect("Guests", 92, 604, 154, 58, { strokeColor: palette.slate, backgroundColor: palette.white, fontSize: 18 }),
    ...rect("Vendors", 278, 604, 154, 58, { strokeColor: palette.slate, backgroundColor: palette.white, fontSize: 18 }),
    ...rect("Events", 464, 604, 154, 58, { strokeColor: palette.slate, backgroundColor: palette.white, fontSize: 18 }),
    ...rect("Style", 650, 604, 154, 58, { strokeColor: palette.slate, backgroundColor: palette.white, fontSize: 18 }),
    ...rect("Legal docs", 836, 604, 154, 58, { strokeColor: palette.slate, backgroundColor: palette.white, fontSize: 18 }),
    ...rect("Email log", 1022, 604, 154, 58, { strokeColor: palette.slate, backgroundColor: palette.white, fontSize: 18 }),
    ...note("Blank template.\nNo sample guest data.", 540, 115, 220, 68, { fontSize: 15 }),
    ...arrow("collect", 316, 226, 450, 262, { strokeColor: palette.blue }),
    ...arrow("collect", 316, 345, 450, 286, { strokeColor: palette.rose }),
    ...arrow("collect", 316, 462, 450, 306, { strokeColor: palette.green }),
    ...arrow("run", 622, 324, 622, 365, { strokeColor: palette.slate }),
    ...arrow("write", 795, 255, 932, 214, { strokeColor: palette.blue }),
    ...arrow("write", 795, 292, 932, 328, { strokeColor: palette.amber }),
    ...arrow("draft", 795, 412, 932, 444, { strokeColor: palette.green }),
    ...arrow("", 622, 457, 622, 604, { strokeColor: palette.slate }),
  ];
  const svg = svgShell(
    "My Wedding Assistant capability map",
    1280,
    760,
    `
    ${svgText("My Wedding Assistant", 86, 54, 520, { size: 36, weight: 820, anchor: "start" })}
    ${svgText("A blank wedding command center for Codex, Claude Code, or any repo-aware agent.", 86, 94, 780, { size: 18, fill: palette.muted, weight: 520, anchor: "start" })}
    ${svgLane("INPUTS", 50, 130, 300, 382)}
    ${svgLane("WORKSPACE", 402, 130, 440, 382)}
    ${svgLane("OUTPUTS", 895, 130, 330, 382)}
    ${svgLane("PLANNING HUBS", 50, 570, 1175, 142)}
    ${svgRect("Gmail + Drive\nconnected by the agent", 86, 194, 230, 86, { fill: palette.blueFill, stroke: palette.blue, size: 17 })}
    ${svgRect("🎙️ Transcripts\nrecordings + notes", 86, 313, 230, 86, { fill: palette.roseFill, stroke: palette.rose, size: 17 })}
    ${svgRect("Local files\nPDFs, exports, notes", 86, 432, 230, 86, { fill: palette.greenFill, stroke: palette.green, size: 17 })}
    ${svgRect("💍 My Wedding Assistant\nrepo command center", 450, 215, 345, 120, { fill: palette.card, stroke: palette.ink, size: 23, weight: 800 })}
    ${svgRect("Agent workflows\ncurate, draft, update", 450, 374, 345, 92, { fill: palette.slateFill, stroke: palette.slate, size: 19 })}
    ${svgNote("Blank template.\nNo sample guest data.", 548, 126, 220, 70, { size: 15 })}
    ${svgRect("Task tracker\nowners, dates, next actions", 932, 179, 250, 84, { fill: palette.blueFill, stroke: palette.blue, size: 17 })}
    ${svgRect("Decision log\nconfirmed, pending, stale", 932, 299, 250, 84, { fill: palette.amberFill, stroke: palette.amber, size: 17 })}
    ${svgRect("Drafts + recaps\nready for approval", 932, 419, 250, 84, { fill: palette.greenFill, stroke: palette.green, size: 17 })}
    ${svgRect("Guests", 92, 616, 154, 58, { fill: palette.white, stroke: palette.slate, size: 18, shadow: false })}
    ${svgRect("Vendors", 278, 616, 154, 58, { fill: palette.white, stroke: palette.slate, size: 18, shadow: false })}
    ${svgRect("Events", 464, 616, 154, 58, { fill: palette.white, stroke: palette.slate, size: 18, shadow: false })}
    ${svgRect("Style", 650, 616, 154, 58, { fill: palette.white, stroke: palette.slate, size: 18, shadow: false })}
    ${svgRect("Legal docs", 836, 616, 154, 58, { fill: palette.white, stroke: palette.slate, size: 18, shadow: false })}
    ${svgRect("Email log", 1022, 616, 154, 58, { fill: palette.white, stroke: palette.slate, size: 18, shadow: false })}
    ${svgArrow("collect", 316, 237, 450, 274, { stroke: palette.blue, marker: "blue", labelDx: -4, labelDy: -22 })}
    ${svgArrow("collect", 316, 356, 450, 297, { stroke: palette.rose, marker: "rose", labelDx: -8, labelDy: -10 })}
    ${svgArrow("collect", 316, 475, 450, 316, { stroke: palette.green, marker: "green", labelDx: -12, labelDy: 8 })}
    ${svgArrow("run", 622, 335, 622, 374, { stroke: palette.slate, straight: true })}
    ${svgArrow("write", 795, 267, 932, 221, { stroke: palette.blue, marker: "blue", labelDy: -20 })}
    ${svgArrow("write", 795, 302, 932, 340, { stroke: palette.amber, marker: "amber", labelDy: 20 })}
    ${svgArrow("draft", 795, 424, 932, 456, { stroke: palette.green, marker: "green", labelDy: 20 })}
    ${svgArrow("", 622, 466, 622, 616, { stroke: palette.slate, straight: true })}
  `,
  );
  return { elements, svg };
}

function sourceFlow() {
  seq = 0;
  const elements = [
    ...lane("SOURCE MATERIAL", 45, 126, 300, 500),
    ...lane("AGENT REVIEW", 395, 126, 640, 500),
    ...lane("CURATED VAULT", 1080, 126, 270, 500),
    ...rect("Gmail\nvendor replies", 78, 180, 232, 74, { strokeColor: palette.blue, backgroundColor: palette.blueFill, fontSize: 17 }),
    ...rect("Google Drive\nfiles + sheets", 78, 286, 232, 74, { strokeColor: palette.green, backgroundColor: palette.greenFill, fontSize: 17 }),
    ...rect("🎙️ Transcripts\nrecordings + meetings", 78, 392, 232, 74, { strokeColor: palette.rose, backgroundColor: palette.roseFill, fontSize: 17 }),
    ...rect("Local notes\nPDFs + exports", 78, 498, 232, 74, { strokeColor: palette.amber, backgroundColor: palette.amberFill, fontSize: 17 }),
    ...rect("raw/unprocessed\nsource inbox", 440, 270, 250, 122, { strokeColor: palette.ink, backgroundColor: palette.white, fontSize: 21 }),
    ...rect("Codex or Claude Code\nreads repo instructions", 760, 270, 250, 122, {
      strokeColor: palette.slate,
      backgroundColor: palette.slateFill,
      fontSize: 20,
    }),
    ...rect("Wedding wiki\ntasks, pages, decisions", 1100, 200, 230, 108, { strokeColor: palette.blue, backgroundColor: palette.blueFill, fontSize: 16 }),
    ...rect("raw/processed\nreviewed archive", 1112, 428, 205, 96, { strokeColor: palette.green, backgroundColor: palette.greenFill, fontSize: 18 }),
    ...note("Optional private mode:\nignored files for sensitive docs.", 548, 514, 330, 72, {
      strokeColor: palette.rose,
      backgroundColor: palette.roseFill,
      fontSize: 15,
      angle: 0.015,
    }),
    ...arrow("drop", 310, 217, 440, 300, { strokeColor: palette.blue }),
    ...arrow("export", 310, 323, 440, 320, { strokeColor: palette.green }),
    ...arrow("paste", 310, 429, 440, 340, { strokeColor: palette.rose }),
    ...arrow("save", 310, 535, 440, 360, { strokeColor: palette.amber }),
    ...arrow("review", 690, 331, 760, 331, { strokeColor: palette.slate }),
    ...arrow("curate", 1010, 313, 1100, 254, { strokeColor: palette.blue }),
    ...arrow("preserve", 1010, 351, 1112, 476, { strokeColor: palette.green }),
  ];
  const svg = svgShell(
    "Source to command center flow",
    1360,
    700,
    `
    ${svgText("Source material becomes an organized wedding vault", 74, 55, 760, { size: 32, weight: 800, anchor: "start" })}
    ${svgText("Emails, Drive files, transcripts, meeting notes, PDFs, and exports stay preserved before curation.", 74, 94, 890, { size: 18, fill: palette.muted, weight: 520, anchor: "start" })}
    ${svgLane("SOURCE MATERIAL", 45, 134, 300, 492)}
    ${svgLane("AGENT REVIEW", 395, 134, 640, 492)}
    ${svgLane("CURATED VAULT", 1080, 134, 270, 492)}
    ${svgRect("Gmail\nvendor replies", 78, 186, 232, 74, { fill: palette.blueFill, stroke: palette.blue, size: 17 })}
    ${svgRect("Google Drive\nfiles + sheets", 78, 294, 232, 74, { fill: palette.greenFill, stroke: palette.green, size: 17 })}
    ${svgRect("🎙️ Transcripts\nrecordings + meetings", 78, 402, 232, 74, { fill: palette.roseFill, stroke: palette.rose, size: 17 })}
    ${svgRect("Local notes\nPDFs + exports", 78, 510, 232, 74, { fill: palette.amberFill, stroke: palette.amber, size: 17 })}
    ${svgRect("raw/unprocessed\nsource inbox", 440, 278, 250, 122, { fill: palette.white, stroke: palette.ink, size: 21 })}
    ${svgRect("Codex or Claude Code\nreads repo instructions", 760, 278, 250, 122, { fill: palette.slateFill, stroke: palette.slate, size: 20 })}
    ${svgRect("Wedding wiki\ntasks, pages, decisions", 1100, 207, 230, 108, { fill: palette.blueFill, stroke: palette.blue, size: 16 })}
    ${svgRect("raw/processed\nreviewed archive", 1112, 441, 205, 96, { fill: palette.greenFill, stroke: palette.green, size: 18 })}
    ${svgNote("Optional private mode:\nignored files for sensitive docs.", 548, 526, 330, 72, { fill: palette.roseFill, stroke: palette.rose, rotate: 1.2, size: 15 })}
    ${svgArrow("drop", 310, 223, 440, 308, { stroke: palette.blue, marker: "blue", labelDx: 2, labelDy: -20 })}
    ${svgArrow("export", 310, 331, 440, 328, { stroke: palette.green, marker: "green", labelDy: -20 })}
    ${svgArrow("paste", 310, 439, 440, 348, { stroke: palette.rose, marker: "rose", labelDy: -20 })}
    ${svgArrow("save", 310, 547, 440, 368, { stroke: palette.amber, marker: "amber", labelDy: 18 })}
    ${svgArrow("review", 690, 339, 760, 339, { stroke: palette.slate, straight: true })}
    ${svgArrow("curate", 1010, 321, 1100, 261, { stroke: palette.blue, marker: "blue", labelDy: -20 })}
    ${svgArrow("preserve", 1010, 359, 1112, 489, { stroke: palette.green, marker: "green", labelDy: 22 })}
  `,
  );
  return { elements, svg };
}

function agentLoop() {
  seq = 0;
  const elements = [
    ...lane("CONTROLLED AGENT LOOP", 70, 110, 1085, 440),
    ...rect("1. You ask\nwhat changed?", 118, 190, 220, 94, { strokeColor: palette.blue, backgroundColor: palette.blueFill, fontSize: 19 }),
    ...rect("2. Codex or Claude Code\nreads instructions", 430, 150, 270, 112, {
      strokeColor: palette.slate,
      backgroundColor: palette.slateFill,
      fontSize: 18,
    }),
    ...rect("3. Source check\nraw inbox, Gmail, Drive", 822, 150, 270, 112, {
      strokeColor: palette.green,
      backgroundColor: palette.greenFill,
      fontSize: 18,
    }),
    ...rect("4. Vault update\ntasks, pages, decisions", 822, 388, 270, 112, {
      strokeColor: palette.blue,
      backgroundColor: palette.blueFill,
      fontSize: 18,
    }),
    ...rect("5. Human approval\nsend, book, pay, finalize", 430, 418, 270, 112, {
      strokeColor: palette.rose,
      backgroundColor: palette.roseFill,
      fontSize: 18,
    }),
    ...rect("6. Clear recap\nurgent list + next step", 118, 388, 220, 94, {
      strokeColor: palette.amber,
      backgroundColor: palette.amberFill,
      fontSize: 18,
    }),
    ...note("Agent can organize and draft.\nUser approves external actions.", 450, 286, 260, 70, {
      strokeColor: palette.ink,
      backgroundColor: palette.card,
      fontSize: 15,
    }),
    ...arrow("ask", 338, 237, 430, 206, { strokeColor: palette.blue }),
    ...arrow("inspect", 700, 206, 822, 206, { strokeColor: palette.slate }),
    ...arrow("curate", 957, 262, 957, 388, { strokeColor: palette.green }),
    ...arrow("report", 822, 444, 700, 474, { strokeColor: palette.blue }),
    ...arrow("approve", 430, 474, 338, 435, { strokeColor: palette.rose }),
    ...arrow("loop", 228, 388, 228, 284, { strokeColor: palette.amber }),
  ];
  const svg = svgShell(
    "Agent operating loop",
    1240,
    620,
    `
    ${svgText("Agent operating loop", 80, 55, 420, { size: 32, weight: 800, anchor: "start" })}
    ${svgText("Codex or Claude Code can update the repo. The user keeps approval over sends, bookings, payments, and final decisions.", 80, 94, 910, { size: 18, fill: palette.muted, weight: 520, anchor: "start" })}
    ${svgLane("CONTROLLED AGENT LOOP", 70, 120, 1085, 440)}
    ${svgRect("1. You ask\nwhat changed?", 118, 198, 220, 94, { fill: palette.blueFill, stroke: palette.blue, size: 19 })}
    ${svgRect("2. Codex or Claude Code\nreads instructions", 430, 158, 270, 112, { fill: palette.slateFill, stroke: palette.slate, size: 18 })}
    ${svgRect("3. Source check\nraw inbox, Gmail, Drive", 822, 158, 270, 112, { fill: palette.greenFill, stroke: palette.green, size: 18 })}
    ${svgRect("4. Vault update\ntasks, pages, decisions", 822, 398, 270, 112, { fill: palette.blueFill, stroke: palette.blue, size: 18 })}
    ${svgRect("5. Human approval\nsend, book, pay, finalize", 430, 428, 270, 112, { fill: palette.roseFill, stroke: palette.rose, size: 18 })}
    ${svgRect("6. Clear recap\nurgent list + next step", 118, 398, 220, 94, { fill: palette.amberFill, stroke: palette.amber, size: 18 })}
    ${svgNote("Agent can organize and draft.\nUser approves external actions.", 450, 296, 260, 70, { fill: palette.card, stroke: palette.ink, size: 15 })}
    ${svgArrow("ask", 338, 245, 430, 214, { stroke: palette.blue, marker: "blue", labelDy: -22 })}
    ${svgArrow("inspect", 700, 214, 822, 214, { stroke: palette.slate, straight: true })}
    ${svgArrow("curate", 957, 270, 957, 398, { stroke: palette.green, marker: "green", straight: true })}
    ${svgArrow("report", 822, 454, 700, 484, { stroke: palette.blue, marker: "blue", labelDy: 20 })}
    ${svgArrow("approve", 430, 484, 338, 445, { stroke: palette.rose, marker: "rose", labelDy: 20 })}
    ${svgArrow("loop", 228, 398, 228, 292, { stroke: palette.amber, marker: "amber", straight: true })}
  `,
  );
  return { elements, svg };
}

function writeDiagram(slug, title, diagram) {
  const excalidrawPath = join(OUT_DIR, `${slug}.excalidraw`);
  const svgPath = join(OUT_DIR, `${slug}.svg`);
  writeFileSync(excalidrawPath, `${JSON.stringify(excalidraw(diagram.elements), null, 2)}\n`);
  writeFileSync(svgPath, `${diagram.svg.split("\n").map((line) => line.trimEnd()).join("\n").trimEnd()}\n`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeDiagram("capability-map", "Capability Map", capabilityMap());
writeDiagram("source-flow", "Source Flow", sourceFlow());
writeDiagram("agent-loop", "Agent Operating Loop", agentLoop());
