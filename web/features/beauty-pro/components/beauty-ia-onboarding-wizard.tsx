"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardList,
  PackageCheck,
  Sparkles,
  WandSparkles
} from "lucide-react";

import type { SimulacaoBeautyPro } from "@/features/beauty-pro/api/beauty-pro-client";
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

  return (
    <section className="rounded-lg border border-rose-200 bg-white p-4 shadow-sm">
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
  procedimentoValido,
  produtoValido,
  kitValido,
  onAtualizarProcedimento,
  onAtualizarProduto,
  onAtualizarKit,
  simulacaoBase
}: {
  etapa: EtapaWizardBeautyIa;
  formularioProcedimento: FormularioProcedimentoBeautyIa;
  formularioProduto: FormularioProdutoBeautyIa;
  formularioKit: FormularioKitBeautyIa;
  procedimentoValido: boolean;
  produtoValido: boolean;
  kitValido: boolean;
  onAtualizarProcedimento: (campo: keyof FormularioProcedimentoBeautyIa, valor: string) => void;
  onAtualizarProduto: (campo: keyof FormularioProdutoBeautyIa, valor: string) => void;
  onAtualizarKit: (campo: keyof FormularioKitBeautyIa, valor: string) => void;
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
      <ProcedimentoBaseWizardBeautyIa formulario={formularioProcedimento} simulacaoBase={simulacaoBase} resultado />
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

function ProcedimentoBaseWizardBeautyIa({
  formulario,
  simulacaoBase,
  resultado = false
}: {
  formulario: FormularioProcedimentoBeautyIa;
  simulacaoBase: SimulacaoBeautyPro | null;
  resultado?: boolean;
}) {
  if (!simulacaoBase) {
    return (
      <div className="rounded-md border bg-background p-3 text-sm leading-6 text-muted-foreground">
        Nenhuma simulacao existente encontrada. O wizard vai permitir criar o primeiro calculo sem depender de dados ja cadastrados.
      </div>
    );
  }

  return (
    <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
      <ResumoWizardBeautyIa rotulo="Procedimento" valor={formulario.nome || simulacaoBase.nomeProcedimento} texto />
      <ResumoWizardBeautyIa rotulo="Preco atual" valor={formatarMoedaWizardBeautyIa(numeroWizardBeautyIa(formulario.precoAtual) || simulacaoBase.precoVenda)} />
      <ResumoWizardBeautyIa rotulo={resultado ? "Lucro estimado" : "Custo atual"} valor={formatarMoedaWizardBeautyIa(resultado ? simulacaoBase.lucroEstimado : simulacaoBase.custoTotal)} />
      <ResumoWizardBeautyIa rotulo="Margem alvo" valor={`${formatarNumeroWizardBeautyIa(numeroWizardBeautyIa(formulario.margemAlvoPercentual) || simulacaoBase.margemRealPercentual)}%`} destaque={simulacaoBase.alerta} />
    </div>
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
