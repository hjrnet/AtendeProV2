import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(
  new URL("../features/nutri-pro/components/nutri-pro-operacional-view.tsx", import.meta.url),
  "utf8"
);

const requiredContracts = [
  ["home component", "function TelaInicioNutriPro"],
  ["executive metric card", "function CardMetricaExecutivaNutri"],
  ["agenda chart panel", "function PainelAgendaSemanaNutri"],
  ["portfolio chart panel", "function PainelCarteiraNutri"],
  ["production chart panel", "function PainelProducaoNutri"],
  ["commercial pulse panel", "function PainelPulsoComercialNutri"],
  ["list state component", "function EstadoListaNutri"],
  ["metric builder", "function montarMetricasExecutivasNutri"],
  ["weekly agenda data builder", "function montarDadosAgendaSemanaNutri"],
  ["portfolio data builder", "function montarDadosCarteiraNutri"],
  ["priority action builder", "function montarAcoesExecutivasNutri"],
  ["dashboard headline", "Dashboard Nutri Pro"],
  ["command center headline", "Central de comando da"],
  ["agenda chart copy", "Ritmo da agenda nos pr\u00f3ximos 7 dias"],
  ["portfolio chart copy", "Carteira e continuidade"],
  ["production chart copy", "Produ\u00e7\u00e3o registrada"],
  ["priority actions copy", "A\u00e7\u00f5es priorit\u00e1rias"],
  ["next evolutions copy", "Pr\u00f3ximas evolu\u00e7\u00f5es"],
  ["patient portfolio copy", "Pacientes em acompanhamento"],
  ["commercial copy", "Pulso comercial"],
  ["recommended action copy", "Prioridade recomendada"],
  ["premium dashboard card shadow token", "classeCardDashboardNutriPremium"],
  ["premium metric card shadow token", "classeCardDashboardNutriDestaque"],
  ["premium interactive card lift", "hover:-translate-y-0.5"],
  ["premium dashboard shadow depth", "shadow-[0_18px_44px_rgba(15,23,42,0.12)]"],
  ["energy shortcut copy", "Calcular gasto energ\u00e9tico"],
  ["exam shortcut copy", "Solicitar exames com contexto"],
  ["meal plan shortcut copy", "Criar plano alimentar"],
  ["manager report integration", "consultarRelatorioGerencialNutriPro"],
  ["commercial integration", "consultarComercialNutriPro"],
  ["agenda integration", "listarAgendaNutriPro"]
];

for (const [name, expected] of requiredContracts) {
  assert.ok(source.includes(expected), `Missing R47 dashboard contract: ${name}`);
}

const responsiveContainers = countMatches(/<ResponsiveContainer/g);
const chartTooltips = countMatches(/<Tooltip/g);

assert.ok(responsiveContainers >= 3, `Expected at least 3 responsive chart containers, found ${responsiveContainers}`);
assert.ok(chartTooltips >= 3, `Expected at least 3 chart tooltips, found ${chartTooltips}`);
assert.ok(source.includes("<AreaChart"), "Expected AreaChart for the agenda rhythm panel");
assert.ok(source.includes("<RechartsBarChart"), "Expected BarChart for portfolio/production panels");

console.log(`R47 Nutri dashboard contract OK: ${requiredContracts.length + 4} checks passed.`);

function countMatches(pattern) {
  return source.match(pattern)?.length ?? 0;
}
