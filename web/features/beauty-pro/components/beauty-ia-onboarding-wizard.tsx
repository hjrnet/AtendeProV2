"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardList,
  Download,
  FileText,
  ShieldCheck,
  PackageCheck,
  Sparkles,
  Upload,
  WandSparkles
} from "lucide-react";

import type { SimulacaoBeautyPro } from "@/features/beauty-pro/api/beauty-pro-client";
import { importarBeautyIaCsv, modeloBeautyIaCsv } from "@/features/beauty-pro/lib/beauty-ia-csv-parser";
import { cn } from "@/lib/utils";

type EtapaWizardBeautyIa = "negocio" | "procedimento" | "produto" | "kit" | "resultado";

type EtapaWizardBeautyIaConfig = {
  id: EtapaWizardBeautyIa;
  titulo: string;
  descricao: string;
  Icone: typeof Building2;
};

type FormularioProcedimentoBeautyIa = {
  nome: string;
  categoria: string;
  duracaoMinutos: string;
  precoAtual: string;
  margemAlvoPercentual: string;
};

type FormularioProdutoBeautyIa = {
  nome: string;
  unidade: string;
  custoUnitario: string;
  quantidadeAtual: string;
  estoqueMinimo: string;
  validade: string;
};

type FormularioKitBeautyIa = {
  consumoProdutoPrincipal: string;
  descartavelNome: string;
  descartavelCustoUnitario: string;
  descartavelConsumo: string;
  taxaPerdaPercentual: string;
};

type ResultadoFinanceiroBeautyIa = {
  custoRealSessao: number;
  precoAtual: number;
  precoMinimo: number;
  precoRecomendado: number;
  diferencaPreco: number;
  lucroAtual: number;
  lucroRecomendado: number;
  margemAtual: number;
  margemAlvo: number;
  ganhoPotencialMensal: number;
  status: "PREJUIZO" | "AJUSTAR" | "SAUDAVEL";
  acao: string;
  decisao: string;
};

const POLITICA_IA_R40 = "POLITICA_IA_MINIMIZACAO_R40_V1";
const PROMPT_COPILOTO_R40 = "COPILOTO_LUCRO_R40_V1";

const etapasWizardBeautyIa: EtapaWizardBeautyIaConfig[] = [
  {
    id: "negocio",
    titulo: "Negocio",
    descricao: "Contexto comercial",
    Icone: Building2
  },
  {
    id: "procedimento",
    titulo: "Procedimento",
    descricao: "Preco e duracao",
    Icone: ClipboardList
  },
  {
    id: "produto",
    titulo: "Produto/custo",
    descricao: "Custo e validade",
    Icone: PackageCheck
  },
  {
    id: "kit",
    titulo: "Kit",
    descricao: "Insumos por sessao",
    Icone: WandSparkles
  },
  {
    id: "resultado",
    titulo: "Resultado",
    descricao: "Lucro real",
    Icone: CheckCircle2
  }
];

const categoriasProcedimentoBeautyIa = ["Facial", "Corporal", "Capilar", "Cilios e sobrancelhas", "Salao", "Personalizado"];
const unidadesProdutoBeautyIa = ["UN", "ML", "G", "AMPOLA", "KIT"];

export function BeautyIaOnboardingWizard({ simulacoes }: { simulacoes: SimulacaoBeautyPro[] }) {
  const [indiceEtapaAtiva, setIndiceEtapaAtiva] = useState(0);
  const [procedimentoEditadoManualmente, setProcedimentoEditadoManualmente] = useState(false);
  const [mensagemCsv, setMensagemCsv] = useState<string | null>(null);
  const etapaAtiva = etapasWizardBeautyIa[indiceEtapaAtiva] ?? etapasWizardBeautyIa[0];
  const simulacaoBase = useMemo(() => simulacoes[0] ?? null, [simulacoes]);
  const [formularioProcedimento, setFormularioProcedimento] = useState<FormularioProcedimentoBeautyIa>(() =>
    criarFormularioProcedimentoInicial(simulacaoBase)
  );
  const [formularioProduto, setFormularioProduto] = useState<FormularioProdutoBeautyIa>(() => criarFormularioProdutoInicial(simulacaoBase));
  const [formularioKit, setFormularioKit] = useState<FormularioKitBeautyIa>(() => criarFormularioKitInicial());
  const progresso = Math.round(((indiceEtapaAtiva + 1) / etapasWizardBeautyIa.length) * 100);
  const procedimentoValido = validarFormularioProcedimentoBeautyIa(formularioProcedimento);
  const produtoValido = validarFormularioProdutoBeautyIa(formularioProduto);
  const kitValido = validarFormularioKitBeautyIa(formularioKit);

  useEffect(() => {
    if (!procedimentoEditadoManualmente && simulacaoBase) {
      setFormularioProcedimento(criarFormularioProcedimentoInicial(simulacaoBase));
    }
  }, [procedimentoEditadoManualmente, simulacaoBase]);

  function avancar() {
    if (etapaAtiva.id === "procedimento" && !procedimentoValido) {
      return;
    }
    if (etapaAtiva.id === "produto" && !produtoValido) {
      return;
    }
    if (etapaAtiva.id === "kit" && !kitValido) {
      return;
    }
    setIndiceEtapaAtiva((atual) => Math.min(atual + 1, etapasWizardBeautyIa.length - 1));
  }

  function voltar() {
    setIndiceEtapaAtiva((atual) => Math.max(atual - 1, 0));
  }

  async function importarCsv(file: File | null) {
    if (!file) {
      return;
    }

    try {
      const resultado = importarBeautyIaCsv(await file.text());
      const camposImportados = Object.keys(resultado.campos).length;

      if (!camposImportados) {
        setMensagemCsv(resultado.avisos[0] ?? "Nenhum campo reconhecido no CSV.");
        return;
      }

      setProcedimentoEditadoManualmente(true);
      setFormularioProcedimento((atual) => ({
        ...atual,
        nome: resultado.campos.procedimento_nome || atual.nome,
        categoria: resultado.campos.procedimento_categoria || atual.categoria,
        duracaoMinutos: resultado.campos.procedimento_duracao_minutos || atual.duracaoMinutos,
        precoAtual: resultado.campos.procedimento_preco_atual || atual.precoAtual,
        margemAlvoPercentual: resultado.campos.procedimento_margem_alvo_percentual || atual.margemAlvoPercentual
      }));
      setFormularioProduto((atual) => ({
        ...atual,
        nome: resultado.campos.produto_nome || atual.nome,
        unidade: resultado.campos.produto_unidade || atual.unidade,
        custoUnitario: resultado.campos.produto_custo_unitario || atual.custoUnitario,
        quantidadeAtual: resultado.campos.produto_quantidade_atual || atual.quantidadeAtual,
        estoqueMinimo: resultado.campos.produto_estoque_minimo || atual.estoqueMinimo,
        validade: resultado.campos.produto_validade || atual.validade
      }));
      setFormularioKit((atual) => ({
        ...atual,
        consumoProdutoPrincipal: resultado.campos.kit_consumo_produto_principal || atual.consumoProdutoPrincipal,
        descartavelNome: resultado.campos.kit_descartavel_nome || atual.descartavelNome,
        descartavelCustoUnitario: resultado.campos.kit_descartavel_custo_unitario || atual.descartavelCustoUnitario,
        descartavelConsumo: resultado.campos.kit_descartavel_consumo || atual.descartavelConsumo,
        taxaPerdaPercentual: resultado.campos.kit_taxa_perda_percentual || atual.taxaPerdaPercentual
      }));
      setMensagemCsv(
        resultado.avisos.length
          ? `CSV importado com ${camposImportados} campos. ${resultado.avisos[0]}`
          : `CSV importado com ${camposImportados} campos.`
      );
    } catch {
      setMensagemCsv("Nao foi possivel ler o CSV. Confira o modelo e tente novamente.");
    }
  }

  return (
    <section id="beauty-ia-wizard" className="scroll-mt-6 rounded-lg border border-rose-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 border-b border-rose-100 pb-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-rose-900">Wizard Beauty IA</p>
          <h5 className="mt-1 text-lg font-semibold text-card-foreground">Primeiro calculo util em ate 10 minutos</h5>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
            Fluxo guiado para sair de uma ideia de procedimento ate um resultado financeiro explicavel, sem exigir configuracao completa do sistema.
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-900">
          <Sparkles className="h-4 w-4" />
          Ativacao R38
        </span>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
        <nav className="grid gap-2" aria-label="Etapas do wizard Beauty IA">
          {etapasWizardBeautyIa.map((etapa, indice) => {
            const ativo = etapa.id === etapaAtiva.id;
            const concluida = indice < indiceEtapaAtiva;
            return (
              <button
                key={etapa.id}
                type="button"
                onClick={() => setIndiceEtapaAtiva(indice)}
                className={cn(
                  "grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-md border p-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  ativo
                    ? "border-rose-700 bg-rose-50 text-rose-950 shadow-sm"
                    : concluida
                      ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                      : "bg-background text-muted-foreground hover:border-rose-200 hover:bg-rose-50/60"
                )}
              >
                <span
                  className={cn(
                    "flex h-9 w-9 items-center justify-center rounded-md border bg-white",
                    ativo ? "border-rose-200 text-rose-900" : concluida ? "border-emerald-200 text-emerald-800" : "text-muted-foreground"
                  )}
                >
                  <etapa.Icone className="h-4 w-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">{etapa.titulo}</span>
                  <span className="mt-0.5 block truncate text-xs">{etapa.descricao}</span>
                </span>
              </button>
            );
          })}
        </nav>

        <div className="grid min-w-0 gap-4 rounded-lg border bg-background p-4">
          <div>
            <div className="flex items-center justify-between gap-3 text-xs font-semibold text-muted-foreground">
              <span>Progresso</span>
              <span>{progresso}%</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-white">
              <div className="h-full rounded-full bg-rose-900 transition-all" style={{ width: `${progresso}%` }} />
            </div>
          </div>

          <div className="min-w-0 rounded-lg border bg-white p-4">
            <ConteudoEtapaWizardBeautyIa
              etapa={etapaAtiva.id}
              formularioProcedimento={formularioProcedimento}
              formularioProduto={formularioProduto}
              formularioKit={formularioKit}
              mensagemCsv={mensagemCsv}
              procedimentoValido={procedimentoValido}
              produtoValido={produtoValido}
              kitValido={kitValido}
              simulacaoBase={simulacaoBase}
              onAtualizarProcedimento={(campo, valor) => {
                setProcedimentoEditadoManualmente(true);
                setFormularioProcedimento((atual) => ({ ...atual, [campo]: valor }));
              }}
              onAtualizarProduto={(campo, valor) => setFormularioProduto((atual) => ({ ...atual, [campo]: valor }))}
              onAtualizarKit={(campo, valor) => setFormularioKit((atual) => ({ ...atual, [campo]: valor }))}
              onImportarCsv={importarCsv}
            />
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={voltar}
              disabled={indiceEtapaAtiva === 0}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md border bg-white px-4 text-sm font-semibold text-card-foreground transition hover:border-rose-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar
            </button>
            <button
              type="button"
              onClick={avancar}
              disabled={
                indiceEtapaAtiva === etapasWizardBeautyIa.length - 1 ||
                (etapaAtiva.id === "procedimento" && !procedimentoValido) ||
                (etapaAtiva.id === "produto" && !produtoValido) ||
                (etapaAtiva.id === "kit" && !kitValido)
              }
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-rose-900 px-4 text-sm font-semibold text-white transition hover:bg-rose-950 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Avancar
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ConteudoEtapaWizardBeautyIa({
  etapa,
  formularioProcedimento,
  formularioProduto,
  formularioKit,
  mensagemCsv,
  procedimentoValido,
  produtoValido,
  kitValido,
  onAtualizarProcedimento,
  onAtualizarProduto,
  onAtualizarKit,
  onImportarCsv,
  simulacaoBase
}: {
  etapa: EtapaWizardBeautyIa;
  formularioProcedimento: FormularioProcedimentoBeautyIa;
  formularioProduto: FormularioProdutoBeautyIa;
  formularioKit: FormularioKitBeautyIa;
  mensagemCsv: string | null;
  procedimentoValido: boolean;
  produtoValido: boolean;
  kitValido: boolean;
  onAtualizarProcedimento: (campo: keyof FormularioProcedimentoBeautyIa, valor: string) => void;
  onAtualizarProduto: (campo: keyof FormularioProdutoBeautyIa, valor: string) => void;
  onAtualizarKit: (campo: keyof FormularioKitBeautyIa, valor: string) => void;
  onImportarCsv: (file: File | null) => Promise<void>;
  simulacaoBase: SimulacaoBeautyPro | null;
}) {
  if (etapa === "negocio") {
    return (
      <div className="grid gap-3">
        <p className="text-sm font-semibold text-card-foreground">Defina o ponto de partida comercial</p>
        <p className="text-sm leading-6 text-muted-foreground">
          A ativacao comeca escolhendo um procedimento de alta demanda e uma margem alvo simples para validar valor antes de abrir cadastros completos.
        </p>
        <div className="grid gap-2 sm:grid-cols-3">
          <ResumoWizardBeautyIa rotulo="Tempo alvo" valor="10 min" />
          <ResumoWizardBeautyIa rotulo="Foco" valor="1 procedimento" />
          <ResumoWizardBeautyIa rotulo="Saida" valor="Lucro real" />
        </div>
        <ImportacaoCsvWizardBeautyIa mensagem={mensagemCsv} onImportar={onImportarCsv} />
      </div>
    );
  }

  if (etapa === "procedimento") {
    return (
      <div className="grid gap-3">
        <p className="text-sm font-semibold text-card-foreground">Procedimento piloto</p>
        <p className="text-sm leading-6 text-muted-foreground">
          Cadastre um procedimento de alta demanda com o minimo necessario para calcular margem e recomendacao de preco nas proximas etapas.
        </p>
        <FormularioProcedimentoWizardBeautyIa
          formulario={formularioProcedimento}
          valido={procedimentoValido}
          onAtualizar={onAtualizarProcedimento}
        />
      </div>
    );
  }

  if (etapa === "produto") {
    return (
      <div className="grid gap-3">
        <p className="text-sm font-semibold text-card-foreground">Produto, custo e validade</p>
        <p className="text-sm leading-6 text-muted-foreground">
          Registre o principal produto ou descartavel usado no procedimento. O kit simplificado da proxima etapa vai reaproveitar este item como base.
        </p>
        <FormularioProdutoWizardBeautyIa formulario={formularioProduto} valido={produtoValido} onAtualizar={onAtualizarProduto} />
      </div>
    );
  }

  if (etapa === "kit") {
    return (
      <div className="grid gap-3">
        <p className="text-sm font-semibold text-card-foreground">Kit simplificado por procedimento</p>
        <p className="text-sm leading-6 text-muted-foreground">
          Vincule o produto principal ao procedimento e some um descartavel por sessao para chegar ao custo real antes da recomendacao de preco.
        </p>
        <FormularioKitWizardBeautyIa
          formulario={formularioKit}
          produto={formularioProduto}
          valido={kitValido}
          onAtualizar={onAtualizarKit}
        />
      </div>
    );
  }

  return (
    <div className="grid gap-3">
      <p className="text-sm font-semibold text-card-foreground">Resultado financeiro explicavel</p>
      <p className="text-sm leading-6 text-muted-foreground">
        A ultima etapa consolida custo real, margem, lucro, preco minimo e preco recomendado, com acao clara para relatorio.
      </p>
      <ResultadoLucroWizardBeautyIa
        procedimento={formularioProcedimento}
        produto={formularioProduto}
        kit={formularioKit}
        simulacaoBase={simulacaoBase}
      />
    </div>
  );
}

function ImportacaoCsvWizardBeautyIa({
  mensagem,
  onImportar
}: {
  mensagem: string | null;
  onImportar: (file: File | null) => Promise<void>;
}) {
  function baixarModelo() {
    const blob = new Blob([modeloBeautyIaCsv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "modelo-beauty-ia.csv";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
  }

  return (
    <div className="grid gap-3 rounded-md border bg-background p-3">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-card-foreground">Importacao CSV simples</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">Preenche procedimento, produto e kit em rascunho local.</p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <label className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md bg-rose-900 px-4 text-sm font-semibold text-white transition hover:bg-rose-950">
            <Upload className="h-4 w-4" />
            Importar CSV
            <input
              type="file"
              accept=".csv,text/csv"
              className="sr-only"
              onChange={(event) => {
                void onImportar(event.target.files?.[0] ?? null);
                event.currentTarget.value = "";
              }}
            />
          </label>
          <button
            type="button"
            onClick={baixarModelo}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md border bg-white px-4 text-sm font-semibold text-card-foreground transition hover:border-rose-200"
          >
            <Download className="h-4 w-4" />
            Modelo
          </button>
        </div>
      </div>
      {mensagem ? <p className="rounded-md border bg-white px-3 py-2 text-xs leading-5 text-muted-foreground">{mensagem}</p> : null}
    </div>
  );
}

function FormularioProcedimentoWizardBeautyIa({
  formulario,
  valido,
  onAtualizar
}: {
  formulario: FormularioProcedimentoBeautyIa;
  valido: boolean;
  onAtualizar: (campo: keyof FormularioProcedimentoBeautyIa, valor: string) => void;
}) {
  const precoAtual = numeroWizardBeautyIa(formulario.precoAtual);
  const duracaoMinutos = numeroWizardBeautyIa(formulario.duracaoMinutos);
  const margemAlvo = numeroWizardBeautyIa(formulario.margemAlvoPercentual);
  const precoPorHora = duracaoMinutos > 0 ? (precoAtual / duracaoMinutos) * 60 : 0;

  return (
    <div className="grid gap-4">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        <CampoFormularioWizardBeautyIa label="Nome" className="xl:col-span-2">
          <input
            value={formulario.nome}
            onChange={(event) => onAtualizar("nome", event.target.value)}
            className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
            placeholder="Ex.: Limpeza de pele premium"
          />
        </CampoFormularioWizardBeautyIa>

        <CampoFormularioWizardBeautyIa label="Categoria">
          <select
            value={formulario.categoria}
            onChange={(event) => onAtualizar("categoria", event.target.value)}
            className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
          >
            {categoriasProcedimentoBeautyIa.map((categoria) => (
              <option key={categoria} value={categoria}>
                {categoria}
              </option>
            ))}
          </select>
        </CampoFormularioWizardBeautyIa>

        <CampoFormularioWizardBeautyIa label="Duracao">
          <input
            type="number"
            min="1"
            step="1"
            value={formulario.duracaoMinutos}
            onChange={(event) => onAtualizar("duracaoMinutos", event.target.value)}
            className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
            placeholder="60"
          />
        </CampoFormularioWizardBeautyIa>

        <CampoFormularioWizardBeautyIa label="Preco atual">
          <input
            type="number"
            min="0"
            step="0.01"
            value={formulario.precoAtual}
            onChange={(event) => onAtualizar("precoAtual", event.target.value)}
            className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
            placeholder="180"
          />
        </CampoFormularioWizardBeautyIa>

        <CampoFormularioWizardBeautyIa label="Margem alvo">
          <input
            type="number"
            min="1"
            max="95"
            step="1"
            value={formulario.margemAlvoPercentual}
            onChange={(event) => onAtualizar("margemAlvoPercentual", event.target.value)}
            className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
            placeholder="35"
          />
        </CampoFormularioWizardBeautyIa>
      </div>

      {!valido ? (
        <div className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm leading-6 text-amber-900">
          Informe nome, duracao maior que zero, preco atual e margem alvo entre 1% e 95% para avancar.
        </div>
      ) : null}

      <div className="grid gap-2 sm:grid-cols-3">
        <ResumoWizardBeautyIa rotulo="Preco por hora" valor={formatarMoedaWizardBeautyIa(precoPorHora)} />
        <ResumoWizardBeautyIa rotulo="Margem alvo" valor={`${formatarNumeroWizardBeautyIa(margemAlvo)}%`} />
        <ResumoWizardBeautyIa rotulo="Base do calculo" valor={formulario.categoria} texto />
      </div>
    </div>
  );
}

function FormularioProdutoWizardBeautyIa({
  formulario,
  valido,
  onAtualizar
}: {
  formulario: FormularioProdutoBeautyIa;
  valido: boolean;
  onAtualizar: (campo: keyof FormularioProdutoBeautyIa, valor: string) => void;
}) {
  const custoUnitario = numeroWizardBeautyIa(formulario.custoUnitario);
  const quantidadeAtual = numeroWizardBeautyIa(formulario.quantidadeAtual);
  const estoqueMinimo = numeroWizardBeautyIa(formulario.estoqueMinimo);
  const custoParado = custoUnitario * quantidadeAtual;
  const estoqueEmAlerta = quantidadeAtual <= estoqueMinimo;
  const diasValidade = diasAteValidadeWizardBeautyIa(formulario.validade);
  const validadeEmAlerta = diasValidade !== null && diasValidade <= 30;

  return (
    <div className="grid gap-4">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-6">
        <CampoFormularioWizardBeautyIa label="Produto ou descartavel" className="xl:col-span-2">
          <input
            value={formulario.nome}
            onChange={(event) => onAtualizar("nome", event.target.value)}
            className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
            placeholder="Ex.: Mascara calmante"
          />
        </CampoFormularioWizardBeautyIa>

        <CampoFormularioWizardBeautyIa label="Unidade">
          <select
            value={formulario.unidade}
            onChange={(event) => onAtualizar("unidade", event.target.value)}
            className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
          >
            {unidadesProdutoBeautyIa.map((unidade) => (
              <option key={unidade} value={unidade}>
                {unidade}
              </option>
            ))}
          </select>
        </CampoFormularioWizardBeautyIa>

        <CampoFormularioWizardBeautyIa label="Custo unitario">
          <input
            type="number"
            min="0"
            step="0.01"
            value={formulario.custoUnitario}
            onChange={(event) => onAtualizar("custoUnitario", event.target.value)}
            className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
            placeholder="18"
          />
        </CampoFormularioWizardBeautyIa>

        <CampoFormularioWizardBeautyIa label="Quantidade">
          <input
            type="number"
            min="0"
            step="0.001"
            value={formulario.quantidadeAtual}
            onChange={(event) => onAtualizar("quantidadeAtual", event.target.value)}
            className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
            placeholder="10"
          />
        </CampoFormularioWizardBeautyIa>

        <CampoFormularioWizardBeautyIa label="Estoque minimo">
          <input
            type="number"
            min="0"
            step="0.001"
            value={formulario.estoqueMinimo}
            onChange={(event) => onAtualizar("estoqueMinimo", event.target.value)}
            className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
            placeholder="2"
          />
        </CampoFormularioWizardBeautyIa>

        <CampoFormularioWizardBeautyIa label="Validade">
          <input
            type="date"
            value={formulario.validade}
            onChange={(event) => onAtualizar("validade", event.target.value)}
            className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
          />
        </CampoFormularioWizardBeautyIa>
      </div>

      {!valido ? (
        <div className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm leading-6 text-amber-900">
          Informe produto, unidade, custo unitario, quantidade e estoque minimo validos para avancar.
        </div>
      ) : null}

      <div className="grid gap-2 sm:grid-cols-3">
        <ResumoWizardBeautyIa rotulo="Custo parado" valor={formatarMoedaWizardBeautyIa(custoParado)} destaque={custoParado > 500} />
        <ResumoWizardBeautyIa rotulo="Estoque" valor={estoqueEmAlerta ? "Abaixo do minimo" : "Operacional"} texto destaque={estoqueEmAlerta} />
        <ResumoWizardBeautyIa
          rotulo="Validade"
          valor={diasValidade === null ? "Nao informada" : diasValidade < 0 ? "Vencido" : `${diasValidade} dias`}
          texto
          destaque={validadeEmAlerta}
        />
      </div>
    </div>
  );
}

function FormularioKitWizardBeautyIa({
  formulario,
  produto,
  valido,
  onAtualizar
}: {
  formulario: FormularioKitBeautyIa;
  produto: FormularioProdutoBeautyIa;
  valido: boolean;
  onAtualizar: (campo: keyof FormularioKitBeautyIa, valor: string) => void;
}) {
  const custoKit = calcularCustoKitBeautyIa(produto, formulario);

  return (
    <div className="grid gap-4">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        <CampoFormularioWizardBeautyIa label={`Consumo de ${produto.nome || "produto"}`}>
          <input
            type="number"
            min="0"
            step="0.001"
            value={formulario.consumoProdutoPrincipal}
            onChange={(event) => onAtualizar("consumoProdutoPrincipal", event.target.value)}
            className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
            placeholder="1"
          />
        </CampoFormularioWizardBeautyIa>

        <CampoFormularioWizardBeautyIa label="Descartavel" className="xl:col-span-2">
          <input
            value={formulario.descartavelNome}
            onChange={(event) => onAtualizar("descartavelNome", event.target.value)}
            className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
            placeholder="Ex.: luva, algodao, espatula"
          />
        </CampoFormularioWizardBeautyIa>

        <CampoFormularioWizardBeautyIa label="Custo descartavel">
          <input
            type="number"
            min="0"
            step="0.01"
            value={formulario.descartavelCustoUnitario}
            onChange={(event) => onAtualizar("descartavelCustoUnitario", event.target.value)}
            className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
            placeholder="6"
          />
        </CampoFormularioWizardBeautyIa>

        <CampoFormularioWizardBeautyIa label="Consumo descartavel">
          <input
            type="number"
            min="0"
            step="0.001"
            value={formulario.descartavelConsumo}
            onChange={(event) => onAtualizar("descartavelConsumo", event.target.value)}
            className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
            placeholder="1"
          />
        </CampoFormularioWizardBeautyIa>

        <CampoFormularioWizardBeautyIa label="Perda operacional">
          <input
            type="number"
            min="0"
            max="50"
            step="1"
            value={formulario.taxaPerdaPercentual}
            onChange={(event) => onAtualizar("taxaPerdaPercentual", event.target.value)}
            className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
            placeholder="5"
          />
        </CampoFormularioWizardBeautyIa>
      </div>

      {!valido ? (
        <div className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm leading-6 text-amber-900">
          Informe consumo do produto, descartavel, custo, consumo e perda operacional entre 0% e 50%.
        </div>
      ) : null}

      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
        <ResumoWizardBeautyIa rotulo="Produto por sessao" valor={formatarMoedaWizardBeautyIa(custoKit.custoProdutoPrincipal)} />
        <ResumoWizardBeautyIa rotulo="Descartavel" valor={formatarMoedaWizardBeautyIa(custoKit.custoDescartavel)} />
        <ResumoWizardBeautyIa rotulo="Perda" valor={formatarMoedaWizardBeautyIa(custoKit.custoPerda)} />
        <ResumoWizardBeautyIa rotulo="Custo real sessao" valor={formatarMoedaWizardBeautyIa(custoKit.custoRealSessao)} destaque={custoKit.custoRealSessao <= 0} />
      </div>
    </div>
  );
}

function ResultadoLucroWizardBeautyIa({
  procedimento,
  produto,
  kit,
  simulacaoBase
}: {
  procedimento: FormularioProcedimentoBeautyIa;
  produto: FormularioProdutoBeautyIa;
  kit: FormularioKitBeautyIa;
  simulacaoBase: SimulacaoBeautyPro | null;
}) {
  const [relatorioVisivel, setRelatorioVisivel] = useState(false);
  const resultado = calcularResultadoFinanceiroBeautyIa(procedimento, produto, kit);
  const planoAcao = criarPlanoAcaoResultadoBeautyIa(resultado, produto);

  return (
    <div className="grid gap-4">
      <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
        <ResumoWizardBeautyIa rotulo="Custo real" valor={formatarMoedaWizardBeautyIa(resultado.custoRealSessao)} />
        <ResumoWizardBeautyIa rotulo="Preco minimo" valor={formatarMoedaWizardBeautyIa(resultado.precoMinimo)} />
        <ResumoWizardBeautyIa rotulo="Preco recomendado" valor={formatarMoedaWizardBeautyIa(resultado.precoRecomendado)} destaque={resultado.diferencaPreco > 0} />
        <ResumoWizardBeautyIa rotulo="Lucro recomendado" valor={formatarMoedaWizardBeautyIa(resultado.lucroRecomendado)} />
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_260px]">
        <div className={cn("rounded-md border p-3", classeResultadoBeautyIa(resultado.status))}>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-card-foreground">{procedimento.nome}</p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">{resultado.decisao}</p>
            </div>
            <span className="w-fit rounded-md border bg-white px-2 py-1 text-xs font-semibold text-muted-foreground">
              {rotuloStatusResultadoBeautyIa(resultado.status)}
            </span>
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            <ResumoWizardBeautyIa rotulo="Preco atual" valor={formatarMoedaWizardBeautyIa(resultado.precoAtual)} />
            <ResumoWizardBeautyIa rotulo="Lucro atual" valor={formatarMoedaWizardBeautyIa(resultado.lucroAtual)} destaque={resultado.lucroAtual < 0} />
            <ResumoWizardBeautyIa rotulo="Margem atual/alvo" valor={`${formatarNumeroWizardBeautyIa(resultado.margemAtual)}% / ${formatarNumeroWizardBeautyIa(resultado.margemAlvo)}%`} texto />
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <ResumoWizardBeautyIa
              rotulo="Diferenca de preco"
              valor={resultado.diferencaPreco > 0 ? `+ ${formatarMoedaWizardBeautyIa(resultado.diferencaPreco)}` : "Sem reajuste"}
              texto
              destaque={resultado.diferencaPreco > 0}
            />
            <ResumoWizardBeautyIa
              rotulo="Ganho em 20 sessoes"
              valor={formatarMoedaWizardBeautyIa(resultado.ganhoPotencialMensal)}
              texto
              destaque={resultado.ganhoPotencialMensal > 0}
            />
          </div>
        </div>

        <div className="grid gap-2 rounded-md border bg-background p-3">
          <button
            type="button"
            onClick={() => setRelatorioVisivel((atual) => !atual)}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-rose-900 px-4 text-sm font-semibold text-white transition hover:bg-rose-950"
          >
            <FileText className="h-4 w-4" />
            Relatorio/PDF
          </button>
          <div className="rounded-md border bg-white px-3 py-2 text-xs leading-5 text-muted-foreground">
            <span className="font-semibold text-card-foreground">Proxima acao:</span> {resultado.acao}
          </div>
          {simulacaoBase ? (
            <p className="text-xs leading-5 text-muted-foreground">
              Base atual: {formatarMoedaWizardBeautyIa(simulacaoBase.precoVenda)} com margem de {formatarNumeroWizardBeautyIa(simulacaoBase.margemRealPercentual)}%.
            </p>
          ) : (
            <p className="text-xs leading-5 text-muted-foreground">Rascunho pronto para validar com a cliente antes de cadastrar o catalogo completo.</p>
          )}
        </div>
      </div>

      <div className="grid gap-2 rounded-md border border-rose-100 bg-rose-50/40 p-3">
        <div className="flex items-start gap-2">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-rose-900" />
          <div>
            <p className="text-sm font-semibold text-card-foreground">Copiloto seguro para decisao financeira</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              A recomendacao usa apenas custo, preco, kit e margem. Ela nao faz diagnostico, prescricao ou decisao clinica automatica.
            </p>
            <p className="mt-2 text-[11px] font-semibold uppercase tracking-normal text-rose-900">
              {POLITICA_IA_R40} · {PROMPT_COPILOTO_R40} · aprovacao humana obrigatoria
            </p>
          </div>
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          {planoAcao.map((item) => (
            <div key={item} className="rounded-md border bg-white px-3 py-2 text-xs font-medium leading-5 text-muted-foreground">
              {item}
            </div>
          ))}
        </div>
      </div>

      {relatorioVisivel ? (
        <RelatorioPreviewBeautyIa procedimento={procedimento} produto={produto} kit={kit} resultado={resultado} />
      ) : null}
    </div>
  );
}

function RelatorioPreviewBeautyIa({
  procedimento,
  produto,
  kit,
  resultado
}: {
  procedimento: FormularioProcedimentoBeautyIa;
  produto: FormularioProdutoBeautyIa;
  kit: FormularioKitBeautyIa;
  resultado: ResultadoFinanceiroBeautyIa;
}) {
  const custoKit = calcularCustoKitBeautyIa(produto, kit);
  const planoAcao = criarPlanoAcaoResultadoBeautyIa(resultado, produto);

  return (
    <article className="rounded-md border bg-white p-4">
      <div className="flex flex-col gap-3 border-b pb-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-card-foreground">Relatorio executivo Beauty IA</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            {procedimento.nome} - {rotuloStatusResultadoBeautyIa(resultado.status)}
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-9 items-center justify-center gap-2 rounded-md border bg-background px-3 text-xs font-semibold text-card-foreground transition hover:border-rose-200"
          >
            <FileText className="h-4 w-4" />
            Imprimir/PDF
          </button>
          <button
            type="button"
            onClick={() => baixarRelatorioHtmlBeautyIa(criarHtmlRelatorioBeautyIa(procedimento, produto, kit, resultado))}
            className="inline-flex h-9 items-center justify-center gap-2 rounded-md border bg-background px-3 text-xs font-semibold text-card-foreground transition hover:border-rose-200"
          >
            <Download className="h-4 w-4" />
            Baixar HTML
          </button>
        </div>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
        <ResumoWizardBeautyIa rotulo="Custo real" valor={formatarMoedaWizardBeautyIa(resultado.custoRealSessao)} />
        <ResumoWizardBeautyIa rotulo="Preco minimo" valor={formatarMoedaWizardBeautyIa(resultado.precoMinimo)} />
        <ResumoWizardBeautyIa rotulo="Preco recomendado" valor={formatarMoedaWizardBeautyIa(resultado.precoRecomendado)} />
        <ResumoWizardBeautyIa rotulo="Lucro recomendado" valor={formatarMoedaWizardBeautyIa(resultado.lucroRecomendado)} />
      </div>

      <div className="mt-3 rounded-md border border-rose-100 bg-rose-50 px-3 py-2">
        <p className="text-sm font-semibold text-rose-950">Resumo executivo</p>
        <p className="mt-1 text-sm leading-6 text-rose-950">{resultado.decisao}</p>
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <div className="rounded-md border bg-background p-3 text-sm">
          <p className="font-semibold text-card-foreground">Procedimento</p>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            {procedimento.categoria} - {procedimento.duracaoMinutos} min - preco atual {formatarMoedaWizardBeautyIa(resultado.precoAtual)}
          </p>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            Margem atual {formatarNumeroWizardBeautyIa(resultado.margemAtual)}% e alvo {formatarNumeroWizardBeautyIa(resultado.margemAlvo)}%.
          </p>
        </div>

        <div className="rounded-md border bg-background p-3 text-sm">
          <p className="font-semibold text-card-foreground">Kit por sessao</p>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            {produto.nome}: {kit.consumoProdutoPrincipal} {produto.unidade} ({formatarMoedaWizardBeautyIa(custoKit.custoProdutoPrincipal)}).
          </p>
          <p className="mt-2 text-xs leading-5 text-muted-foreground">
            {kit.descartavelNome}: {formatarMoedaWizardBeautyIa(custoKit.custoDescartavel)} + perda {formatarMoedaWizardBeautyIa(custoKit.custoPerda)}.
          </p>
        </div>
      </div>

      <div className="mt-3 grid gap-2 rounded-md border bg-background p-3">
        <p className="text-sm font-semibold text-card-foreground">Plano de acao</p>
        <div className="grid gap-2 sm:grid-cols-3">
          {planoAcao.map((item) => (
            <p key={item} className="rounded-md border bg-white px-3 py-2 text-xs leading-5 text-muted-foreground">
              {item}
            </p>
          ))}
        </div>
      </div>

      <p className="mt-3 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs leading-5 text-muted-foreground">
        Limite de uso: este relatorio e financeiro/operacional. Ele nao substitui avaliacao profissional, nao sugere conduta clinica e exige aprovacao humana antes de qualquer alteracao comercial.
      </p>
    </article>
  );
}

function CampoFormularioWizardBeautyIa({
  label,
  className,
  children
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={cn("grid gap-1 text-sm font-medium text-card-foreground", className)}>
      {label}
      {children}
    </label>
  );
}

function ResumoWizardBeautyIa({
  rotulo,
  valor,
  texto = false,
  destaque = false
}: {
  rotulo: string;
  valor: string;
  texto?: boolean;
  destaque?: boolean;
}) {
  return (
    <div className={cn("min-w-0 rounded-md border bg-background px-3 py-2", destaque ? "border-amber-300 bg-amber-50 text-amber-900" : "")}>
      <p className="text-[11px] font-semibold uppercase text-muted-foreground">{rotulo}</p>
      <p className={cn("mt-1 truncate font-semibold text-card-foreground", texto ? "text-sm" : "text-lg")}>{valor}</p>
    </div>
  );
}

function criarFormularioProcedimentoInicial(simulacaoBase: SimulacaoBeautyPro | null): FormularioProcedimentoBeautyIa {
  return {
    nome: simulacaoBase?.nomeProcedimento ?? "Limpeza de pele premium",
    categoria: "Facial",
    duracaoMinutos: String(simulacaoBase?.duracaoMinutos ?? 60),
    precoAtual: String(simulacaoBase?.precoVenda ?? 180),
    margemAlvoPercentual: String(
      simulacaoBase?.margemRealPercentual && simulacaoBase.margemRealPercentual > 0
        ? Math.min(Math.max(Math.round(simulacaoBase.margemRealPercentual), 1), 95)
        : 35
    )
  };
}

function criarFormularioProdutoInicial(simulacaoBase: SimulacaoBeautyPro | null): FormularioProdutoBeautyIa {
  return {
    nome: "Mascara calmante",
    unidade: "UN",
    custoUnitario: String(simulacaoBase?.custoTotal ? Math.max(Math.round(simulacaoBase.custoTotal / 3), 1) : 18),
    quantidadeAtual: "10",
    estoqueMinimo: "2",
    validade: ""
  };
}

function criarFormularioKitInicial(): FormularioKitBeautyIa {
  return {
    consumoProdutoPrincipal: "1",
    descartavelNome: "Kit descartavel",
    descartavelCustoUnitario: "6",
    descartavelConsumo: "1",
    taxaPerdaPercentual: "5"
  };
}

function validarFormularioProcedimentoBeautyIa(formulario: FormularioProcedimentoBeautyIa) {
  const margem = numeroWizardBeautyIa(formulario.margemAlvoPercentual);
  return (
    formulario.nome.trim().length >= 3 &&
    numeroWizardBeautyIa(formulario.duracaoMinutos) > 0 &&
    numeroWizardBeautyIa(formulario.precoAtual) > 0 &&
    margem >= 1 &&
    margem <= 95
  );
}

function validarFormularioProdutoBeautyIa(formulario: FormularioProdutoBeautyIa) {
  return (
    formulario.nome.trim().length >= 2 &&
    formulario.unidade.trim().length > 0 &&
    numeroWizardBeautyIa(formulario.custoUnitario) > 0 &&
    numeroWizardBeautyIa(formulario.quantidadeAtual) >= 0 &&
    numeroWizardBeautyIa(formulario.estoqueMinimo) >= 0
  );
}

function validarFormularioKitBeautyIa(formulario: FormularioKitBeautyIa) {
  const taxaPerda = numeroWizardBeautyIa(formulario.taxaPerdaPercentual);
  return (
    numeroWizardBeautyIa(formulario.consumoProdutoPrincipal) > 0 &&
    formulario.descartavelNome.trim().length >= 2 &&
    numeroWizardBeautyIa(formulario.descartavelCustoUnitario) >= 0 &&
    numeroWizardBeautyIa(formulario.descartavelConsumo) >= 0 &&
    taxaPerda >= 0 &&
    taxaPerda <= 50
  );
}

function calcularCustoKitBeautyIa(produto: FormularioProdutoBeautyIa, kit: FormularioKitBeautyIa) {
  const custoProdutoPrincipal = numeroWizardBeautyIa(produto.custoUnitario) * numeroWizardBeautyIa(kit.consumoProdutoPrincipal);
  const custoDescartavel = numeroWizardBeautyIa(kit.descartavelCustoUnitario) * numeroWizardBeautyIa(kit.descartavelConsumo);
  const subtotal = custoProdutoPrincipal + custoDescartavel;
  const custoPerda = subtotal * (numeroWizardBeautyIa(kit.taxaPerdaPercentual) / 100);
  return {
    custoProdutoPrincipal,
    custoDescartavel,
    custoPerda,
    custoRealSessao: subtotal + custoPerda
  };
}

function calcularResultadoFinanceiroBeautyIa(
  procedimento: FormularioProcedimentoBeautyIa,
  produto: FormularioProdutoBeautyIa,
  kit: FormularioKitBeautyIa
): ResultadoFinanceiroBeautyIa {
  const custoKit = calcularCustoKitBeautyIa(produto, kit);
  const custoRealSessao = custoKit.custoRealSessao;
  const precoAtual = numeroWizardBeautyIa(procedimento.precoAtual);
  const margemAlvo = Math.min(Math.max(numeroWizardBeautyIa(procedimento.margemAlvoPercentual), 1), 95);
  const precoMinimo = custoRealSessao / (1 - margemAlvo / 100);
  const precoRecomendado = arredondarPrecoBeautyIa(Math.max(precoAtual, precoMinimo));
  const diferencaPreco = Math.max(precoRecomendado - precoAtual, 0);
  const lucroAtual = precoAtual - custoRealSessao;
  const lucroRecomendado = precoRecomendado - custoRealSessao;
  const margemAtual = precoAtual > 0 ? (lucroAtual / precoAtual) * 100 : 0;
  const ganhoPotencialMensal = diferencaPreco * 20;
  const status: ResultadoFinanceiroBeautyIa["status"] = lucroAtual < 0 ? "PREJUIZO" : margemAtual < margemAlvo ? "AJUSTAR" : "SAUDAVEL";
  const acao =
    status === "PREJUIZO"
      ? `Preco atual gera prejuizo. Recomende no minimo ${formatarMoedaWizardBeautyIa(precoRecomendado)} antes de vender.`
      : status === "AJUSTAR"
        ? `Margem abaixo do alvo. Ajuste preco para ${formatarMoedaWizardBeautyIa(precoRecomendado)} ou revise o kit.`
        : "Procedimento saudavel para vender, acompanhar custo de insumos e revisar mensalmente.";
  const decisao =
    status === "PREJUIZO"
      ? `O preco atual nao cobre o custo real do procedimento. O preco recomendado protege a margem alvo e evita repetir vendas com prejuizo.`
      : status === "AJUSTAR"
        ? `O procedimento vende acima do custo, mas ainda abaixo da margem alvo. O reajuste sugerido melhora lucro sem alterar a logica do kit.`
        : "O procedimento esta saudavel para venda. A recomendacao principal e manter preco, monitorar insumos e transformar recorrencia em pacote.";

  return {
    custoRealSessao,
    precoAtual,
    precoMinimo,
    precoRecomendado,
    diferencaPreco,
    lucroAtual,
    lucroRecomendado,
    margemAtual,
    margemAlvo,
    ganhoPotencialMensal,
    status,
    acao,
    decisao
  };
}

function rotuloStatusResultadoBeautyIa(status: ResultadoFinanceiroBeautyIa["status"]) {
  if (status === "PREJUIZO") {
    return "Prejuizo";
  }
  if (status === "AJUSTAR") {
    return "Reajuste recomendado";
  }
  return "Saudavel";
}

function criarPlanoAcaoResultadoBeautyIa(resultado: ResultadoFinanceiroBeautyIa, produto: FormularioProdutoBeautyIa) {
  if (resultado.status === "PREJUIZO") {
    return [
      "Pausar campanha ate revisar preco e kit.",
      `Usar preco minimo de ${formatarMoedaWizardBeautyIa(resultado.precoMinimo)} como piso comercial.`,
      `Revisar consumo de ${produto.nome} e perdas antes de ofertar pacote.`
    ];
  }

  if (resultado.status === "AJUSTAR") {
    return [
      `Testar preco recomendado de ${formatarMoedaWizardBeautyIa(resultado.precoRecomendado)} em novas vendas.`,
      "Comparar aceite do cliente com margem alvo por 20 sessoes.",
      "Revisar compra, validade e descartaveis se o reajuste nao for viavel."
    ];
  }

  return [
    "Manter preco atual e revisar mensalmente.",
    "Transformar em pacote, combo ou campanha de recorrencia.",
    `Monitorar custo de ${produto.nome} para nao perder margem.`
  ];
}

function classeResultadoBeautyIa(status: ResultadoFinanceiroBeautyIa["status"]) {
  if (status === "PREJUIZO") {
    return "border-red-200 bg-red-50";
  }
  if (status === "AJUSTAR") {
    return "border-amber-200 bg-amber-50";
  }
  return "border-emerald-200 bg-emerald-50";
}

function criarHtmlRelatorioBeautyIa(
  procedimento: FormularioProcedimentoBeautyIa,
  produto: FormularioProdutoBeautyIa,
  kit: FormularioKitBeautyIa,
  resultado: ResultadoFinanceiroBeautyIa
) {
  const custoKit = calcularCustoKitBeautyIa(produto, kit);
  const geradoEm = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short"
  }).format(new Date());

  return `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <title>Relatorio Beauty IA - ${escaparHtmlBeautyIa(procedimento.nome)}</title>
  <style>
    body { font-family: Arial, sans-serif; color: #111827; margin: 32px; }
    h1 { color: #881337; font-size: 24px; margin-bottom: 4px; }
    h2 { font-size: 16px; margin-top: 24px; }
    p { line-height: 1.5; }
    table { border-collapse: collapse; width: 100%; margin-top: 12px; }
    th, td { border: 1px solid #e5e7eb; padding: 10px; text-align: left; font-size: 13px; }
    th { background: #fff1f2; color: #881337; }
    .badge { display: inline-block; border: 1px solid #fecdd3; background: #fff1f2; color: #881337; padding: 6px 8px; border-radius: 6px; font-size: 12px; font-weight: 700; }
    .grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 10px; margin-top: 16px; }
    .metric { border: 1px solid #e5e7eb; border-radius: 8px; padding: 12px; }
    .metric span { color: #6b7280; display: block; font-size: 11px; font-weight: 700; text-transform: uppercase; }
    .metric strong { display: block; font-size: 18px; margin-top: 4px; }
    .callout { border: 1px solid #fecdd3; background: #fff1f2; border-radius: 8px; padding: 12px; margin-top: 16px; }
    .muted { color: #6b7280; font-size: 12px; }
    @media print { body { margin: 18mm; } button { display: none; } }
  </style>
</head>
<body>
  <h1>Relatorio executivo Beauty IA</h1>
  <span class="badge">${escaparHtmlBeautyIa(rotuloStatusResultadoBeautyIa(resultado.status))}</span>
  <p>Gerado em ${escaparHtmlBeautyIa(geradoEm)} para o procedimento ${escaparHtmlBeautyIa(procedimento.nome)}.</p>
  <div class="grid">
    <div class="metric"><span>Custo real</span><strong>${formatarMoedaWizardBeautyIa(resultado.custoRealSessao)}</strong></div>
    <div class="metric"><span>Preco minimo</span><strong>${formatarMoedaWizardBeautyIa(resultado.precoMinimo)}</strong></div>
    <div class="metric"><span>Preco recomendado</span><strong>${formatarMoedaWizardBeautyIa(resultado.precoRecomendado)}</strong></div>
    <div class="metric"><span>Lucro recomendado</span><strong>${formatarMoedaWizardBeautyIa(resultado.lucroRecomendado)}</strong></div>
  </div>
  <div class="callout">
    <strong>Resumo executivo</strong>
    <p>${escaparHtmlBeautyIa(resultado.decisao)}</p>
    <p>Diferenca sugerida: ${resultado.diferencaPreco > 0 ? `+ ${formatarMoedaWizardBeautyIa(resultado.diferencaPreco)}` : "sem reajuste"} | Ganho potencial em 20 sessoes: ${formatarMoedaWizardBeautyIa(resultado.ganhoPotencialMensal)}</p>
  </div>
  <h2>Procedimento</h2>
  <table>
    <tr><th>Campo</th><th>Valor</th></tr>
    <tr><td>Categoria</td><td>${escaparHtmlBeautyIa(procedimento.categoria)}</td></tr>
    <tr><td>Duracao</td><td>${escaparHtmlBeautyIa(procedimento.duracaoMinutos)} minutos</td></tr>
    <tr><td>Preco atual</td><td>${formatarMoedaWizardBeautyIa(resultado.precoAtual)}</td></tr>
    <tr><td>Margem atual</td><td>${formatarNumeroWizardBeautyIa(resultado.margemAtual)}%</td></tr>
    <tr><td>Margem alvo</td><td>${formatarNumeroWizardBeautyIa(resultado.margemAlvo)}%</td></tr>
  </table>
  <h2>Kit por sessao</h2>
  <table>
    <tr><th>Item</th><th>Consumo</th><th>Custo</th></tr>
    <tr><td>${escaparHtmlBeautyIa(produto.nome)}</td><td>${escaparHtmlBeautyIa(kit.consumoProdutoPrincipal)} ${escaparHtmlBeautyIa(produto.unidade)}</td><td>${formatarMoedaWizardBeautyIa(custoKit.custoProdutoPrincipal)}</td></tr>
    <tr><td>${escaparHtmlBeautyIa(kit.descartavelNome)}</td><td>${escaparHtmlBeautyIa(kit.descartavelConsumo)} un</td><td>${formatarMoedaWizardBeautyIa(custoKit.custoDescartavel)}</td></tr>
    <tr><td>Perda operacional</td><td>${escaparHtmlBeautyIa(kit.taxaPerdaPercentual)}%</td><td>${formatarMoedaWizardBeautyIa(custoKit.custoPerda)}</td></tr>
  </table>
  <h2>Acao recomendada</h2>
  <p>${escaparHtmlBeautyIa(resultado.acao)}</p>
  <h2>Plano de acao</h2>
  <table>
    <tr><th>Passo</th><th>Orientacao</th></tr>
    ${criarPlanoAcaoResultadoBeautyIa(resultado, produto).map((item, index) => `<tr><td>${index + 1}</td><td>${escaparHtmlBeautyIa(item)}</td></tr>`).join("")}
  </table>
  <p class="muted">Limite de uso: relatorio financeiro/operacional, sem diagnostico, prescricao ou decisao clinica automatica. Qualquer acao comercial exige aprovacao humana.</p>
</body>
</html>`;
}

function escaparHtmlBeautyIa(valor: string) {
  return valor
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function baixarRelatorioHtmlBeautyIa(relatorio: string) {
  const blob = new Blob([relatorio], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "relatorio-beauty-ia.html";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

function arredondarPrecoBeautyIa(valor: number) {
  return Math.ceil(valor / 5) * 5;
}

function numeroWizardBeautyIa(valor: string) {
  return Number(valor.replace(",", "."));
}

function diasAteValidadeWizardBeautyIa(validade: string) {
  if (!validade) {
    return null;
  }
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);
  const dataValidade = new Date(`${validade}T00:00:00`);
  return Math.ceil((dataValidade.getTime() - hoje.getTime()) / 86_400_000);
}

function formatarMoedaWizardBeautyIa(valor: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(valor);
}

function formatarNumeroWizardBeautyIa(valor: number) {
  return new Intl.NumberFormat("pt-BR", {
    maximumFractionDigits: 1
  }).format(valor);
}
