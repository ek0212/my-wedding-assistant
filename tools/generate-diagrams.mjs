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
    fontFamily: 2,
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
  const lineHeight = size * 1.24;
  const startY = y - ((lines.length - 1) * lineHeight) / 2;
  return `<g>${lines
    .map(
      (line, i) =>
        `<text x="${x + width / 2}" y="${startY + i * lineHeight}" text-anchor="middle" dominant-baseline="middle" font-family="Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="${size}" font-weight="${opts.weight ?? 500}" fill="${opts.fill ?? palette.ink}">${esc(line)}</text>`,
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
    ? svgText(label, (x1 + x2) / 2 - 78, (y1 + y2) / 2 - 3, 156, {
        size: opts.labelSize ?? 15,
        fill: stroke,
        weight: 700,
      })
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
  seq = 0;
  const elements = [
    ...rect("💍 My Wedding\nAssistant", 500, 340, 280, 120, {
      strokeColor: palette.ink,
      backgroundColor: palette.yellowFill,
      fontSize: 30,
    }),
    ...rect("✅ Task tracker\nowners, dates, next actions", 70, 120, 315, 110, {
      strokeColor: palette.blue,
      backgroundColor: palette.blueFill,
      fontSize: 20,
    }),
    ...rect("📥 Source inbox\nemails, PDFs, exports", 490, 115, 300, 110, {
      strokeColor: palette.green,
      backgroundColor: palette.greenFill,
      fontSize: 20,
    }),
    ...rect("🤝 Vendor desk\nquotes, asks, contracts", 895, 120, 315, 110, {
      strokeColor: palette.rose,
      backgroundColor: palette.roseFill,
      fontSize: 20,
    }),
    ...rect("👥 People hub\nguests, family, wedding party", 50, 365, 330, 110, {
      strokeColor: palette.purple,
      backgroundColor: palette.purpleFill,
      fontSize: 20,
    }),
    ...rect("🎉 Events\nceremony, reception, run of show", 900, 365, 330, 110, {
      strokeColor: palette.purple,
      backgroundColor: palette.purpleFill,
      fontSize: 20,
    }),
    ...rect("🎨 Style\nattire, decor, mood board", 80, 635, 310, 110, {
      strokeColor: palette.yellow,
      backgroundColor: palette.yellowFill,
      fontSize: 20,
    }),
    ...rect("📂 Documents\nDrive map, files, contracts", 490, 650, 300, 110, {
      strokeColor: palette.blue,
      backgroundColor: palette.blueFill,
      fontSize: 20,
    }),
    ...rect("📌 Decisions\nconfirmed, pending, stale", 890, 635, 330, 110, {
      strokeColor: palette.green,
      backgroundColor: palette.greenFill,
      fontSize: 20,
    }),
    ...arrow("", 500, 365, 385, 175, { strokeColor: palette.blue }),
    ...arrow("", 640, 340, 640, 230, { strokeColor: palette.green }),
    ...arrow("", 780, 365, 895, 175, { strokeColor: palette.rose }),
    ...arrow("", 500, 405, 380, 420, { strokeColor: palette.purple }),
    ...arrow("", 780, 405, 900, 420, { strokeColor: palette.purple }),
    ...arrow("", 520, 455, 390, 690, { strokeColor: palette.yellow }),
    ...arrow("", 640, 460, 640, 650, { strokeColor: palette.blue }),
    ...arrow("", 760, 455, 890, 690, { strokeColor: palette.green }),
  ];
  const svg = svgShell(
    "My Wedding Assistant capability map",
    1280,
    820,
    `
    ${svgText("💍 My Wedding Assistant", 410, 42, 460, { size: 34, weight: 800 })}
    ${svgText("A repo-aware agent keeps the moving parts tied to source-backed pages.", 300, 86, 680, { size: 18, fill: palette.muted, weight: 500 })}
    ${svgRect("💍 My Wedding\nAssistant", 500, 350, 280, 120, { fill: palette.yellowFill, stroke: palette.ink, size: 29, weight: 800 })}
    ${svgRect("✅ Task tracker\nowners, dates, next actions", 70, 132, 315, 116, { fill: palette.blueFill, stroke: palette.blue, size: 19 })}
    ${svgRect("📥 Source inbox\nemails, PDFs, exports", 490, 128, 300, 116, { fill: palette.greenFill, stroke: palette.green, size: 19 })}
    ${svgRect("🤝 Vendor desk\nquotes, asks, contracts", 895, 132, 315, 116, { fill: palette.roseFill, stroke: palette.rose, size: 19 })}
    ${svgRect("👥 People hub\nguests, family, wedding party", 50, 380, 330, 116, { fill: palette.purpleFill, stroke: palette.purple, size: 19 })}
    ${svgRect("🎉 Events\nceremony, reception, run of show", 900, 380, 330, 116, { fill: palette.purpleFill, stroke: palette.purple, size: 19 })}
    ${svgRect("🎨 Style\nattire, decor, mood board", 80, 652, 310, 116, { fill: palette.yellowFill, stroke: palette.yellow, size: 19 })}
    ${svgRect("📂 Documents\nDrive map, files, contracts", 490, 666, 300, 116, { fill: palette.blueFill, stroke: palette.blue, size: 19 })}
    ${svgRect("📌 Decisions\nconfirmed, pending, stale", 890, 652, 330, 116, { fill: palette.greenFill, stroke: palette.green, size: 19 })}
    ${svgArrow("", 505, 378, 385, 190, { stroke: palette.blue, marker: "blue" })}
    ${svgArrow("", 640, 350, 640, 248, { stroke: palette.green, marker: "green" })}
    ${svgArrow("", 775, 378, 895, 190, { stroke: palette.rose, marker: "rose" })}
    ${svgArrow("", 500, 413, 380, 438, { stroke: palette.purple })}
    ${svgArrow("", 780, 413, 900, 438, { stroke: palette.purple })}
    ${svgArrow("", 520, 466, 390, 710, { stroke: palette.yellow })}
    ${svgArrow("", 640, 470, 640, 660, { stroke: palette.blue, marker: "blue" })}
    ${svgArrow("", 760, 466, 890, 710, { stroke: palette.green, marker: "green" })}
  `,
  );
  return { elements, svg };
}

function sourceFlow() {
  seq = 0;
  const elements = [
    ...rect("💌 Gmail\nvendor replies", 60, 125, 235, 96, { strokeColor: palette.blue, backgroundColor: palette.blueFill, fontSize: 18 }),
    ...rect("📂 Google Drive\nfiles + sheets", 60, 255, 235, 96, { strokeColor: palette.green, backgroundColor: palette.greenFill, fontSize: 18 }),
    ...rect("🎙️ Transcripts\nrecordings + meetings", 60, 385, 235, 96, { strokeColor: palette.rose, backgroundColor: palette.roseFill, fontSize: 18 }),
    ...rect("📝 Local files\nnotes, PDFs, exports", 60, 515, 235, 96, { strokeColor: palette.yellow, backgroundColor: palette.yellowFill, fontSize: 18 }),
    ...rect("📥 raw/unprocessed\nsource inbox", 365, 330, 280, 132, { strokeColor: palette.ink, backgroundColor: palette.white, fontSize: 22 }),
    ...rect("⚙️ Agent workflows\ningest, triage, draft", 715, 330, 280, 132, { strokeColor: palette.purple, backgroundColor: palette.purpleFill, fontSize: 22 }),
    ...rect("🗂️ Wedding wiki\ntasks, vendors, decisions", 1060, 180, 260, 124, { strokeColor: palette.blue, backgroundColor: palette.blueFill, fontSize: 20 }),
    ...rect("🗃️ raw/processed\nreviewed archive", 1060, 510, 260, 112, { strokeColor: palette.green, backgroundColor: palette.greenFill, fontSize: 20 }),
    ...rect("🔒 Private mode\noptional ignored files", 365, 650, 630, 90, { strokeColor: palette.rose, backgroundColor: palette.roseFill, strokeStyle: "dashed", fontSize: 20 }),
    ...arrow("drop in", 295, 173, 365, 350, { strokeColor: palette.blue }),
    ...arrow("export", 295, 303, 365, 378, { strokeColor: palette.green }),
    ...arrow("transcribe", 295, 433, 365, 406, { strokeColor: palette.rose }),
    ...arrow("save", 295, 563, 365, 434, { strokeColor: palette.yellow }),
    ...arrow("review", 645, 396, 715, 396, { strokeColor: palette.purple }),
    ...arrow("curate", 995, 369, 1060, 242, { strokeColor: palette.blue }),
    ...arrow("preserve", 995, 430, 1060, 566, { strokeColor: palette.green }),
  ];
  const svg = svgShell(
    "Source to command center flow",
    1360,
    780,
    `
    ${svgText("From scattered source material to command center", 320, 45, 720, { size: 32, weight: 700 })}
    ${svgText("Raw files stay preserved. Useful facts become tasks, pages, decisions, and drafts.", 280, 90, 800, { size: 18, fill: palette.muted })}
    ${svgRect("💌 Gmail\nvendor replies", 60, 125, 235, 96, { fill: palette.blueFill, stroke: palette.blue, size: 18 })}
    ${svgRect("📂 Google Drive\nfiles + sheets", 60, 255, 235, 96, { fill: palette.greenFill, stroke: palette.green, size: 18 })}
    ${svgRect("🎙️ Transcripts\nrecordings + meetings", 60, 385, 235, 96, { fill: palette.roseFill, stroke: palette.rose, size: 18 })}
    ${svgRect("📝 Local files\nnotes, PDFs, exports", 60, 515, 235, 96, { fill: palette.yellowFill, stroke: palette.yellow, size: 18 })}
    ${svgRect("📥 raw/unprocessed\nsource inbox", 365, 330, 280, 132, { fill: palette.white, stroke: palette.ink, size: 22 })}
    ${svgRect("⚙️ Agent workflows\ningest, triage, draft", 715, 330, 280, 132, { fill: palette.purpleFill, stroke: palette.purple, size: 22 })}
    ${svgRect("🗂️ Wedding wiki\ntasks, vendors, decisions", 1060, 180, 260, 124, { fill: palette.blueFill, stroke: palette.blue, size: 20 })}
    ${svgRect("🗃️ raw/processed\nreviewed archive", 1060, 510, 260, 112, { fill: palette.greenFill, stroke: palette.green, size: 20 })}
    ${svgRect("🔒 Private mode\noptional ignored files", 365, 650, 630, 90, { fill: palette.roseFill, stroke: palette.rose, dash: "9 8", size: 20 })}
    ${svgArrow("drop in", 295, 173, 365, 350, { stroke: palette.blue, marker: "blue" })}
    ${svgArrow("export", 295, 303, 365, 378, { stroke: palette.green, marker: "green" })}
    ${svgArrow("transcribe", 295, 433, 365, 406, { stroke: palette.rose, marker: "rose" })}
    ${svgArrow("save", 295, 563, 365, 434, { stroke: palette.yellow })}
    ${svgArrow("review", 645, 396, 715, 396, { stroke: palette.purple })}
    ${svgArrow("curate", 995, 369, 1060, 242, { stroke: palette.blue, marker: "blue" })}
    ${svgArrow("preserve", 995, 430, 1060, 566, { stroke: palette.green, marker: "green" })}
  `,
  );
  return { elements, svg };
}

function agentLoop() {
  seq = 0;
  const elements = [
    ...rect("💬 You ask\nwhat next?", 90, 120, 250, 100, { strokeColor: palette.blue, backgroundColor: palette.blueFill, fontSize: 21 }),
    ...rect("🔎 Agent reads\nindex + tasks + decisions", 430, 90, 300, 120, { strokeColor: palette.purple, backgroundColor: palette.purpleFill, fontSize: 20 }),
    ...rect("📥 Checks sources\nraw inbox + Gmail/Drive", 840, 90, 300, 120, { strokeColor: palette.green, backgroundColor: palette.greenFill, fontSize: 20 }),
    ...rect("📝 Updates vault\ntasks, pages, log", 840, 355, 300, 120, { strokeColor: palette.blue, backgroundColor: palette.blueFill, fontSize: 20 }),
    ...rect("✨ Returns output\nurgent list, draft, next action", 430, 385, 300, 120, { strokeColor: palette.yellow, backgroundColor: palette.yellowFill, fontSize: 20 }),
    ...rect("🛑 Approval gate\nsend, book, pay, finalize", 90, 360, 250, 120, { strokeColor: palette.rose, backgroundColor: palette.roseFill, fontSize: 19 }),
    ...arrow("ask", 340, 182, 430, 162, { strokeColor: palette.blue }),
    ...arrow("inspect", 730, 150, 840, 150, { strokeColor: palette.purple }),
    ...arrow("curate", 990, 210, 990, 355, { strokeColor: palette.green }),
    ...arrow("summarize", 840, 415, 730, 445, { strokeColor: palette.blue }),
    ...arrow("approve only", 430, 457, 340, 432, { strokeColor: palette.rose }),
    ...arrow("next loop", 215, 370, 215, 235, { strokeColor: palette.yellow }),
  ];
  const svg = svgShell(
    "Agent operating loop",
    1240,
    620,
    `
    ${svgText("Agent operating loop", 390, 45, 460, { size: 33, weight: 700 })}
    ${svgText("The agent can organize and draft. You approve sends, bookings, payments, and final decisions.", 220, 88, 800, { size: 18, fill: palette.muted })}
    ${svgRect("💬 You ask\nwhat next?", 90, 130, 250, 104, { fill: palette.blueFill, stroke: palette.blue, size: 21 })}
    ${svgRect("🔎 Agent reads\nindex + tasks + decisions", 430, 100, 300, 124, { fill: palette.purpleFill, stroke: palette.purple, size: 20 })}
    ${svgRect("📥 Checks sources\nraw inbox + Gmail/Drive", 840, 100, 300, 124, { fill: palette.greenFill, stroke: palette.green, size: 20 })}
    ${svgRect("📝 Updates vault\ntasks, pages, log", 840, 365, 300, 124, { fill: palette.blueFill, stroke: palette.blue, size: 20 })}
    ${svgRect("✨ Returns output\nurgent list, draft, next action", 430, 395, 300, 124, { fill: palette.yellowFill, stroke: palette.yellow, size: 20 })}
    ${svgRect("🛑 Approval gate\nsend, book, pay, finalize", 90, 370, 250, 124, { fill: palette.roseFill, stroke: palette.rose, size: 19 })}
    ${svgArrow("ask", 340, 182, 430, 162, { stroke: palette.blue, marker: "blue" })}
    ${svgArrow("inspect", 730, 162, 840, 162, { stroke: palette.purple })}
    ${svgArrow("curate", 990, 224, 990, 365, { stroke: palette.green, marker: "green" })}
    ${svgArrow("summarize", 840, 427, 730, 457, { stroke: palette.blue, marker: "blue" })}
    ${svgArrow("approve only", 430, 457, 340, 432, { stroke: palette.rose, marker: "rose" })}
    ${svgArrow("next loop", 215, 370, 215, 235, { stroke: palette.yellow })}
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
