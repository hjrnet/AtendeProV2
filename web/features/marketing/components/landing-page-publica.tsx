import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Calculator,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  LineChart,
  LockKeyhole,
  PackageCheck,
  Sparkles,
  WalletCards
} from "lucide-react";

const doresBeauty = [
  {
    titulo: "Procedimento vendido no escuro",
    descricao: "Preco, insumos, sala, tempo e comissao raramente aparecem juntos antes da venda.",
    icon: WalletCards
  },
  {
    titulo: "Margem some no estoque",
    descricao: "Produtos, descartaveis e validade entram na operacao, mas nem sempre entram no calculo.",
    icon: PackageCheck
  },
  {
    titulo: "Agenda cheia sem lucro claro",
    descricao: "O estudio cresce em atendimentos, mas a dona ainda nao sabe quais servicos realmente sustentam o negocio.",
    icon: CalendarDays
  }
];

const pilaresBeautyIa = [
  "Lucro real por procedimento",
  "Preco recomendado com margem desejada",
  "Alertas de margem baixa e prejuizo",
  "Estoque conectado ao custo",
  "Pacotes e recorrencia para procedimentos saudaveis",
  "IA financeira explicavel, sem decisao clinica"
];

const indicadores = [
  { rotulo: "Primeiro foco", valor: "Beauty IA", detalhe: "produto inicial mais vendavel" },
  { rotulo: "Promessa", valor: "Lucro real", detalhe: "por procedimento estetico" },
  { rotulo: "Piloto", valor: "3 a 5", detalhe: "clientes Beauty acompanhados" },
  { rotulo: "IA", valor: "Segura", detalhe: "recomenda, explica e pede aprovacao" }
];

export function LandingPagePublica() {
  return (
    <main className="min-h-screen bg-[#f7fbfa] text-[#112926]">
      <HeroSection />

      <section id="problema" className="border-y border-[#d7e4df] bg-white">
        <div className="mx-auto grid max-w-6xl gap-5 px-4 py-10 sm:px-6 lg:grid-cols-3 lg:px-8">
          {doresBeauty.map((dor) => {
            const Icon = dor.icon;

            return (
              <article key={dor.titulo} className="rounded-lg border border-[#dce8e3] bg-[#fbfdfc] p-5 shadow-sm">
                <Icon className="h-5 w-5 text-[#b9475d]" aria-hidden="true" />
                <h2 className="mt-4 text-lg font-semibold text-[#102524]">{dor.titulo}</h2>
                <p className="mt-2 text-sm leading-6 text-[#536b67]">{dor.descricao}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="solucao" className="bg-[#eef7f3]">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase text-[#b9475d]">Produto vendavel primeiro</p>
            <h2 className="mt-3 text-3xl font-semibold text-[#102524] sm:text-4xl">
              Beauty IA com uma promessa simples: saber se o procedimento da lucro.
            </h2>
            <p className="mt-4 text-base leading-7 text-[#4b625e]">
              O AtendePro continua multi-vertical, mas a entrada comercial da R37 e Beauty IA: uma experiencia para estetica,
              beleza e studios enxergarem custo real, margem, preco recomendado e proximas acoes financeiras.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {pilaresBeautyIa.map((item) => (
              <article key={item} className="flex items-start gap-3 rounded-lg border border-[#cfe2dd] bg-white p-4 shadow-sm">
                <BadgeCheck className="mt-0.5 h-5 w-5 text-[#0f766e]" aria-hidden="true" />
                <p className="text-sm font-medium leading-6 text-[#203a36]">{item}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase text-[#0f766e]">Como vender a primeira demo</p>
              <h2 className="mt-3 text-3xl font-semibold text-[#102524]">Da calculadora ao cockpit Beauty IA.</h2>
            </div>
            <Link
              href="/calculadora-preco-ideal"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#123c3a] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0f302f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e]"
            >
              Calcular lucro agora
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contato"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-[#a8cbc4] bg-white px-5 text-sm font-semibold text-[#123c3a] shadow-sm transition hover:bg-[#f8fcfb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e]"
            >
              Entrar no piloto Beauty
              <BadgeCheck className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-7 grid gap-3 lg:grid-cols-3">
            {[
              {
                titulo: "1. Diagnostico rapido",
                descricao: "A calculadora mostra custo total, margem atual e preco recomendado em poucos campos.",
                icon: Calculator
              },
              {
                titulo: "2. Procedimentos em risco",
                descricao: "O workspace destaca preco abaixo do recomendado, prejuizo e margem baixa.",
                icon: LineChart
              },
              {
                titulo: "3. Acao aprovada",
                descricao: "O copiloto sugere ajuste de preco, revisao de custo ou pacote, sempre com aprovacao humana.",
                icon: ClipboardList
              }
            ].map((item) => {
              const Icon = item.icon;

              return (
                <article key={item.titulo} className="rounded-lg border border-[#d6e5e0] bg-[#f8fcfa] p-5 shadow-sm">
                  <Icon className="h-5 w-5 text-[#0f766e]" aria-hidden="true" />
                  <h3 className="mt-4 text-base font-semibold text-[#14302d]">{item.titulo}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#5a706c]">{item.descricao}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-[#d5e5e0] bg-[#102524] text-white">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-9 sm:grid-cols-3 sm:px-6 lg:px-8">
          {indicadores.map((indicador) => (
            <article key={indicador.rotulo} className="rounded-lg border border-white/15 bg-white/[0.06] p-5">
              <p className="text-sm text-[#a9d5cc]">{indicador.rotulo}</p>
              <p className="mt-2 text-3xl font-semibold">{indicador.valor}</p>
              <p className="mt-2 text-sm leading-6 text-[#cfe5df]">{indicador.detalhe}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#f7fbfa]">
        <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-12 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase text-[#b9475d]">AtendePro Beauty IA</p>
            <h2 className="mt-3 text-3xl font-semibold text-[#102524]">Comece pelo procedimento que mais vende.</h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-[#536b67]">
              A demo local ja mostra nucleo operacional, Beauty Pro, precificacao, estoque e recomendacoes financeiras seguras para avaliacao profissional.
              O piloto R39 e assistido, com foco em validar valor antes de pagamento real e producao ampla.
            </p>
          </div>
          <Link
            href="/contato"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-[#b9475d] bg-white px-5 text-sm font-semibold text-[#9f3d51] shadow-sm transition hover:bg-[#fff8f9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9475d]"
          >
            Quero piloto Beauty
            <BadgeCheck className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/login?redirectTo=%2Fapp%3Fsecao%3Dbeauty-lucro"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#b9475d] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#9f3d51] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9475d]"
          >
            Ver demo Beauty IA
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}

function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden border-b border-[#d7e4df] bg-[#f4faf8]">
      <HeroProductScene />
      <div className="relative z-10 mx-auto flex min-h-[min(700px,78svh)] max-w-6xl flex-col px-4 pb-12 pt-5 sm:px-6 lg:px-8">
        <header className="flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e]">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#123c3a] text-white">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-semibold text-[#102524]">AtendePro</span>
          </Link>
          <nav className="hidden items-center gap-2 sm:flex" aria-label="Navegacao publica">
            <a href="#problema" className="rounded-md px-3 py-2 text-sm font-medium text-[#34504c] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e]">
              Problema
            </a>
            <a href="#solucao" className="rounded-md px-3 py-2 text-sm font-medium text-[#34504c] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e]">
              Solucao
            </a>
            <Link
              href="/calculadora-preco-ideal"
              className="rounded-md px-3 py-2 text-sm font-medium text-[#34504c] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e]"
            >
              Calculadora
            </Link>
            <Link
              href="/login?redirectTo=%2Fapp%3Fsecao%3Dbeauty-lucro"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[#a8cbc4] bg-white px-4 text-sm font-semibold text-[#123c3a] shadow-sm hover:bg-[#f8fcfb] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e]"
            >
              Entrar
              <LockKeyhole className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </header>

        <div className="flex flex-1 items-center py-12">
          <div className="max-w-2xl">
            <p className="inline-flex max-w-full items-start gap-2 rounded-full border border-[#e8b8c2] bg-white/90 px-3 py-1 text-xs font-semibold leading-5 text-[#b9475d] shadow-sm sm:items-center sm:text-sm">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 sm:mt-0" aria-hidden="true" />
              <span className="min-w-0 whitespace-normal">Produto inicial: estetica, beleza e studios</span>
            </p>
            <h1 className="mt-6 text-5xl font-semibold leading-[1.02] text-[#102524] sm:text-6xl">
              AtendePro Beauty IA
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-[#405a56]">
              Descubra se seus procedimentos de estetica realmente dao lucro antes de vender, repetir ou criar pacotes.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/calculadora-preco-ideal"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#b9475d] px-5 text-sm font-semibold text-white shadow-lg shadow-[#b9475d]/20 transition hover:bg-[#9f3d51] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#b9475d]"
              >
                Calcular meu lucro agora
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
              href="/login?redirectTo=%2Fapp%3Fsecao%3Dbeauty-lucro"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-[#a8cbc4] bg-white/95 px-5 text-sm font-semibold text-[#123c3a] shadow-sm transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e]"
              >
                Ver demo Beauty IA
                <BadgeCheck className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroProductScene() {
  return (
    <div className="pointer-events-none absolute inset-y-20 right-[-160px] hidden w-[66%] min-w-[760px] opacity-95 lg:block" aria-hidden="true">
      <div className="rounded-l-lg border border-[#cfe0dc] bg-white/95 p-4 shadow-2xl shadow-[#0f2f2b]/14">
        <div className="grid min-w-0 gap-4 xl:grid-cols-[1fr_0.58fr]">
          <div className="min-w-0 rounded-lg border border-[#d5e5e0] bg-[#fbfdfc] p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-semibold uppercase text-[#b9475d]">Lucro real Beauty</span>
              <span className="rounded-full bg-[#fce5ea] px-3 py-1 text-xs font-semibold text-[#a33f53]">2 alertas</span>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-3">
              {[
                ["Faturamento", "R$ 740"],
                ["Lucro estimado", "R$ 246"],
                ["Margem media", "31,4%"]
              ].map(([rotulo, valor]) => (
                <div key={rotulo} className="rounded-md border border-[#d7e5e1] bg-white p-3">
                  <p className="text-xs text-[#6a7f7a]">{rotulo}</p>
                  <p className="mt-2 text-2xl font-semibold text-[#102524]">{valor}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 space-y-3">
              {[
                ["Limpeza de pele premium", "Preco recomendado R$ 214", "Saudavel"],
                ["Peeling leve", "Subir R$ 38 para proteger margem", "Revisar"],
                ["Design com henna", "Descartaveis acima do previsto", "Atencao"]
              ].map(([nome, detalhe, status], index) => (
                <div key={nome} className="flex flex-col gap-3 rounded-md border border-[#d8e7e2] bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#153530]">{nome}</p>
                    <p className="text-xs text-[#667b77]">{detalhe}</p>
                  </div>
                  <span
                    className={
                      index === 0
                        ? "w-fit rounded-full bg-[#e0f4ec] px-3 py-1 text-xs font-semibold text-[#0f6b55]"
                        : "w-fit rounded-full bg-[#fff3cd] px-3 py-1 text-xs font-semibold text-[#8a5a00]"
                    }
                  >
                    {status}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="grid min-w-0 gap-4">
            <div className="rounded-lg border border-[#d5e5e0] bg-[#123c3a] p-4 text-white">
              <LineChart className="h-5 w-5 text-[#85e0cd]" aria-hidden="true" />
              <p className="mt-4 text-sm text-[#b9ded6]">Preco recomendado</p>
              <p className="mt-2 text-3xl font-semibold">R$ 214,30</p>
              <p className="mt-2 text-xs text-[#cce8e1]">Custo real + margem desejada + taxa.</p>
            </div>
            <div className="rounded-lg border border-[#f0d1d8] bg-[#fff8f9] p-4">
              <p className="text-xs font-semibold uppercase text-[#b9475d]">Copiloto de Lucro</p>
              <div className="mt-4 space-y-2">
                {["Revisar custo do peeling", "Simular pacote com manutencao", "Aprovar reajuste antes da campanha"].map((item) => (
                  <div key={item} className="flex items-center gap-2 rounded-md bg-white px-3 py-2 text-sm text-[#1f3c38]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0f766e]" aria-hidden="true" />
                    <span className="min-w-0">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
