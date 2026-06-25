import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const headerSource = await readFile(
  new URL("../features/shell/components/barra-superior-contextual.tsx", import.meta.url),
  "utf8"
);

const globalsSource = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

const requiredHeaderContracts = [
  ["theme selector component", "function SeletorModoTemaAtendePro"],
  ["light icon import", "Sun"],
  ["dark icon import", "Moon"],
  ["light mode aria", 'aria-label="Modo claro"'],
  ["dark mode aria", 'aria-label="Modo escuro"'],
  ["pressed state", "aria-pressed"],
  ["storage key", "atendepro.ui.color-mode.v1"],
  ["dark class application", 'classList.toggle("dark"'],
  ["document data attribute", "atendeproColorMode"],
  ["local storage persistence", "window.localStorage.setItem"]
];

for (const [name, expected] of requiredHeaderContracts) {
  assert.ok(headerSource.includes(expected), `Missing R48 theme mode toggle contract: ${name}`);
}

const requiredCssContracts = [
  ["dark token block", ".dark"],
  ["dark background token", "--background: 222 38% 4%"],
  ["dark card token", "--card: 222 30% 7%"],
  ["dark foreground token", "--foreground: 180 18% 97%"],
  ["variable body background", "linear-gradient(135deg, hsl(var(--background)), hsl(var(--muted)))"],
  ["dark card surface overrides", "[class~=\"bg-white\"]"],
  ["dark semantic pale surface overrides", "[class*=\"bg-emerald-50\"]"],
  ["dark amber pale surface overrides", "[class*=\"bg-amber-50\"]"],
  ["dark surface background color", "background-color: hsl(var(--card)) !important"],
  ["dark foreground text override", "color: hsl(var(--foreground)) !important"],
  ["dark muted text override", "color: hsl(var(--muted-foreground)) !important"],
  ["dark border override", "border-color: hsl(var(--border)) !important"],
  ["dark gradient override", "--tw-gradient-from: hsl(var(--card))"],
  ["dark input override", ".dark :where(input, select, textarea)"],
  ["dark chart text override", ".recharts-cartesian-axis-tick-value"],
  ["dark chart tooltip override", ".recharts-default-tooltip"],
  ["dark premium clinical accent", "--accent-clinical"],
  ["dark premium operational accent", "--accent-operational"],
  ["dark premium warning accent", "--accent-warning"],
  ["dark premium executive accent", "--accent-executive"],
  ["dark premium icon tiles", ":has(> svg.lucide)"],
  ["dark premium icon accent variable", "--atp-icon-accent"],
  ["dark premium icon hover lift", "transform: translateY(-3px) scale(1.045)"],
  ["dark premium title shadow", "text-shadow: 0 0 28px"],
  ["dark premium icon glow", "drop-shadow(0 10px 18px"],
  ["light premium selector", "html:not(.dark)"],
  ["light premium icon accent variable", "--atp-light-icon-accent"],
  ["light premium icon hover lift", "transform: translateY(-2px) scale(1.035)"],
  ["light premium title shadow", "text-shadow: 0 1px 0 hsl(0 0% 100% / 0.78)"],
  ["light premium icon wash", "--atp-light-icon-wash"],
  ["light premium icon hover glow", "drop-shadow(0 9px 14px"]
];

for (const [name, expected] of requiredCssContracts) {
  assert.ok(globalsSource.includes(expected), `Missing R48 theme mode CSS contract: ${name}`);
}

console.log(`R48 theme mode toggle contract OK: ${requiredHeaderContracts.length + requiredCssContracts.length} checks passed.`);
