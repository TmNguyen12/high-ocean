// Generates every format from ghostty/High Ocean, so the themes never drift:
//   iterm/High Ocean.itermcolors, yaml/High Ocean.yml,
//   vscode/themes/high-ocean-color-theme.json, preview.svg
// Run: node build.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const src = readFileSync(new URL("./ghostty/High Ocean", import.meta.url), "utf8");
const t = { palette: [] };
for (const line of src.split("\n")) {
  const m = line.match(/^([a-z-]+)\s*=\s*(?:(\d+)=)?(#[0-9a-f]{6})$/i);
  if (!m) continue;
  if (m[1] === "palette") t.palette[Number(m[2])] = m[3].toLowerCase();
  else t[m[1]] = m[3].toLowerCase();
}
const p = t.palette;
const NAMES = ["black", "red", "green", "yellow", "blue", "magenta", "cyan", "white"];

// iTerm2 color preset (also the format iTerm2-Color-Schemes accepts).
const plistColor = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  return `\t<dict>
\t\t<key>Alpha Component</key>\n\t\t<real>1</real>
\t\t<key>Blue Component</key>\n\t\t<real>${b}</real>
\t\t<key>Color Space</key>\n\t\t<string>sRGB</string>
\t\t<key>Green Component</key>\n\t\t<real>${g}</real>
\t\t<key>Red Component</key>\n\t\t<real>${r}</real>
\t</dict>`;
};
const iterm = [
  ...p.map((hex, i) => [`Ansi ${i} Color`, hex]),
  ["Background Color", t.background],
  ["Bold Color", t.foreground],
  ["Cursor Color", t["cursor-color"]],
  ["Cursor Text Color", t["cursor-text"]],
  ["Foreground Color", t.foreground],
  ["Selected Text Color", t["selection-foreground"]],
  ["Selection Color", t["selection-background"]],
].sort(([a], [b]) => a.localeCompare(b));
mkdirSync(new URL("./iterm/", import.meta.url), { recursive: true });
writeFileSync(new URL("./iterm/High Ocean.itermcolors", import.meta.url), `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
${iterm.map(([k, hex]) => `\t<key>${k}</key>\n${plistColor(hex)}`).join("\n")}
</dict>
</plist>
`);

// YAML source for iTerm2-Color-Schemes (yaml/High Ocean.yml there), which Ghostty's
// built-in themes come from.
mkdirSync(new URL("./yaml/", import.meta.url), { recursive: true });
writeFileSync(new URL("./yaml/High Ocean.yml", import.meta.url), `name: "High Ocean"
author: "TmNguyen12 (https://github.com/TmNguyen12/high-ocean-theme)"
variant: "dark"

${p.slice(0, 8).map((hex, i) => `color_${String(i + 1).padStart(2, "0")}: "${hex}"`).join("\n")}

${p.slice(8).map((hex, i) => `color_${String(i + 9).padStart(2, "0")}: "${hex}"`).join("\n")}

background: "${t.background}"
foreground: "${t.foreground}"
cursor: "${t["cursor-color"]}"
cursor_text: "${t["cursor-text"]}"
selection: "${t["selection-background"]}"
selection_text: "${t["selection-foreground"]}"
`);

// VS Code. The editor uses the same colors as the terminal: sky functions, lilac keywords,
// sage strings, sand numbers, teal types, clay constants, dim comments.
const [, clay, sage, sand, sky, lilac, teal] = p;
const dim = p[8];
const night = p[0];
const deep = t.background;
const ocean = t["selection-background"];
const panel = "#1a2733";
const line = "#2a3b4a";
const terminal = Object.fromEntries(p.flatMap((hex, i) => {
  const name = NAMES[i % 8];
  const key = "terminal.ansi" + (i >= 8 ? "Bright" : "") + name[0].toUpperCase() + name.slice(1);
  return [[key, hex]];
}));
const vscode = {
  $schema: "vscode://schemas/color-theme",
  name: "High Ocean",
  type: "dark",
  semanticHighlighting: true,
  colors: {
    focusBorder: ocean,
    foreground: t.foreground,
    descriptionForeground: dim,
    errorForeground: clay,
    "selection.background": ocean,
    "widget.shadow": "#0b121880",
    "editor.background": deep,
    "editor.foreground": t.foreground,
    "editorCursor.foreground": t["cursor-color"],
    "editor.selectionBackground": ocean,
    "editor.inactiveSelectionBackground": ocean + "80",
    "editor.selectionHighlightBackground": ocean + "66",
    "editor.wordHighlightBackground": ocean + "55",
    "editor.findMatchBackground": sand + "55",
    "editor.findMatchHighlightBackground": sand + "33",
    "editor.lineHighlightBackground": "#24344399",
    "editorLineNumber.foreground": "#5d7080",
    "editorLineNumber.activeForeground": "#aab9c6",
    "editorIndentGuide.background1": line,
    "editorIndentGuide.activeBackground1": "#3d566a",
    "editorWhitespace.foreground": line,
    "editorBracketMatch.background": ocean + "66",
    "editorBracketMatch.border": ocean,
    "editorError.foreground": clay,
    "editorWarning.foreground": sand,
    "editorInfo.foreground": sky,
    "editorGutter.addedBackground": sage,
    "editorGutter.modifiedBackground": sky,
    "editorGutter.deletedBackground": clay,
    "editorWidget.background": panel,
    "editorWidget.border": line,
    "editorSuggestWidget.background": panel,
    "editorSuggestWidget.selectedBackground": ocean,
    "editorHoverWidget.background": panel,
    "editorGroupHeader.tabsBackground": panel,
    "editorGroup.border": line,
    "tab.activeBackground": deep,
    "tab.activeForeground": t.foreground,
    "tab.inactiveBackground": panel,
    "tab.inactiveForeground": dim,
    "tab.activeBorderTop": lilac,
    "tab.border": night,
    "sideBar.background": panel,
    "sideBar.foreground": "#c9d1d8",
    "sideBar.border": night,
    "sideBarSectionHeader.background": panel,
    "sideBarTitle.foreground": dim,
    "activityBar.background": night,
    "activityBar.foreground": t.foreground,
    "activityBar.inactiveForeground": "#5d7080",
    "activityBarBadge.background": lilac,
    "activityBarBadge.foreground": night,
    "titleBar.activeBackground": night,
    "titleBar.activeForeground": "#c9d1d8",
    "titleBar.inactiveBackground": night,
    "statusBar.background": night,
    "statusBar.foreground": dim,
    "statusBar.debuggingBackground": clay,
    "statusBar.debuggingForeground": night,
    "statusBarItem.remoteBackground": ocean,
    "panel.background": deep,
    "panel.border": line,
    "panelTitle.activeBorder": lilac,
    "list.activeSelectionBackground": ocean,
    "list.activeSelectionForeground": t.foreground,
    "list.inactiveSelectionBackground": "#2a3b4a",
    "list.hoverBackground": "#24344a",
    "list.highlightForeground": sky,
    "input.background": night,
    "input.border": line,
    "input.placeholderForeground": "#5d7080",
    "dropdown.background": panel,
    "button.background": ocean,
    "button.foreground": t.foreground,
    "button.hoverBackground": "#4a6378",
    "badge.background": lilac,
    "badge.foreground": night,
    "scrollbarSlider.background": "#3d566a55",
    "scrollbarSlider.hoverBackground": "#3d566a88",
    "scrollbarSlider.activeBackground": "#3d566aaa",
    "textLink.foreground": sky,
    "textLink.activeForeground": p[12],
    "gitDecoration.addedResourceForeground": sage,
    "gitDecoration.modifiedResourceForeground": sand,
    "gitDecoration.deletedResourceForeground": clay,
    "gitDecoration.untrackedResourceForeground": teal,
    "gitDecoration.ignoredResourceForeground": "#5d7080",
    "terminal.background": deep,
    "terminal.foreground": t.foreground,
    "terminalCursor.foreground": t["cursor-color"],
    "terminal.selectionBackground": ocean,
    ...terminal,
  },
  tokenColors: [
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: dim, fontStyle: "italic" } },
    { scope: ["string", "string.quoted", "string.template"], settings: { foreground: sage } },
    { scope: ["constant.character.escape", "string.regexp"], settings: { foreground: teal } },
    { scope: ["constant.numeric"], settings: { foreground: sand } },
    { scope: ["constant.language", "constant.other", "variable.other.constant"], settings: { foreground: clay } },
    { scope: ["keyword", "storage", "storage.type", "storage.modifier"], settings: { foreground: lilac } },
    { scope: ["keyword.operator", "punctuation"], settings: { foreground: "#aab9c6" } },
    { scope: ["entity.name.function", "support.function", "meta.function-call"], settings: { foreground: sky } },
    { scope: ["entity.name.type", "entity.name.class", "support.type", "support.class"], settings: { foreground: teal } },
    { scope: ["variable", "variable.other"], settings: { foreground: t.foreground } },
    { scope: ["variable.parameter"], settings: { foreground: p[11] } },
    { scope: ["variable.other.property", "support.variable.property", "meta.object-literal.key"], settings: { foreground: p[12] } },
    { scope: ["entity.name.tag"], settings: { foreground: clay } },
    { scope: ["entity.other.attribute-name"], settings: { foreground: sand } },
    { scope: ["markup.heading", "entity.name.section"], settings: { foreground: sky, fontStyle: "bold" } },
    { scope: ["markup.bold"], settings: { fontStyle: "bold" } },
    { scope: ["markup.italic"], settings: { fontStyle: "italic" } },
    { scope: ["markup.inline.raw", "markup.fenced_code"], settings: { foreground: teal } },
    { scope: ["markup.inserted"], settings: { foreground: sage } },
    { scope: ["markup.deleted"], settings: { foreground: clay } },
    { scope: ["markup.changed"], settings: { foreground: sand } },
    { scope: ["invalid"], settings: { foreground: clay, fontStyle: "underline" } },
  ],
};
mkdirSync(new URL("./vscode/themes/", import.meta.url), { recursive: true });
writeFileSync(new URL("./vscode/themes/high-ocean-color-theme.json", import.meta.url), JSON.stringify(vscode, null, 2) + "\n");

// Preview for the README: palette swatches and a code sample, nothing from a real session.
const W = 760;
const swatch = (hex, i) => {
  const x = 24 + (i % 8) * 89, y = 236 + Math.floor(i / 8) * 46;
  return `<rect x="${x}" y="${y}" width="81" height="38" rx="6" fill="${hex}"/>`;
};
const code = [
  [[dim, "// sync the tide table every hour"]],
  [[lilac, "export async function "], [sky, "syncTides"], ["#aab9c6", "("], [p[11], "station"], ["#aab9c6", ": "], [teal, "Station"], ["#aab9c6", ") {"]],
  [[t.foreground, "  "], [lilac, "const "], [t.foreground, "rows = "], [lilac, "await "], [sky, "fetchTable"], ["#aab9c6", "("], [sage, "\"high-water\""], ["#aab9c6", ", "], [sand, "24"], ["#aab9c6", ");"]],
  [[t.foreground, "  "], [lilac, "if "], ["#aab9c6", "(!rows.length) "], [lilac, "return "], [clay, "null"], ["#aab9c6", ";"]],
  [[t.foreground, "  "], [lilac, "return "], [t.foreground, "rows."], [sky, "map"], ["#aab9c6", "((r) => r."], [p[12], "height"], ["#aab9c6", ");"]],
  [["#aab9c6", "}"]],
];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const codeSvg = code.map((parts, i) =>
  `<text x="24" y="${66 + i * 24}" font-family="JetBrains Mono, SF Mono, Menlo, monospace" font-size="14" xml:space="preserve">${parts.map(([c, s]) => `<tspan fill="${c}">${esc(s)}</tspan>`).join("")}</text>`).join("\n");
writeFileSync(new URL("./preview.svg", import.meta.url), `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="340" viewBox="0 0 ${W} 340">
<rect width="${W}" height="340" rx="12" fill="${deep}"/>
<text x="24" y="34" font-family="Inter, -apple-system, sans-serif" font-size="15" font-weight="600" fill="${t.foreground}">High Ocean</text>
<rect x="132" y="22" width="${W - 156}" height="1" fill="${line}"/>
${codeSvg}
<rect x="24" y="${66 + 5 * 24 + 14}" width="${W - 48}" height="1" fill="${line}"/>
${p.map(swatch).join("\n")}
</svg>
`);
console.log("built iterm, vscode and preview from ghostty/High Ocean");
