export const camposBeautyIaCsv = [
  "procedimento_nome",
  "procedimento_categoria",
  "procedimento_duracao_minutos",
  "procedimento_preco_atual",
  "procedimento_margem_alvo_percentual",
  "produto_nome",
  "produto_unidade",
  "produto_custo_unitario",
  "produto_quantidade_atual",
  "produto_estoque_minimo",
  "produto_validade",
  "kit_consumo_produto_principal",
  "kit_descartavel_nome",
  "kit_descartavel_custo_unitario",
  "kit_descartavel_consumo",
  "kit_taxa_perda_percentual"
] as const;

export type CampoBeautyIaCsv = (typeof camposBeautyIaCsv)[number];

export type ResultadoImportacaoBeautyIaCsv = {
  campos: Partial<Record<CampoBeautyIaCsv, string>>;
  avisos: string[];
  linhasLidas: number;
};

const camposPermitidos = new Set<string>(camposBeautyIaCsv);

export const modeloBeautyIaCsv = `campo;valor
procedimento_nome;Limpeza de pele premium
procedimento_categoria;Facial
procedimento_duracao_minutos;60
procedimento_preco_atual;180
procedimento_margem_alvo_percentual;35
produto_nome;Mascara calmante
produto_unidade;UN
produto_custo_unitario;18
produto_quantidade_atual;10
produto_estoque_minimo;2
produto_validade;
kit_consumo_produto_principal;1
kit_descartavel_nome;Kit descartavel
kit_descartavel_custo_unitario;6
kit_descartavel_consumo;1
kit_taxa_perda_percentual;5
`;

export function importarBeautyIaCsv(conteudo: string): ResultadoImportacaoBeautyIaCsv {
  const linhas = conteudo
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .map((linha) => linha.trim())
    .filter(Boolean);

  if (!linhas.length) {
    return { campos: {}, avisos: ["Arquivo CSV vazio."], linhasLidas: 0 };
  }

  const delimitador = detectarDelimitadorCsv(linhas[0]);
  const registros = linhas.map((linha) => separarLinhaCsv(linha, delimitador));
  const primeiraLinha = registros[0].map(normalizarCampoCsv);

  if (primeiraLinha[0] === "campo" && primeiraLinha[1] === "valor") {
    return importarCsvCampoValor(registros.slice(1));
  }

  return importarCsvCabecalho(registros);
}

function importarCsvCampoValor(registros: string[][]): ResultadoImportacaoBeautyIaCsv {
  const campos: Partial<Record<CampoBeautyIaCsv, string>> = {};
  const avisos: string[] = [];

  registros.forEach((registro, indice) => {
    const campo = normalizarCampoCsv(registro[0] ?? "");
    const valor = (registro[1] ?? "").trim();

    if (!campo) {
      avisos.push(`Linha ${indice + 2}: campo vazio ignorado.`);
      return;
    }

    if (!camposPermitidos.has(campo)) {
      avisos.push(`Linha ${indice + 2}: campo ${campo} nao reconhecido.`);
      return;
    }

    campos[campo as CampoBeautyIaCsv] = valor;
  });

  return { campos, avisos, linhasLidas: registros.length };
}

function importarCsvCabecalho(registros: string[][]): ResultadoImportacaoBeautyIaCsv {
  const cabecalho = registros[0].map(normalizarCampoCsv);
  const valores = registros[1] ?? [];
  const campos: Partial<Record<CampoBeautyIaCsv, string>> = {};
  const avisos: string[] = [];

  if (!valores.length) {
    return { campos, avisos: ["CSV com cabecalho, mas sem linha de dados."], linhasLidas: registros.length };
  }

  cabecalho.forEach((campo, indice) => {
    if (!camposPermitidos.has(campo)) {
      avisos.push(`Coluna ${campo || indice + 1} nao reconhecida.`);
      return;
    }
    campos[campo as CampoBeautyIaCsv] = (valores[indice] ?? "").trim();
  });

  return { campos, avisos, linhasLidas: registros.length };
}

function detectarDelimitadorCsv(linha: string) {
  const pontoVirgula = (linha.match(/;/g) ?? []).length;
  const virgula = (linha.match(/,/g) ?? []).length;
  return pontoVirgula >= virgula ? ";" : ",";
}

function separarLinhaCsv(linha: string, delimitador: string) {
  const valores: string[] = [];
  let atual = "";
  let entreAspas = false;

  for (let indice = 0; indice < linha.length; indice += 1) {
    const caractere = linha[indice];
    const proximo = linha[indice + 1];

    if (caractere === '"' && proximo === '"') {
      atual += '"';
      indice += 1;
      continue;
    }

    if (caractere === '"') {
      entreAspas = !entreAspas;
      continue;
    }

    if (caractere === delimitador && !entreAspas) {
      valores.push(atual.trim());
      atual = "";
      continue;
    }

    atual += caractere;
  }

  valores.push(atual.trim());
  return valores;
}

function normalizarCampoCsv(campo: string) {
  return campo.trim().toLowerCase().replaceAll(" ", "_");
}
