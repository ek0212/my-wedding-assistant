#!/usr/bin/env python3
"""Build the README's seating and trivia workflow diagram."""

import sys
import html
import textwrap
from pathlib import Path

SKILL_SCRIPTS = Path.home() / ".agents/skills/excalidraw-system-sketch/scripts"
sys.path.insert(0, str(SKILL_SCRIPTS))

import constants as C
from scene import Scene

REPO_ROOT = Path(__file__).resolve().parents[1]
DIAGRAM_DIR = REPO_ROOT / "attachments/diagrams"
BOX_WIDTH = 580
BOX_HEIGHT = 135
LEFT_X = 105
RIGHT_X = 835
ROW_Y = (150, 360, 570, 780, 1010)
CANVAS_WIDTH = 1500
CANVAS_HEIGHT = 1410

BLUE = C.OWNER_COLORS["blue"]
GREEN = C.OWNER_COLORS["green"]
VIOLET = C.OWNER_COLORS["violet"]
ORANGE = C.OWNER_COLORS["orange"]


def add_flow(scene, prefix, x, records, colors):
    nodes = []
    for row, ((element_id, text), palette) in enumerate(
        zip(records, colors, strict=True)
    ):
        y = ROW_Y[row]
        stroke, fill = palette
        node = scene.item(
            f"{prefix}_{element_id}",
            x,
            y,
            BOX_WIDTH,
            BOX_HEIGHT,
            text,
            stroke=stroke,
            fill=fill,
        )
        nodes.append(node)
    return nodes


def connect_flow(scene, prefix, x, nodes, labels, targets=None):
    for index, (source, target, label) in enumerate(
        zip(nodes[:-1], nodes[1:], labels, strict=True)
    ):
        start = (x + BOX_WIDTH / 2, source["y"] + BOX_HEIGHT)
        end = (x + BOX_WIDTH / 2, target["y"])
        if targets and index == len(labels) - 1:
            end = targets[index]
        scene.arrow(
            f"{prefix}_step_{index + 1}",
            start,
            end,
            source=source["id"],
            target=target["id"],
            label=label,
        )


def svg_text(text, x, y, width, font_size=16, line_height=23, anchor="middle"):
    lines = []
    for paragraph in text.splitlines():
        lines.extend(textwrap.wrap(paragraph, width=max(1, int(width / (font_size * 0.56)))))
    start_y = y - (len(lines) - 1) * line_height / 2
    tspans = "".join(
        f'<tspan x="{x}" y="{start_y + index * line_height:.1f}">{html.escape(line)}</tspan>'
        for index, line in enumerate(lines)
    )
    return (
        f'<text text-anchor="{anchor}" dominant-baseline="middle" '
        f'font-family="Helvetica, Arial, sans-serif" font-size="{font_size}" '
        f'fill="#1e1e1e">{tspans}</text>'
    )


def svg_box(element_id, x, y, width, height, text, palette):
    stroke, fill = palette
    return (
        f'<g id="{element_id}"><rect x="{x}" y="{y}" width="{width}" height="{height}" '
        f'rx="14" fill="{fill}" stroke="{stroke}" stroke-width="2"/>'
        f'{svg_text(text, x + width / 2, y + height / 2, width - 48)}'
        "</g>"
    )


def svg_arrow(x1, y1, x2, y2, label):
    label_lines = textwrap.wrap(label, width=24)
    label_width = 250
    label_height = max(34, 20 * len(label_lines) + 10)
    center_x = (x1 + x2) / 2
    center_y = (y1 + y2) / 2
    label_text = svg_text(
        label,
        center_x,
        center_y,
        label_width - 20,
        font_size=15,
        line_height=19,
    )
    return (
        f'<g><path d="M {x1} {y1} L {x2} {y2}" fill="none" stroke="#51606f" '
        f'stroke-width="2" marker-end="url(#arrow)"/>'
        f'<rect x="{center_x - label_width / 2:.1f}" '
        f'y="{center_y - label_height / 2:.1f}" width="{label_width}" '
        f'height="{label_height}" rx="16" fill="#ffffff" stroke="#cfd6dd"/>'
        f'{label_text}</g>'
    )


def write_svg_preview():
    seating_text = (
        "The guest export and allergy notes stay in the local vault when private mode is on.\n"
        "They include attendance, meal choices, and table constraints.",
        "The agent matches people and households, keeps attendees, and flags missing or conflicting details.",
        "The agent shows proposed table assignments.\n"
        "The user approves them before print files are built.",
        "The agent creates and renders two PDFs.\n"
        "It checks guest counts, clipping, overlaps, and card alignment.",
        "The chart shows tables, meals, and allergy callouts.\n"
        "Each place card shows one guest's name and table.",
    )
    trivia_text = (
        "The user supplies or approves questions and answers.\n"
        "They choose the event style, palette, and photos.",
        "If the user supplies only topics, the agent drafts questions.\n"
        "The user approves them before the deck is built.",
        "The agent builds editable 16:9 slides with question and reveal pairs.\n"
        "Image slots stay replaceable.",
        "The agent returns an editable PowerPoint file.\n"
        "The text and image objects remain editable.",
        "The user uploads the file to Drive.\n"
        "In Google Slides, they save it as a native Slides copy.",
    )
    seating_palettes = (BLUE, GREEN, ORANGE, GREEN, VIOLET)
    trivia_palettes = (VIOLET, ORANGE, GREEN, BLUE, BLUE)
    labels = (
        "Guest data arrives.",
        "The agent checks.",
        "The user approves.",
        "The agent checks.",
        "Questions arrive.",
        "The user approves.",
        "Slides are built.",
        "The user imports.",
    )
    parts = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{CANVAS_WIDTH}" '
        f'height="{CANVAS_HEIGHT}" viewBox="0 0 {CANVAS_WIDTH} {CANVAS_HEIGHT}" '
        'role="img" aria-labelledby="title desc">',
        "<title id=\"title\">Seating and trivia workflows</title>",
        "<desc id=\"desc\">Guest data becomes reviewed print files, and approved trivia becomes an editable slide deck.</desc>",
        '<defs><marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">'
        '<path d="M 1 1 L 8 5 L 1 9" fill="none" stroke="#51606f" stroke-width="1.5"/>'
        "</marker></defs>",
        f'<rect width="{CANVAS_WIDTH}" height="{CANVAS_HEIGHT}" fill="#f8fafc"/>',
        '<rect x="55" y="45" width="680" height="1210" rx="22" fill="#ffffff" stroke="#1971c2" stroke-dasharray="9 8" stroke-width="2"/>',
        '<rect x="785" y="45" width="680" height="1210" rx="22" fill="#ffffff" stroke="#6741d9" stroke-dasharray="9 8" stroke-width="2"/>',
        svg_text("SEATING CHART AND PLACE CARDS", 85, 82, 620, 20, 25, "start"),
        svg_text("TRIVIA NIGHT DECK", 815, 82, 620, 20, 25, "start"),
        '<rect x="810" y="970" width="630" height="250" rx="20" fill="#f8fbff" stroke="#1971c2" stroke-dasharray="8 7" stroke-width="2"/>',
        svg_text("GOOGLE WORKSPACE", 835, 994, 580, 20, 25, "start"),
    ]

    for index, (text, palette) in enumerate(zip(seating_text, seating_palettes, strict=True)):
        parts.append(svg_box(f"seating-{index}", LEFT_X, ROW_Y[index], BOX_WIDTH, BOX_HEIGHT, text, palette))
    for index, (text, palette) in enumerate(zip(trivia_text, trivia_palettes, strict=True)):
        parts.append(svg_box(f"trivia-{index}", RIGHT_X, ROW_Y[index], BOX_WIDTH, BOX_HEIGHT, text, palette))

    for index, label in enumerate(labels[:4]):
        parts.append(
            svg_arrow(
                LEFT_X + BOX_WIDTH / 2,
                ROW_Y[index] + BOX_HEIGHT,
                LEFT_X + BOX_WIDTH / 2,
                ROW_Y[index + 1],
                label,
            )
        )
    for index, label in enumerate(labels[4:]):
        start = (RIGHT_X + BOX_WIDTH / 2, ROW_Y[index] + BOX_HEIGHT)
        end = (
            (1300, ROW_Y[index + 1])
            if index == 3
            else (RIGHT_X + BOX_WIDTH / 2, ROW_Y[index + 1])
        )
        parts.append(svg_arrow(*start, *end, label))

    parts.extend(
        [
            '<rect x="1270" y="1300" width="190" height="48" rx="8" fill="#ffffff" stroke="#868e96"/>',
            svg_text("Eve Kazarian", 1365, 1324, 170, 16, 20),
            "</svg>",
        ]
    )
    (DIAGRAM_DIR / "feature-workflows.svg").write_text("\n".join(parts), encoding="utf-8")


def build():
    scene = Scene()
    scene.zone(
        "seating_workflow",
        55,
        45,
        680,
        1210,
        "SEATING CHART AND PLACE CARDS",
        BLUE[0],
        dashed=True,
    )
    scene.zone(
        "trivia_workflow",
        785,
        45,
        680,
        1210,
        "TRIVIA NIGHT DECK",
        VIOLET[0],
        dashed=True,
    )
    scene.zone(
        "google_workspace",
        810,
        970,
        630,
        250,
        "GOOGLE WORKSPACE",
        BLUE[0],
        dashed=True,
    )

    seating_text = (
        "The guest export and allergy notes stay in the local vault when private mode is on.\n"
        "They include attendance, meal choices, and table constraints.",
        "The agent matches people and households, keeps attendees, and flags missing or conflicting details.",
        "The agent shows proposed table assignments.\n"
        "The user approves them before print files are built.",
        "The agent creates and renders two PDFs.\n"
        "It checks guest counts, clipping, overlaps, and card alignment.",
        "The chart shows tables, meals, and allergy callouts.\n"
        "Each place card shows one guest's name and table.",
    )
    trivia_text = (
        "The user supplies or approves questions and answers.\n"
        "They choose the event style, palette, and photos.",
        "If the user supplies only topics, the agent drafts questions.\n"
        "The user approves them before the deck is built.",
        "The agent builds editable 16:9 slides with question and reveal pairs.\n"
        "Image slots stay replaceable.",
        "The agent returns an editable PowerPoint file.\n"
        "The text and image objects remain editable.",
        "The user uploads the file to Drive.\n"
        "In Google Slides, they save it as a native Slides copy.",
    )

    seating = add_flow(
        scene,
        "seating",
        LEFT_X,
        (
            ("guest_inputs", seating_text[0]),
            ("reconcile", seating_text[1]),
            ("review_assignments", seating_text[2]),
            ("build_print_files", seating_text[3]),
            ("print_outputs", seating_text[4]),
        ),
        (BLUE, GREEN, ORANGE, GREEN, VIOLET),
    )
    trivia = add_flow(
        scene,
        "trivia",
        RIGHT_X,
        (
            ("content", trivia_text[0]),
            ("approve_questions", trivia_text[1]),
            ("build_deck", trivia_text[2]),
            ("editable_pptx", trivia_text[3]),
            ("google_slides", trivia_text[4]),
        ),
        (VIOLET, ORANGE, GREEN, BLUE, BLUE),
    )

    connect_flow(
        scene,
        "seating",
        LEFT_X,
        seating,
        (
            "Guest data arrives.",
            "The agent checks.",
            "The user approves.",
            "The agent checks.",
        ),
    )

    connect_flow(
        scene,
        "trivia",
        RIGHT_X,
        trivia,
        (
            "Questions arrive.",
            "The user approves.",
            "Slides are built.",
            "The user imports.",
        ),
        targets={3: (1300, trivia[4]["y"])},
    )

    watermark = scene.item(
        "watermark",
        1270,
        1300,
        190,
        48,
        "Eve Kazarian",
        stroke=C.MUTED,
        fill=C.WHITE,
    )
    watermark["strokeWidth"] = 1

    DIAGRAM_DIR.mkdir(parents=True, exist_ok=True)
    scene.save(DIAGRAM_DIR / "feature-workflows.excalidraw")
    write_svg_preview()


if __name__ == "__main__":
    build()
