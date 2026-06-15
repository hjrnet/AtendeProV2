import type { LucideIcon } from "lucide-react";
import { Activity, BadgeCheck, Building2, HeartPulse, LineChart, LockKeyhole, Sparkles, WalletCards } from "lucide-react";

export type PreviewKey = "landing" | "planos" | "login" | "app";

export type DirecaoVisual = {
  id: "clinico-premium" | "beauty-comercial" | "saas-executivo";
  nome: string;
  etiqueta: string;
  subtitulo: string;
  promessa: string;
  indicadoPara: string;
  risco: string;
  recomendacao: string;
  icone: LucideIcon;
  tokens: {
    page: string;
    hero: string;
    surface: string;
    surfaceAlt: string;
    card: string;
    border: string;
    text: string;
    muted: string;
    eyebrow: string;
    iconBox: string;
    primaryButton: string;
    secondaryButton: string;
    statusGood: string;
    statusWarn: string;
    navActive: string;
    chartA: string;
    chartB: string;
    chartC: string;
  };
  metricas: Array<{ rotulo: string; valor: string; detalhe: string }>;
  jornadas: Array<{ titulo: string; descricao: string; icone: LucideIcon }>;
  planos: Array<{ nome: string; preco: string; detalhe: string; recomendado?: boolean }>;
};

export const previewLabels: Record<PreviewKey, string> = {
  landing: "Landing",
  planos: "Planos",
  login: "Login",
  app: "App"
};

export const direcoesVisuais: DirecaoVisual[] = [
  {
    id: "clinico-premium",
    nome: "Clinico Premium",
    etiqueta: "Confianca",
    subtitulo: "Saude, privacidade e operacao profissional sem ruido visual.",
    promessa: "O AtendePro como plataforma segura para areas profissionais de saude, estetica e atendimento.",
    indicadoPara: "Multi-vertical, LGPD, piloto com dados reais e venda para clinicas que valorizam seriedade.",
    risco: "Pode parecer menos agressivo comercialmente para a promessa Beauty IA se os CTAs ficarem timidos.",
    recomendacao: "Boa base oficial se a prioridade for escala multi-area e entrada segura em producao.",
    icone: HeartPulse,
    tokens: {
      page: "bg-[#f5fbf8] text-[#122725]",
      hero: "bg-[#eef8f4]",
      surface: "bg-white",
      surfaceAlt: "bg-[#f8fcfb]",
      card: "border-[#d7e7e1] bg-white",
      border: "border-[#cfe1dc]",
      text: "text-[#122725]",
      muted: "text-[#536b66]",
      eyebrow: "text-[#0f766e]",
      iconBox: "bg-[#e1f4ed] text-[#0f766e]",
      primaryButton: "bg-[#0f766e] text-white hover:bg-[#0d625c] focus-visible:ring-[#0f766e]",
      secondaryButton: "border-[#a8cbc4] bg-white text-[#123c3a] hover:bg-[#f7fbfa] focus-visible:ring-[#0f766e]",
      statusGood: "bg-[#dff5ed] text-[#0f5f59]",
      statusWarn: "bg-[#fff4d6] text-[#8a5a00]",
      navActive: "bg-[#123c3a] text-white border-[#123c3a]",
      chartA: "bg-[#0f766e]",
      chartB: "bg-[#6cc4b5]",
      chartC: "bg-[#e5a640]"
    },
    metricas: [
      { rotulo: "Ativacao", valor: "10 min", detalhe: "ate o primeiro calculo" },
      { rotulo: "Seguranca", valor: "LGPD", detalhe: "politicas visiveis" },
      { rotulo: "Valor", valor: "Lucro real", detalhe: "sem decisao clinica" }
    ],
    jornadas: [
      {
        titulo: "Dado minimo",
        descricao: "Formularios objetivos para iniciar sem expor informacao sensivel desnecessaria.",
        icone: LockKeyhole
      },
      {
        titulo: "Decisao segura",
        descricao: "Cards de margem e preco priorizam clareza, rastreio e aprovacao humana.",
        icone: BadgeCheck
      },
      {
        titulo: "Operacao limpa",
        descricao: "Shell com hierarquia calma para uso repetido em clinicas e studios.",
        icone: Activity
      }
    ],
    planos: [
      { nome: "Start", preco: "R$ 79", detalhe: "entrada solo" },
      { nome: "Beauty IA", preco: "Piloto", detalhe: "lucro real", recomendado: true },
      { nome: "Clinic", preco: "R$ 249", detalhe: "equipe e auditoria" }
    ]
  },
  {
    id: "beauty-comercial",
    nome: "Beauty IA Comercial",
    etiqueta: "Conversao",
    subtitulo: "Mais energia de venda para lucro, piloto pago e decisao rapida.",
    promessa: "O AtendePro como produto que mostra onde a estetica ganha ou perde dinheiro.",
    indicadoPara: "Beauty IA vendavel, demos comerciais, landing, planos e funil de piloto pago.",
    risco: "Se aplicado no produto inteiro, pode deixar areas clinicas mais serias com tom comercial demais.",
    recomendacao: "Melhor escolha se Beauty IA for o produto inicial dominante das proximas releases.",
    icone: Sparkles,
    tokens: {
      page: "bg-[#fff8f9] text-[#2b1e22]",
      hero: "bg-[#fff1f4]",
      surface: "bg-white",
      surfaceAlt: "bg-[#fffafd]",
      card: "border-[#f0d1d8] bg-white",
      border: "border-[#ebc5ce]",
      text: "text-[#2b1e22]",
      muted: "text-[#735863]",
      eyebrow: "text-[#b9475d]",
      iconBox: "bg-[#fde4ea] text-[#b9475d]",
      primaryButton: "bg-[#b9475d] text-white hover:bg-[#9f3d51] focus-visible:ring-[#b9475d]",
      secondaryButton: "border-[#ebc5ce] bg-white text-[#9f3d51] hover:bg-[#fff7f9] focus-visible:ring-[#b9475d]",
      statusGood: "bg-[#e3f8ee] text-[#0d6b52]",
      statusWarn: "bg-[#fde4ea] text-[#9f3d51]",
      navActive: "bg-[#b9475d] text-white border-[#b9475d]",
      chartA: "bg-[#b9475d]",
      chartB: "bg-[#0f766e]",
      chartC: "bg-[#f0b55a]"
    },
    metricas: [
      { rotulo: "Piloto", valor: "3 a 5", detalhe: "clientes acompanhados" },
      { rotulo: "Ganho", valor: "R$ 760", detalhe: "em 20 sessoes" },
      { rotulo: "CTA", valor: "Demo", detalhe: "foco Beauty IA" }
    ],
    jornadas: [
      {
        titulo: "Dor financeira",
        descricao: "A primeira dobra fala de preco, custo real e procedimento que deixa dinheiro na mesa.",
        icone: WalletCards
      },
      {
        titulo: "Prova de valor",
        descricao: "Resultado destaca diferenca de preco, ganho potencial e plano de acao.",
        icone: LineChart
      },
      {
        titulo: "Piloto guiado",
        descricao: "CTAs levam para contato, demo Beauty e relatorio executivo.",
        icone: Sparkles
      }
    ],
    planos: [
      { nome: "Beauty Start", preco: "Piloto", detalhe: "primeiro lucro" },
      { nome: "Beauty Pro", preco: "Piloto", detalhe: "estoque + pacotes", recomendado: true },
      { nome: "Beauty Clinic", preco: "Piloto", detalhe: "equipe e multiunidade" }
    ]
  },
  {
    id: "saas-executivo",
    nome: "SaaS Executivo",
    etiqueta: "Operacao",
    subtitulo: "Mais densidade para Admin SaaS, pagamentos, auditoria e multiempresa.",
    promessa: "O AtendePro como cockpit operacional para gerir empresas, assinaturas e saude do negocio.",
    indicadoPara: "Admin SaaS, observabilidade, pagamentos, suporte, empresas e decisao executiva.",
    risco: "Pode parecer frio para capturar profissionais solo no topo do funil Beauty IA.",
    recomendacao: "Excelente para a area logada e Admin; pode conviver com uma landing Beauty mais comercial.",
    icone: Building2,
    tokens: {
      page: "bg-[#f6f7f4] text-[#20251f]",
      hero: "bg-[#ecefe9]",
      surface: "bg-white",
      surfaceAlt: "bg-[#fafbf8]",
      card: "border-[#d9ded5] bg-white",
      border: "border-[#cfd6ca]",
      text: "text-[#20251f]",
      muted: "text-[#5f695c]",
      eyebrow: "text-[#4f6f33]",
      iconBox: "bg-[#e6eedb] text-[#4f6f33]",
      primaryButton: "bg-[#20251f] text-white hover:bg-[#343b31] focus-visible:ring-[#4f6f33]",
      secondaryButton: "border-[#c7d0bd] bg-white text-[#20251f] hover:bg-[#f5f7f1] focus-visible:ring-[#4f6f33]",
      statusGood: "bg-[#e6f3d7] text-[#3f641d]",
      statusWarn: "bg-[#fff1d6] text-[#8a5a00]",
      navActive: "bg-[#4f6f33] text-white border-[#4f6f33]",
      chartA: "bg-[#20251f]",
      chartB: "bg-[#4f6f33]",
      chartC: "bg-[#d49a3a]"
    },
    metricas: [
      { rotulo: "MRR", valor: "R$ 8,4k", detalhe: "sandbox/piloto" },
      { rotulo: "Saude", valor: "OK", detalhe: "pagamentos" },
      { rotulo: "Auditoria", valor: "100%", detalhe: "eventos criticos" }
    ],
    jornadas: [
      {
        titulo: "Cockpit SaaS",
        descricao: "Indicadores compactos, filtros claros e status de operacao em primeiro plano.",
        icone: Activity
      },
      {
        titulo: "Controle financeiro",
        descricao: "Pagamentos, planos e divergencias ganham leitura de gestor.",
        icone: WalletCards
      },
      {
        titulo: "Governanca visivel",
        descricao: "Auditoria, LGPD e ambientes ficam presentes sem bloquear o trabalho.",
        icone: BadgeCheck
      }
    ],
    planos: [
      { nome: "Operator", preco: "R$ 149", detalhe: "gestao essencial" },
      { nome: "Business", preco: "R$ 349", detalhe: "equipe + auditoria", recomendado: true },
      { nome: "Scale", preco: "R$ 699", detalhe: "multiempresa" }
    ]
  }
];
