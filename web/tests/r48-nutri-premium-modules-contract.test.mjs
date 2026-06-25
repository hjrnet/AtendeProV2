import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = await readFile(
  new URL("../features/nutri-pro/components/nutri-pro-operacional-view.tsx", import.meta.url),
  "utf8"
);

const requiredContracts = [
  ["premium module header", "function CabecalhoModuloNutri"],
  ["premium header tone type", "type TomModuloNutri"],
  ["agenda premium headline", "Compromissos preparados para atender sem improviso"],
  ["agenda filtered metric", "Visão filtrada"],
  ["agenda empty state", "crie um novo retorno para manter a jornada ativa"],
  ["patients premium headline", "Carteira organizada para agir com contexto"],
  ["patients list copy", "Lista viva da carteira"],
  ["patients empty state", "Cadastre o primeiro paciente para iniciar prontuário"],
  ["patient chart header", "Prontuário nutricional"],
  ["meal plan workflow copy", "Construção, publicação e histórico do plano"],
  ["assessment workflow copy", "Medidas, gasto energético e evolução comparável"],
  ["documents workflow copy", "Documentos profissionais prontos para rastrear e entregar"],
  ["commercial premium headline", "Receita, retorno e renovação sob controle"],
  ["commercial safety copy", "Sem envio automático"],
  ["commercial editor copy", "Configuração comercial por empresa"],
  ["global empty-state copy", "Próximo passo"],
  ["global alert-state copy", "Atenção necessária"]
];

for (const [name, expected] of requiredContracts) {
  assert.ok(source.includes(expected), `Missing R48 premium module contract: ${name}`);
}

const headerUsages = countMatches(/<CabecalhoModuloNutri/g);
assert.ok(headerUsages >= 4, `Expected premium header reused in at least 4 module contexts, found ${headerUsages}`);

console.log(`R48 Nutri premium modules contract OK: ${requiredContracts.length + 1} checks passed.`);

function countMatches(pattern) {
  return source.match(pattern)?.length ?? 0;
}
