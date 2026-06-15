"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  CalendarDays,
  Check,
  ClipboardList,
  KeyRound,
  LayoutDashboard,
  Menu,
  ShieldCheck,
  Sparkles,
  UserRound
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { direcoesVisuais, previewLabels, type DirecaoVisual, type PreviewKey } from "@/features/design-directions/data/direcoes-visuais";

const previewKeys: PreviewKey[] = ["landing", "planos", "login", "app"];
const TEMA_VISUAL_STORAGE_KEY = "atendepro.design.theme.v1";
const TEMA_VISUAL_COOKIE_NAME = "atendepro_design_theme";
const TEMA_VISUAL_QUERY_PARAM = "tema";
const TEMA_PADRAO: DirecaoVisual["id"] = "beauty-comercial";

export function DesignDirectionsView() {
  const [direcaoAtivaId, setDirecaoAtivaId] = useState<DirecaoVisual["id"]>(TEMA_PADRAO);
  const [temaGravadoId, setTemaGravadoId] = useState<DirecaoVisual["id"]>(TEMA_PADRAO);
  const [previewAtivo, setPreviewAtivo] = useState<PreviewKey>("landing");
  const [temaCarregado, setTemaCarregado] = useState(false);
  const direcaoAtiva = useMemo(
    () => direcoesVisuais.find((direcao) => direcao.id === direcaoAtivaId) ?? direcoesVisuais[0],
    [direcaoAtivaId]
  );
  const temaGravado = useMemo(
    () => direcoesVisuais.find((direcao) => direcao.id === temaGravadoId) ?? direcoesVisuais[0],
    [temaGravadoId]
  );

  useEffect(() => {
    const temaValido = resolverTemaSalvo();

    setDirecaoAtivaId(temaValido);
    setTemaGravadoId(temaValido);
    setTemaCarregado(true);
  }, []);

  useEffect(() => {
    if (!temaCarregado) {
      return;
    }

    setTemaGravadoId(direcaoAtivaId);
    persistirTemaVisual(direcaoAtivaId);
  }, [direcaoAtivaId, temaCarregado]);

  function selecionarTema(direcaoId: DirecaoVisual["id"]) {
    setDirecaoAtivaId(direcaoId);
  }

  function restaurarTemaPadrao() {
    selecionarTema(TEMA_PADRAO);
    setPreviewAtivo("landing");
  }

  return (
    <main className={cn("min-h-screen", direcaoAtiva.tokens.page)}>
      <section className={cn("border-b", direcaoAtiva.tokens.border, direcaoAtiva.tokens.hero)}>
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <header className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <Link href="/" className={cn("inline-flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2", direcaoAtiva.tokens.eyebrow)}>
              <span className={cn("flex h-10 w-10 items-center justify-center rounded-md", direcaoAtiva.tokens.iconBox)}>
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-base font-semibold">AtendePro</span>
            </Link>
            <div className="flex flex-wrap gap-2">
              <Button asChild variant="outline" className={direcaoAtiva.tokens.secondaryButton}>
                <Link href="/planos">
                  <Menu className="h-4 w-4" aria-hidden="true" />
                  Planos
                </Link>
              </Button>
              <Button asChild className={direcaoAtiva.tokens.primaryButton}>
                <Link href="/login?redirectTo=%2Fapp%3Fsecao%3Dbeauty-lucro">
                  Ver app
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </header>

          <div className="grid gap-8 py-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-end">
            <div>
              <p className={cn("text-sm font-semibold uppercase", direcaoAtiva.tokens.eyebrow)}>TASK-DESIGN-001</p>
              <h1 className={cn("mt-3 text-4xl font-semibold leading-[1.05] sm:text-5xl lg:text-6xl", direcaoAtiva.tokens.text)}>
                Direcao visual oficial antes da R40.
              </h1>
              <p className={cn("mt-5 max-w-2xl text-base leading-7 sm:text-lg", direcaoAtiva.tokens.muted)}>
                Compare tres caminhos com o mesmo produto: Beauty IA, planos, login e cockpit. A escolha vira base para tokens,
                paginas publicas e shell logado.
              </p>
            </div>
            <DirectionSummary direcao={direcaoAtiva} temaGravado={temaGravado} temaCarregado={temaCarregado} />
          </div>
        </div>
      </section>

      <section className={cn("border-b", direcaoAtiva.tokens.border, direcaoAtiva.tokens.surface)}>
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <ThemeMenu
            direcao={direcaoAtiva}
            temaGravado={temaGravado}
            onSelect={selecionarTema}
            onReset={restaurarTemaPadrao}
          />
          <div className="grid gap-3 lg:grid-cols-3">
            {direcoesVisuais.map((direcao) => (
              <DirectionOption
                key={direcao.id}
                direcao={direcao}
                ativa={direcao.id === direcaoAtiva.id}
                gravada={direcao.id === temaGravadoId}
                onSelect={() => selecionarTema(direcao.id)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className={cn("border-b", direcaoAtiva.tokens.border, direcaoAtiva.tokens.surfaceAlt)}>
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className={cn("text-sm font-semibold uppercase", direcaoAtiva.tokens.eyebrow)}>Comparacao navegavel</p>
              <h2 className={cn("mt-2 text-2xl font-semibold", direcaoAtiva.tokens.text)}>{direcaoAtiva.nome}</h2>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:flex">
              {previewKeys.map((preview) => (
                <button
                  key={preview}
                  type="button"
                  onClick={() => setPreviewAtivo(preview)}
                  className={cn(
                    "inline-flex h-10 items-center justify-center rounded-md border px-4 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2",
                    previewAtivo === preview
                      ? direcaoAtiva.tokens.navActive
                      : cn(direcaoAtiva.tokens.secondaryButton, direcaoAtiva.tokens.border)
                  )}
                >
                  {previewLabels[preview]}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <PreviewFrame direcao={direcaoAtiva} preview={previewAtivo} />
          </div>
        </div>
      </section>

      <section className={cn("border-b", direcaoAtiva.tokens.border, direcaoAtiva.tokens.surface)}>
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-8 sm:px-6 lg:grid-cols-3 lg:px-8">
          {direcaoAtiva.jornadas.map((item) => {
            const Icon = item.icone;

            return (
              <article key={item.titulo} className={cn("rounded-lg border p-5 shadow-sm", direcaoAtiva.tokens.card)}>
                <span className={cn("flex h-10 w-10 items-center justify-center rounded-md", direcaoAtiva.tokens.iconBox)}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className={cn("mt-4 text-base font-semibold", direcaoAtiva.tokens.text)}>{item.titulo}</h3>
                <p className={cn("mt-2 text-sm leading-6", direcaoAtiva.tokens.muted)}>{item.descricao}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className={direcaoAtiva.tokens.page}>
        <div className="mx-auto grid max-w-7xl gap-4 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_1fr] lg:px-8">
          <DecisionPanel direcao={direcaoAtiva} />
          <NextStepPanel
            direcao={direcaoAtiva}
            temaGravado={temaGravado}
            onSalvar={() => selecionarTema(direcaoAtiva.id)}
            onComparar={() => {
              setPreviewAtivo("landing");
            }}
          />
        </div>
      </section>
    </main>
  );
}

function resolverTemaSalvo(): DirecaoVisual["id"] {
  const temaUrl = new URLSearchParams(window.location.search).get(TEMA_VISUAL_QUERY_PARAM);
  const temaLocal = lerTemaLocalStorage();
  const temaCookie = lerTemaCookie();

  return validarTemaVisual(temaUrl) ?? validarTemaVisual(temaLocal) ?? validarTemaVisual(temaCookie) ?? TEMA_PADRAO;
}

function persistirTemaVisual(direcaoId: DirecaoVisual["id"]) {
  try {
    window.localStorage.setItem(TEMA_VISUAL_STORAGE_KEY, direcaoId);
  } catch {
    // Cookie mantem a preferencia quando storage local nao estiver disponivel.
  }

  document.cookie = `${TEMA_VISUAL_COOKIE_NAME}=${direcaoId}; path=/; max-age=31536000; SameSite=Lax`;
  atualizarTemaNaUrl(direcaoId);
}

function lerTemaLocalStorage() {
  try {
    return window.localStorage.getItem(TEMA_VISUAL_STORAGE_KEY);
  } catch {
    return null;
  }
}

function lerTemaCookie() {
  return document.cookie
    .split(";")
    .map((item) => item.trim())
    .find((item) => item.startsWith(`${TEMA_VISUAL_COOKIE_NAME}=`))
    ?.split("=")
    .at(1);
}

function validarTemaVisual(valor?: string | null): DirecaoVisual["id"] | null {
  return direcoesVisuais.find((direcao) => direcao.id === valor)?.id ?? null;
}

function atualizarTemaNaUrl(direcaoId: DirecaoVisual["id"]) {
  const url = new URL(window.location.href);
  url.searchParams.set(TEMA_VISUAL_QUERY_PARAM, direcaoId);
  window.history.replaceState(null, "", `${url.pathname}?${url.searchParams.toString()}`);
}

function DirectionSummary({
  direcao,
  temaGravado,
  temaCarregado
}: {
  direcao: DirecaoVisual;
  temaGravado: DirecaoVisual;
  temaCarregado: boolean;
}) {
  const Icon = direcao.icone;

  return (
    <article className={cn("rounded-lg border p-5 shadow-sm", direcao.tokens.card)}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className={cn("text-sm font-semibold uppercase", direcao.tokens.eyebrow)}>{direcao.etiqueta}</p>
          <h2 className={cn("mt-2 text-2xl font-semibold", direcao.tokens.text)}>{direcao.nome}</h2>
        </div>
        <span className={cn("flex h-11 w-11 items-center justify-center rounded-md", direcao.tokens.iconBox)}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>
      <p className={cn("mt-4 text-sm leading-6", direcao.tokens.muted)}>{direcao.promessa}</p>
      <div className={cn("mt-4 rounded-md border px-4 py-3 text-sm font-semibold", direcao.tokens.border, direcao.tokens.statusGood)}>
        Tema gravado: {temaCarregado ? temaGravado.nome : "carregando preferencia"}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {direcao.metricas.map((metrica) => (
          <div key={metrica.rotulo} className={cn("rounded-md border p-3", direcao.tokens.border, direcao.tokens.surfaceAlt)}>
            <p className={cn("text-xs font-medium", direcao.tokens.muted)}>{metrica.rotulo}</p>
            <p className={cn("mt-2 text-2xl font-semibold", direcao.tokens.text)}>{metrica.valor}</p>
            <p className={cn("mt-1 text-xs", direcao.tokens.muted)}>{metrica.detalhe}</p>
          </div>
        ))}
      </div>
    </article>
  );
}

function ThemeMenu({
  direcao,
  temaGravado,
  onSelect,
  onReset
}: {
  direcao: DirecaoVisual;
  temaGravado: DirecaoVisual;
  onSelect: (direcaoId: DirecaoVisual["id"]) => void;
  onReset: () => void;
}) {
  return (
    <div className={cn("mb-4 rounded-lg border p-4 shadow-sm", direcao.tokens.border, direcao.tokens.surfaceAlt)}>
      <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
        <label className="grid gap-2">
          <span className={cn("text-sm font-semibold uppercase", direcao.tokens.eyebrow)}>Menu de tema</span>
          <select
            value={temaGravado.id}
            onChange={(event) => onSelect(event.target.value as DirecaoVisual["id"])}
            className={cn(
              "h-11 rounded-md border px-3 text-sm font-semibold outline-none transition focus:ring-2",
              direcao.tokens.border,
              direcao.tokens.surface,
              direcao.tokens.text
            )}
            aria-label="Tema visual gravado"
          >
            {direcoesVisuais.map((opcao) => (
              <option key={opcao.id} value={opcao.id}>
                {opcao.nome}
              </option>
            ))}
          </select>
        </label>
        <div className="flex flex-col gap-2 sm:flex-row lg:justify-end">
          <span className={cn("inline-flex h-11 items-center rounded-md border px-3 text-sm font-semibold", direcao.tokens.border, direcao.tokens.statusGood)}>
            Gravado no link
          </span>
          <Button type="button" variant="outline" className={direcao.tokens.secondaryButton} onClick={onReset}>
            Restaurar Beauty IA
          </Button>
        </div>
      </div>
      <p className={cn("mt-3 text-sm leading-6", direcao.tokens.muted)}>
        Ao escolher um tema, a preferencia fica no link da tela e tambem e salva neste navegador quando o ambiente permitir.
      </p>
    </div>
  );
}

function DirectionOption({
  direcao,
  ativa,
  gravada,
  onSelect
}: {
  direcao: DirecaoVisual;
  ativa: boolean;
  gravada: boolean;
  onSelect: () => void;
}) {
  const Icon = direcao.icone;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "rounded-lg border p-5 text-left shadow-sm transition focus-visible:outline-none focus-visible:ring-2",
        direcao.tokens.card,
        ativa ? "ring-2 ring-offset-2" : "hover:-translate-y-0.5"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className={cn("text-xs font-semibold uppercase", direcao.tokens.eyebrow)}>{direcao.etiqueta}</p>
          <h2 className={cn("mt-2 text-xl font-semibold", direcao.tokens.text)}>{direcao.nome}</h2>
        </div>
        <span className={cn("flex h-10 w-10 items-center justify-center rounded-md", direcao.tokens.iconBox)}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
      </div>
      <p className={cn("mt-4 text-sm leading-6", direcao.tokens.muted)}>{direcao.subtitulo}</p>
      <span className={cn("mt-5 inline-flex rounded-md px-3 py-1 text-xs font-semibold", ativa ? direcao.tokens.statusGood : direcao.tokens.statusWarn)}>
        {gravada ? "Tema gravado" : "Escolher tema"}
      </span>
    </button>
  );
}

function PreviewFrame({ direcao, preview }: { direcao: DirecaoVisual; preview: PreviewKey }) {
  return (
    <div className={cn("overflow-hidden rounded-lg border shadow-sm", direcao.tokens.border, direcao.tokens.surface)}>
      {preview === "landing" ? <LandingPreview direcao={direcao} /> : null}
      {preview === "planos" ? <PlanosPreview direcao={direcao} /> : null}
      {preview === "login" ? <LoginPreview direcao={direcao} /> : null}
      {preview === "app" ? <AppPreview direcao={direcao} /> : null}
    </div>
  );
}

function LandingPreview({ direcao }: { direcao: DirecaoVisual }) {
  return (
    <div className={cn("grid gap-0 lg:grid-cols-[0.9fr_1.1fr]", direcao.tokens.hero)}>
      <div className="p-5 sm:p-8 lg:p-10">
        <p className={cn("text-sm font-semibold uppercase", direcao.tokens.eyebrow)}>Beauty IA</p>
        <h3 className={cn("mt-3 max-w-xl text-3xl font-semibold leading-tight sm:text-4xl", direcao.tokens.text)}>
          Descubra se o procedimento realmente da lucro.
        </h3>
        <p className={cn("mt-4 max-w-xl text-sm leading-6 sm:text-base", direcao.tokens.muted)}>
          Custo real, preco recomendado, margem e proxima acao em uma demo preparada para piloto comercial.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button className={direcao.tokens.primaryButton}>
            Calcular lucro
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
          <Button variant="outline" className={direcao.tokens.secondaryButton}>
            Ver demo
            <BadgeCheck className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </div>
      <div className={cn("border-t p-5 sm:p-8 lg:border-l lg:border-t-0", direcao.tokens.border, direcao.tokens.surface)}>
        <div className="grid gap-3 sm:grid-cols-3">
          {direcao.metricas.map((metrica) => (
            <div key={metrica.rotulo} className={cn("rounded-md border p-4", direcao.tokens.border, direcao.tokens.surfaceAlt)}>
              <p className={cn("text-xs", direcao.tokens.muted)}>{metrica.rotulo}</p>
              <p className={cn("mt-2 text-2xl font-semibold", direcao.tokens.text)}>{metrica.valor}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 space-y-3">
          {["Peeling leve", "Limpeza premium", "Design com henna"].map((nome, index) => (
            <div key={nome} className={cn("flex items-center justify-between gap-3 rounded-md border p-3", direcao.tokens.border, direcao.tokens.surfaceAlt)}>
              <div>
                <p className={cn("text-sm font-semibold", direcao.tokens.text)}>{nome}</p>
                <p className={cn("text-xs", direcao.tokens.muted)}>{index === 0 ? "Reajuste recomendado" : "Margem monitorada"}</p>
              </div>
              <span className={cn("rounded-md px-2 py-1 text-xs font-semibold", index === 0 ? direcao.tokens.statusWarn : direcao.tokens.statusGood)}>
                {index === 0 ? "Revisar" : "OK"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PlanosPreview({ direcao }: { direcao: DirecaoVisual }) {
  return (
    <div className={cn("p-5 sm:p-8", direcao.tokens.surface)}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className={cn("text-sm font-semibold uppercase", direcao.tokens.eyebrow)}>Planos</p>
          <h3 className={cn("mt-2 text-3xl font-semibold", direcao.tokens.text)}>Escolha o momento da operacao.</h3>
        </div>
        <Button className={direcao.tokens.primaryButton}>
          Solicitar contato
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {direcao.planos.map((plano) => (
          <article
            key={plano.nome}
            className={cn(
              "rounded-lg border p-5 shadow-sm",
              direcao.tokens.card,
              plano.recomendado ? "ring-2 ring-offset-2" : ""
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <h4 className={cn("text-lg font-semibold", direcao.tokens.text)}>{plano.nome}</h4>
              {plano.recomendado ? <Check className={cn("h-5 w-5", direcao.tokens.eyebrow)} aria-hidden="true" /> : null}
            </div>
            <p className={cn("mt-5 text-3xl font-semibold", direcao.tokens.text)}>{plano.preco}</p>
            <p className={cn("mt-2 text-sm", direcao.tokens.muted)}>{plano.detalhe}</p>
            <div className="mt-5 space-y-2">
              {["Lucro real", "Relatorio", "Demo guiada"].map((item) => (
                <p key={item} className={cn("flex items-center gap-2 text-sm", direcao.tokens.muted)}>
                  <ShieldCheck className={cn("h-4 w-4", direcao.tokens.eyebrow)} aria-hidden="true" />
                  {item}
                </p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function LoginPreview({ direcao }: { direcao: DirecaoVisual }) {
  return (
    <div className={cn("grid gap-0 lg:grid-cols-[1fr_420px]", direcao.tokens.hero)}>
      <div className="p-5 sm:p-8 lg:p-10">
        <p className={cn("text-sm font-semibold uppercase", direcao.tokens.eyebrow)}>Acesso profissional</p>
        <h3 className={cn("mt-3 text-3xl font-semibold", direcao.tokens.text)}>Entrar no workspace AtendePro.</h3>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {["Tenant", "LGPD", "Demo"].map((item) => (
            <div key={item} className={cn("rounded-md border p-4", direcao.tokens.border, direcao.tokens.surface)}>
              <ShieldCheck className={cn("h-5 w-5", direcao.tokens.eyebrow)} aria-hidden="true" />
              <p className={cn("mt-3 text-sm font-semibold", direcao.tokens.text)}>{item}</p>
            </div>
          ))}
        </div>
      </div>
      <div className={cn("border-t p-5 sm:p-8 lg:border-l lg:border-t-0", direcao.tokens.border, direcao.tokens.surface)}>
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className={cn("text-sm", direcao.tokens.muted)}>Entrar</p>
            <h4 className={cn("text-2xl font-semibold", direcao.tokens.text)}>AtendePro</h4>
          </div>
          <span className={cn("flex h-11 w-11 items-center justify-center rounded-md", direcao.tokens.iconBox)}>
            <KeyRound className="h-5 w-5" aria-hidden="true" />
          </span>
        </div>
        <div className="mt-6 grid gap-4">
          <div className={cn("h-11 rounded-md border px-3 py-3 text-sm", direcao.tokens.border, direcao.tokens.surfaceAlt, direcao.tokens.muted)}>
            ana.estetica@atendepro.local
          </div>
          <div className={cn("h-11 rounded-md border px-3 py-3 text-sm", direcao.tokens.border, direcao.tokens.surfaceAlt, direcao.tokens.muted)}>
            ************
          </div>
          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <Button className={direcao.tokens.primaryButton}>
              Entrar
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button variant="outline" className={direcao.tokens.secondaryButton}>
              <UserRound className="h-4 w-4" aria-hidden="true" />
              Demo Beauty
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AppPreview({ direcao }: { direcao: DirecaoVisual }) {
  const menu = [
    { nome: "Lucro real", icon: LayoutDashboard, ativo: true },
    { nome: "Agenda", icon: CalendarDays },
    { nome: "Relatorios", icon: ClipboardList }
  ];

  return (
    <div className={cn("grid min-h-[560px] lg:grid-cols-[240px_1fr]", direcao.tokens.page)}>
      <aside className={cn("border-b p-4 lg:border-b-0 lg:border-r", direcao.tokens.border, direcao.tokens.surface)}>
        <div className="flex items-center gap-3">
          <span className={cn("flex h-10 w-10 items-center justify-center rounded-md", direcao.tokens.iconBox)}>
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className={cn("text-sm font-semibold", direcao.tokens.text)}>AtendePro</p>
            <p className={cn("text-xs", direcao.tokens.muted)}>Beauty IA</p>
          </div>
        </div>
        <nav className="mt-6 grid gap-2" aria-label="Preview app">
          {menu.map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.nome}
                type="button"
                className={cn(
                  "flex h-11 items-center gap-3 rounded-md border px-3 text-left text-sm font-semibold",
                  item.ativo ? direcao.tokens.navActive : cn(direcao.tokens.secondaryButton, direcao.tokens.border)
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {item.nome}
              </button>
            );
          })}
        </nav>
      </aside>
      <div>
        <header className={cn("border-b p-5", direcao.tokens.border, direcao.tokens.surface)}>
          <p className={cn("text-sm font-semibold uppercase", direcao.tokens.eyebrow)}>Lucro real por procedimento</p>
          <h3 className={cn("mt-2 text-2xl font-semibold", direcao.tokens.text)}>Painel Beauty IA</h3>
        </header>
        <div className="grid gap-4 p-5 lg:grid-cols-[1fr_320px]">
          <section className={cn("rounded-lg border p-5", direcao.tokens.card)}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className={cn("text-sm", direcao.tokens.muted)}>Procedimento</p>
                <h4 className={cn("text-xl font-semibold", direcao.tokens.text)}>Limpeza de pele premium</h4>
              </div>
              <span className={cn("w-fit rounded-md px-3 py-1 text-xs font-semibold", direcao.tokens.statusWarn)}>Reajuste</span>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                ["Preco atual", "R$ 180"],
                ["Recomendado", "R$ 214"],
                ["Lucro atual", "R$ 46"]
              ].map(([rotulo, valor]) => (
                <div key={rotulo} className={cn("rounded-md border p-4", direcao.tokens.border, direcao.tokens.surfaceAlt)}>
                  <p className={cn("text-xs", direcao.tokens.muted)}>{rotulo}</p>
                  <p className={cn("mt-2 text-2xl font-semibold", direcao.tokens.text)}>{valor}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex h-28 items-end gap-3" aria-hidden="true">
              <span className={cn("w-full rounded-t-md", direcao.tokens.chartA)} style={{ height: "42%" }} />
              <span className={cn("w-full rounded-t-md", direcao.tokens.chartB)} style={{ height: "74%" }} />
              <span className={cn("w-full rounded-t-md", direcao.tokens.chartC)} style={{ height: "58%" }} />
              <span className={cn("w-full rounded-t-md", direcao.tokens.chartA)} style={{ height: "86%" }} />
            </div>
          </section>
          <aside className={cn("rounded-lg border p-5", direcao.tokens.card)}>
            <p className={cn("text-sm font-semibold uppercase", direcao.tokens.eyebrow)}>Proxima acao</p>
            <h4 className={cn("mt-2 text-xl font-semibold", direcao.tokens.text)}>Aprovar reajuste antes da campanha.</h4>
            <div className="mt-5 space-y-3">
              {["Revisar custo do kit", "Gerar relatorio", "Criar pacote com retorno"].map((item) => (
                <p key={item} className={cn("flex items-center gap-2 rounded-md border px-3 py-2 text-sm", direcao.tokens.border, direcao.tokens.surfaceAlt, direcao.tokens.muted)}>
                  <Check className={cn("h-4 w-4", direcao.tokens.eyebrow)} aria-hidden="true" />
                  {item}
                </p>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function DecisionPanel({ direcao }: { direcao: DirecaoVisual }) {
  return (
    <article className={cn("rounded-lg border p-5 shadow-sm", direcao.tokens.card)}>
      <p className={cn("text-sm font-semibold uppercase", direcao.tokens.eyebrow)}>Uso recomendado</p>
      <h2 className={cn("mt-2 text-2xl font-semibold", direcao.tokens.text)}>{direcao.nome}</h2>
      <p className={cn("mt-4 text-sm leading-6", direcao.tokens.muted)}>{direcao.indicadoPara}</p>
      <div className={cn("mt-5 rounded-md border p-4", direcao.tokens.border, direcao.tokens.surfaceAlt)}>
        <p className={cn("text-xs font-semibold uppercase", direcao.tokens.eyebrow)}>Risco</p>
        <p className={cn("mt-2 text-sm leading-6", direcao.tokens.muted)}>{direcao.risco}</p>
      </div>
    </article>
  );
}

function NextStepPanel({
  direcao,
  temaGravado,
  onSalvar,
  onComparar
}: {
  direcao: DirecaoVisual;
  temaGravado: DirecaoVisual;
  onSalvar: () => void;
  onComparar: () => void;
}) {
  const temaAtualGravado = temaGravado.id === direcao.id;

  return (
    <article className={cn("rounded-lg border p-5 shadow-sm", direcao.tokens.card)}>
      <p className={cn("text-sm font-semibold uppercase", direcao.tokens.eyebrow)}>Recomendacao tecnica</p>
      <h2 className={cn("mt-2 text-2xl font-semibold", direcao.tokens.text)}>Decidir antes da R40</h2>
      <p className={cn("mt-4 text-sm leading-6", direcao.tokens.muted)}>{direcao.recomendacao}</p>
      {temaAtualGravado ? (
        <div className={cn("mt-5 rounded-md border px-4 py-3 text-sm font-semibold", direcao.tokens.border, direcao.tokens.statusGood)}>
          Tema atual gravado: {direcao.nome}
        </div>
      ) : null}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <Button className={direcao.tokens.primaryButton} onClick={onSalvar}>
          Salvar tema atual
          <BadgeCheck className="h-4 w-4" aria-hidden="true" />
        </Button>
        <Button variant="outline" className={direcao.tokens.secondaryButton} onClick={onComparar}>
          Voltar para landing
          <BarChart3 className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </article>
  );
}
