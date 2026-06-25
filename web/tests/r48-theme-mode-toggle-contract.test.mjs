import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const headerSource = await readFile(
  new URL("../features/shell/components/barra-superior-contextual.tsx", import.meta.url),
  "utf8"
);

const desktopMenuSource = await readFile(
  new URL("../features/shell/components/menu-principal.tsx", import.meta.url),
  "utf8"
);

const mobileMenuSource = await readFile(
  new URL("../features/shell/components/navegacao-mobile.tsx", import.meta.url),
  "utf8"
);

const menuToneResolverSource = await readFile(
  new URL("../features/shell/lib/resolver-tom-menu-principal.ts", import.meta.url),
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

const requiredMenuContracts = [
  ["desktop menu item marker", 'data-atp-menu-item="principal"'],
  ["desktop menu icon marker", 'data-atp-menu-icon="principal"'],
  ["desktop menu label marker", 'data-atp-menu-label="principal"'],
  ["desktop menu tone binding", "data-atp-menu-tone={tom}"],
  ["desktop tone resolver", "resolverTomMenuPrincipal(secao.id)"],
  ["mobile menu item marker", 'data-atp-menu-item="mobile"'],
  ["mobile menu icon marker", 'data-atp-menu-icon="mobile"'],
  ["mobile menu label marker", 'data-atp-menu-label="mobile"'],
  ["mobile menu tone binding", "data-atp-menu-tone={tom}"],
  ["mobile tone resolver", "resolverTomMenuPrincipal(secao.id)"]
];

for (const [name, expected] of requiredMenuContracts.slice(0, 5)) {
  assert.ok(desktopMenuSource.includes(expected), `Missing R48 premium menu desktop contract: ${name}`);
}

for (const [name, expected] of requiredMenuContracts.slice(5)) {
  assert.ok(mobileMenuSource.includes(expected), `Missing R48 premium menu mobile contract: ${name}`);
}

const requiredMenuToneContracts = [
  ["menu tone type", "export type TomMenuPrincipal"],
  ["clinical fallback", '"clinical"'],
  ["operational tone", '"operational"'],
  ["warning tone", '"warning"'],
  ["executive tone", '"executive"']
];

for (const [name, expected] of requiredMenuToneContracts) {
  assert.ok(menuToneResolverSource.includes(expected), `Missing R48 premium menu tone contract: ${name}`);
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
  ["light premium icon hover glow", "drop-shadow(0 9px 14px"],
  ["premium menu item selector", "[data-atp-menu-item]"],
  ["premium menu tone operational", '[data-atp-menu-tone="operational"]'],
  ["premium menu tone warning", '[data-atp-menu-tone="warning"]'],
  ["premium menu tone executive", '[data-atp-menu-tone="executive"]'],
  ["premium menu icon selector", "[data-atp-menu-icon]"],
  ["premium menu hover surface", "[data-atp-menu-item]::before"],
  ["premium menu hover icon lift", "[data-atp-menu-item]:hover [data-atp-menu-icon]"],
  ["premium menu hover 3d transform", "transform: translateY(-3px) translateZ(16px) scale(1.08)"],
  ["premium menu icon svg hover", "[data-atp-menu-item]:hover [data-atp-menu-icon] > svg.lucide"],
  ["premium menu dark icon", ".dark [data-atp-menu-icon]"]
];

for (const [name, expected] of requiredCssContracts) {
  assert.ok(globalsSource.includes(expected), `Missing R48 theme mode CSS contract: ${name}`);
}

console.log(`R48 theme mode toggle contract OK: ${requiredHeaderContracts.length + requiredCssContracts.length} checks passed.`);
