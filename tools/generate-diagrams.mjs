import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = "attachments/diagrams";

const palette = {
  ink: "#1f2933",
  muted: "#52606d",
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
  paper: "#fffdf7",
  white: "#ffffff",
  grayFill: "#f4f6f8",
};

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
    angle: 0,
    strokeColor: opts.strokeColor ?? palette.ink,
    backgroundColor: opts.backgroundColor ?? "transparent",
    fillStyle: "solid",
    strokeWidth: opts.strokeWidth ?? 2,
    strokeStyle: opts.strokeStyle ?? "solid",
    roughness: opts.roughness ?? 1,
    opacity: 100,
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

function rect(label, x, y, width, height, opts = {}) {
  return [
    base("rectangle", x, y, width, height, opts),
    text(label, x + 16, y + 14, width - 32, height - 28, opts),
  ];
}

function text(label, x, y, width, height, opts = {}) {
  const fontSize = opts.fontSize ?? 24;
  return {
    ...base("text", x, y, width, height, {
      strokeColor: opts.textColor ?? palette.ink,
      backgroundColor: "transparent",
      roughness: 0,
      strokeWidth: 1,
    }),
    text: label,
    fontSize,
    fontFamily: 1,
    textAlign: opts.textAlign ?? "center",
    verticalAlign: opts.verticalAlign ?? "middle",
    containerId: null,
    originalText: label,
    autoResize: false,
    lineHeight: 1.25,
  };
}

function arrow(label, x1, y1, x2, y2, opts = {}) {
  const color = opts.strokeColor ?? palette.ink;
  const elements = [
    {
      ...base("arrow", x1, y1, x2 - x1, y2 - y1, {
        strokeColor: color,
        strokeWidth: opts.strokeWidth ?? 3,
        roughness: 1,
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
        (x1 + x2) / 2 - 76,
        (y1 + y2) / 2 - 24,
        152,
        40,
        { fontSize: 16, textColor: color },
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
      currentItemFontFamily: 1,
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
  const lineHeight = size * 1.24;
  const startY = y - ((lines.length - 1) * lineHeight) / 2;
  return `<g>${lines
    .map(
      (line, i) =>
        `<text x="${x + width / 2}" y="${startY + i * lineHeight}" text-anchor="middle" dominant-baseline="middle" font-family="'Segoe Print', 'Bradley Hand', 'Comic Sans MS', system-ui, sans-serif" font-size="${size}" font-weight="${opts.weight ?? 500}" fill="${opts.fill ?? palette.ink}">${esc(line)}</text>`,
    )
    .join("")}</g>`;
}

function svgRect(label, x, y, width, height, opts = {}) {
  const stroke = opts.stroke ?? palette.ink;
  const fill = opts.fill ?? palette.white;
  const dash = opts.dash ? ` stroke-dasharray="${opts.dash}"` : "";
  const radius = opts.radius ?? 22;
  const labelY = y + height / 2 + (opts.labelOffsetY ?? 0);
  return `
    <rect x="${x + 4}" y="${y + 5}" width="${width}" height="${height}" rx="${radius}" fill="#1f2933" opacity="0.07"/>
    <rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" fill="${fill}" stroke="${stroke}" stroke-width="${opts.strokeWidth ?? 2.5}"${dash}/>
    ${svgText(label, x + 12, labelY, width - 24, { size: opts.size ?? 22, fill: opts.textFill ?? palette.ink, weight: opts.weight ?? 600 })}
  `;
}

function svgArrow(label, x1, y1, x2, y2, opts = {}) {
  const stroke = opts.stroke ?? palette.ink;
  const labelPart = label
    ? `<rect x="${(x1 + x2) / 2 - 78}" y="${(y1 + y2) / 2 - 20}" width="156" height="34" rx="12" fill="${palette.paper}" opacity="0.92"/>
       ${svgText(label, (x1 + x2) / 2 - 78, (y1 + y2) / 2 - 3, 156, { size: opts.labelSize ?? 15, fill: stroke, weight: 600 })}`
    : "";
  return `
    <path d="M ${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}" fill="none" stroke="${stroke}" stroke-width="${opts.strokeWidth ?? 3}" stroke-linecap="round" marker-end="url(#arrow-${opts.marker ?? "ink"})"/>
    ${labelPart}
  `;
}

function svgShell(title, width, height, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="title desc">
  <title id="title">${esc(title)}</title>
  <desc id="desc">Hand-drawn style system diagram for My Wedding Assistant.</desc>
  <defs>
    <marker id="arrow-ink" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto" markerUnits="strokeWidth">
      <path d="M2,2 L10,6 L2,10" fill="none" stroke="${palette.ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="arrow-blue" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto" markerUnits="strokeWidth">
      <path d="M2,2 L10,6 L2,10" fill="none" stroke="${palette.blue}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="arrow-green" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto" markerUnits="strokeWidth">
      <path d="M2,2 L10,6 L2,10" fill="none" stroke="${palette.green}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
    <marker id="arrow-rose" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto" markerUnits="strokeWidth">
      <path d="M2,2 L10,6 L2,10" fill="none" stroke="${palette.rose}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="${width}" height="${height}" fill="${palette.paper}"/>
  ${body}
</svg>
`;
}

function capabilityMap() {
  const elements = [
    ...rect("My Wedding\nAssistant", 500, 300, 280, 120, {
      strokeColor: palette.ink,
      backgroundColor: palette.yellowFill,
      fontSize: 30,
    }),
    ...rect("Task tracker\nowners, dates, next actions", 70, 70, 300, 110, {
      strokeColor: palette.blue,
      backgroundColor: palette.blueFill,
      fontSize: 20,
    }),
    ...rect("Source inbox\nemails, PDFs, exports", 490, 55, 300, 110, {
      strokeColor: palette.green,
      backgroundColor: palette.greenFill,
      fontSize: 20,
    }),
    ...rect("Vendor desk\nquotes, asks, contracts", 910, 70, 300, 110, {
      strokeColor: palette.rose,
      backgroundColor: palette.roseFill,
      fontSize: 20,
    }),
    ...rect("People hub\nguests, family, wedding party", 50, 320, 310, 110, {
      strokeColor: palette.purple,
      backgroundColor: palette.purpleFill,
      fontSize: 20,
    }),
    ...rect("Events\nceremony, reception, run of show", 920, 320, 310, 110, {
      strokeColor: palette.purple,
      backgroundColor: palette.purpleFill,
      fontSize: 20,
    }),
    ...rect("Style\nattire, decor, mood board", 80, 565, 300, 110, {
      strokeColor: palette.yellow,
      backgroundColor: palette.yellowFill,
      fontSize: 20,
    }),
    ...rect("Documents\nDrive map, files, contracts", 490, 580, 300, 110, {
      strokeColor: palette.blue,
      backgroundColor: palette.blueFill,
      fontSize: 20,
    }),
    ...rect("Decisions\nconfirmed, pending, stale", 900, 565, 310, 110, {
      strokeColor: palette.green,
      backgroundColor: palette.greenFill,
      fontSize: 20,
    }),
    ...arrow("", 500, 325, 365, 150, { strokeColor: palette.blue }),
    ...arrow("", 640, 300, 640, 170, { strokeColor: palette.green }),
    ...arrow("", 780, 325, 920, 150, { strokeColor: palette.rose }),
    ...arrow("", 500, 365, 360, 375, { strokeColor: palette.purple }),
    ...arrow("", 780, 365, 920, 375, { strokeColor: palette.purple }),
    ...arrow("", 520, 415, 360, 595, { strokeColor: palette.yellow }),
    ...arrow("", 640, 420, 640, 580, { strokeColor: palette.blue }),
    ...arrow("", 760, 415, 920, 595, { strokeColor: palette.green }),
  ];
  const svg = svgShell(
    "My Wedding Assistant capability map",
    1280,
    760,
    `
    ${svgText("My Wedding Assistant", 410, 42, 460, { size: 34, weight: 700 })}
    ${svgText("A repo-aware agent keeps the moving parts tied to source-backed pages.", 300, 86, 680, { size: 18, fill: palette.muted, weight: 500 })}
    ${svgRect("My Wedding\nAssistant", 500, 310, 280, 120, { fill: palette.yellowFill, stroke: palette.ink, size: 31, weight: 700 })}
    ${svgRect("Task tracker\nowners, dates, next actions", 70, 92, 300, 116, { fill: palette.blueFill, stroke: palette.blue, size: 20 })}
    ${svgRect("Source inbox\nemails, PDFs, exports", 490, 78, 300, 116, { fill: palette.greenFill, stroke: palette.green, size: 20 })}
    ${svgRect("Vendor desk\nquotes, asks, contracts", 910, 92, 300, 116, { fill: palette.roseFill, stroke: palette.rose, size: 20 })}
    ${svgRect("People hub\nguests, family, wedding party", 50, 335, 310, 116, { fill: palette.purpleFill, stroke: palette.purple, size: 20 })}
    ${svgRect("Events\nceremony, reception, run of show", 920, 335, 310, 116, { fill: palette.purpleFill, stroke: palette.purple, size: 20 })}
    ${svgRect("Style\nattire, decor, mood board", 80, 585, 300, 116, { fill: palette.yellowFill, stroke: palette.yellow, size: 20 })}
    ${svgRect("Documents\nDrive map, files, contracts", 490, 600, 300, 116, { fill: palette.blueFill, stroke: palette.blue, size: 20 })}
    ${svgRect("Decisions\nconfirmed, pending, stale", 900, 585, 310, 116, { fill: palette.greenFill, stroke: palette.green, size: 20 })}
    ${svgArrow("", 505, 338, 370, 152, { stroke: palette.blue, marker: "blue" })}
    ${svgArrow("", 640, 308, 640, 200, { stroke: palette.green, marker: "green" })}
    ${svgArrow("", 775, 338, 910, 152, { stroke: palette.rose, marker: "rose" })}
    ${svgArrow("", 500, 373, 365, 393, { stroke: palette.purple })}
    ${svgArrow("", 780, 373, 915, 393, { stroke: palette.purple })}
    ${svgArrow("", 520, 426, 380, 640, { stroke: palette.yellow })}
    ${svgArrow("", 640, 430, 640, 595, { stroke: palette.blue, marker: "blue" })}
    ${svgArrow("", 760, 426, 900, 640, { stroke: palette.green, marker: "green" })}
  `,
  );
  return { elements, svg };
}

function sourceFlow() {
  const elements = [
    ...rect("Gmail\nvendor replies", 60, 100, 220, 100, { strokeColor: palette.blue, backgroundColor: palette.blueFill, fontSize: 20 }),
    ...rect("Google Drive\nfiles + sheets", 60, 260, 220, 100, { strokeColor: palette.green, backgroundColor: palette.greenFill, fontSize: 20 }),
    ...rect("Local notes\nPDFs + exports", 60, 420, 220, 100, { strokeColor: palette.yellow, backgroundColor: palette.yellowFill, fontSize: 20 }),
    ...rect("raw/unprocessed\nsource inbox", 360, 245, 260, 130, { strokeColor: palette.ink, backgroundColor: palette.white, fontSize: 23 }),
    ...rect("Agent workflows\ningest, triage, draft", 700, 245, 260, 130, { strokeColor: palette.purple, backgroundColor: palette.purpleFill, fontSize: 23 }),
    ...rect("Wedding wiki\ntasks, vendors, decisions", 1040, 120, 260, 120, { strokeColor: palette.blue, backgroundColor: palette.blueFill, fontSize: 21 }),
    ...rect("raw/processed\nreviewed archive", 1040, 405, 260, 110, { strokeColor: palette.green, backgroundColor: palette.greenFill, fontSize: 21 }),
    ...rect("Private mode\noptional ignored files", 360, 505, 600, 90, { strokeColor: palette.rose, backgroundColor: palette.roseFill, strokeStyle: "dashed", fontSize: 20 }),
    ...arrow("drop in", 280, 150, 360, 280, { strokeColor: palette.blue }),
    ...arrow("export", 280, 310, 360, 310, { strokeColor: palette.green }),
    ...arrow("save", 280, 470, 360, 340, { strokeColor: palette.yellow }),
    ...arrow("review", 620, 310, 700, 310, { strokeColor: palette.purple }),
    ...arrow("curate", 960, 285, 1040, 180, { strokeColor: palette.blue }),
    ...arrow("preserve", 960, 350, 1040, 455, { strokeColor: palette.green }),
  ];
  const svg = svgShell(
    "Source to command center flow",
    1360,
    680,
    `
    ${svgText("From scattered source material to command center", 320, 45, 720, { size: 32, weight: 700 })}
    ${svgText("Raw files stay preserved. Useful facts become tasks, pages, decisions, and drafts.", 280, 90, 800, { size: 18, fill: palette.muted })}
    ${svgRect("Gmail\nvendor replies", 60, 130, 220, 104, { fill: palette.blueFill, stroke: palette.blue, size: 20 })}
    ${svgRect("Google Drive\nfiles + sheets", 60, 285, 220, 104, { fill: palette.greenFill, stroke: palette.green, size: 20 })}
    ${svgRect("Local notes\nPDFs + exports", 60, 440, 220, 104, { fill: palette.yellowFill, stroke: palette.yellow, size: 20 })}
    ${svgRect("raw/unprocessed\nsource inbox", 360, 275, 260, 132, { fill: palette.white, stroke: palette.ink, size: 23 })}
    ${svgRect("Agent workflows\ningest, triage, draft", 700, 275, 260, 132, { fill: palette.purpleFill, stroke: palette.purple, size: 23 })}
    ${svgRect("Wedding wiki\ntasks, vendors, decisions", 1040, 145, 260, 124, { fill: palette.blueFill, stroke: palette.blue, size: 21 })}
    ${svgRect("raw/processed\nreviewed archive", 1040, 425, 260, 112, { fill: palette.greenFill, stroke: palette.green, size: 21 })}
    ${svgRect("Private mode\noptional ignored files", 360, 530, 600, 90, { fill: palette.roseFill, stroke: palette.rose, dash: "9 8", size: 20 })}
    ${svgArrow("drop in", 280, 182, 360, 310, { stroke: palette.blue, marker: "blue" })}
    ${svgArrow("export", 280, 337, 360, 337, { stroke: palette.green, marker: "green" })}
    ${svgArrow("save", 280, 492, 360, 370, { stroke: palette.yellow })}
    ${svgArrow("review", 620, 340, 700, 340, { stroke: palette.purple })}
    ${svgArrow("curate", 960, 314, 1040, 205, { stroke: palette.blue, marker: "blue" })}
    ${svgArrow("preserve", 960, 382, 1040, 482, { stroke: palette.green, marker: "green" })}
  `,
  );
  return { elements, svg };
}

function agentLoop() {
  const elements = [
    ...rect("You ask\nwhat next?", 90, 120, 240, 100, { strokeColor: palette.blue, backgroundColor: palette.blueFill, fontSize: 22 }),
    ...rect("Agent reads\nindex + tasks + decisions", 430, 90, 300, 120, { strokeColor: palette.purple, backgroundColor: palette.purpleFill, fontSize: 21 }),
    ...rect("Checks sources\nraw inbox + Gmail/Drive", 840, 90, 300, 120, { strokeColor: palette.green, backgroundColor: palette.greenFill, fontSize: 21 }),
    ...rect("Updates vault\ntasks, pages, log", 840, 355, 300, 120, { strokeColor: palette.blue, backgroundColor: palette.blueFill, fontSize: 21 }),
    ...rect("Returns useful output\nurgent list, draft, next action", 430, 385, 300, 120, { strokeColor: palette.yellow, backgroundColor: palette.yellowFill, fontSize: 21 }),
    ...rect("Approval gate\nsend, book, pay, finalize", 90, 360, 240, 120, { strokeColor: palette.rose, backgroundColor: palette.roseFill, fontSize: 20 }),
    ...arrow("ask", 330, 170, 430, 150, { strokeColor: palette.blue }),
    ...arrow("inspect", 730, 150, 840, 150, { strokeColor: palette.purple }),
    ...arrow("curate", 990, 210, 990, 355, { strokeColor: palette.green }),
    ...arrow("summarize", 840, 415, 730, 445, { strokeColor: palette.blue }),
    ...arrow("approve only", 430, 445, 330, 420, { strokeColor: palette.rose }),
    ...arrow("next loop", 210, 360, 210, 220, { strokeColor: palette.yellow }),
  ];
  const svg = svgShell(
    "Agent operating loop",
    1240,
    620,
    `
    ${svgText("Agent operating loop", 390, 45, 460, { size: 33, weight: 700 })}
    ${svgText("The agent can organize and draft. You approve sends, bookings, payments, and final decisions.", 220, 88, 800, { size: 18, fill: palette.muted })}
    ${svgRect("You ask\nwhat next?", 90, 130, 240, 104, { fill: palette.blueFill, stroke: palette.blue, size: 22 })}
    ${svgRect("Agent reads\nindex + tasks + decisions", 430, 100, 300, 124, { fill: palette.purpleFill, stroke: palette.purple, size: 21 })}
    ${svgRect("Checks sources\nraw inbox + Gmail/Drive", 840, 100, 300, 124, { fill: palette.greenFill, stroke: palette.green, size: 21 })}
    ${svgRect("Updates vault\ntasks, pages, log", 840, 365, 300, 124, { fill: palette.blueFill, stroke: palette.blue, size: 21 })}
    ${svgRect("Returns useful output\nurgent list, draft, next action", 430, 395, 300, 124, { fill: palette.yellowFill, stroke: palette.yellow, size: 21 })}
    ${svgRect("Approval gate\nsend, book, pay, finalize", 90, 370, 240, 124, { fill: palette.roseFill, stroke: palette.rose, size: 20 })}
    ${svgArrow("ask", 330, 182, 430, 162, { stroke: palette.blue, marker: "blue" })}
    ${svgArrow("inspect", 730, 162, 840, 162, { stroke: palette.purple })}
    ${svgArrow("curate", 990, 224, 990, 365, { stroke: palette.green, marker: "green" })}
    ${svgArrow("summarize", 840, 427, 730, 457, { stroke: palette.blue, marker: "blue" })}
    ${svgArrow("approve only", 430, 457, 330, 432, { stroke: palette.rose, marker: "rose" })}
    ${svgArrow("next loop", 210, 370, 210, 235, { stroke: palette.yellow })}
  `,
  );
  return { elements, svg };
}

function writeDiagram(slug, title, diagram) {
  const excalidrawPath = join(OUT_DIR, `${slug}.excalidraw`);
  const svgPath = join(OUT_DIR, `${slug}.svg`);
  writeFileSync(excalidrawPath, `${JSON.stringify(excalidraw(diagram.elements), null, 2)}\n`);
  writeFileSync(svgPath, diagram.svg);
}

mkdirSync(OUT_DIR, { recursive: true });
writeDiagram("capability-map", "Capability Map", capabilityMap());
writeDiagram("source-flow", "Source Flow", sourceFlow());
writeDiagram("agent-loop", "Agent Operating Loop", agentLoop());
