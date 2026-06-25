"use client";

import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Area,
  AreaChart,
  Bar,
  BarChart as RechartsBarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import {
  AlertTriangle,
  Apple,
  Activity,
  BadgeDollarSign,
  CalendarDays,
  ChevronRight,
  Clock,
  ClipboardList,
  Copy,
  Database,
  FileText,
  Gauge,
  LoaderCircle,
  MessageCircle,
  Plus,
  Pill,
  Save,
  ShoppingBasket,
  Sparkles,
  Stethoscope,
  Target,
  X,
  Users
} from "lucide-react";

import {
  cadastrarPacienteNutriPro,
  cadastrarItemBancoAlimentosNutriPro,
  atualizarConfiguracaoComercialNutriPro,
  consultarComercialNutriPro,
  consultarConfiguracaoComercialNutriPro,
  consultarProntuarioNutriPro,
  consultarBancoAlimentosNutriPro,
  consultarRelatorioGerencialNutriPro,
  consultarVisaoNutriPro,
  consultarListaComprasNutriPro,
  consultarPlanoPublicadoNutriPro,
  caminhoPdfDocumentoNutriPro,
  criarAvaliacaoAntropometricaNutriPro,
  criarCompromissoAgendaNutriPro,
  criarDocumentoProfissionalNutriPro,
  criarLembreteNutriPro,
  criarMaterialEducativoNutriPro,
  criarMetaNutriPro,
  criarPlanoAlimentarNutriPro,
  enviarMensagemNutriPro,
  listarAgendaNutriPro,
  listarAvaliacoesAntropometricasNutriPro,
  listarDiarioAlimentarNutriPro,
  listarDocumentosProfissionaisNutriPro,
  listarEvolucaoNutriPro,
  listarExamesAvancadosNutriPro,
  listarLembretesNutriPro,
  listarMateriaisEducativosNutriPro,
  listarMensagensNutriPro,
  listarMetasNutriPro,
  listarPacientesNutriPro,
  listarPlanosAlimentaresNutriPro,
  publicarPlanoAlimentarNutriPro,
  revisarRegistroDiarioNutriPro,
  type AtualizarConfiguracaoComercialNutriProInput,
  type CompromissoAgendaNutriPro,
  type AtalhoNutriPro,
  type AvaliacaoAntropometricaNutriPro,
  type BancoAlimentosNutriPro,
  type ConfiguracaoComercialNutriPro,
  type CriarAvaliacaoAntropometricaNutriProInput,
  type CriarDocumentoProfissionalNutriProInput,
  type CriarPlanoAlimentarNutriProInput,
  type DocumentoProfissionalNutriPro,
  type EvolucaoNutriPro,
  type ExameAvancadoNutriPro,
  type IndicadorNutriPro,
  type IndicadorComercialNutriPro,
  type ItemBancoAlimentosNutriPro,
  type ListaComprasNutriPro,
  type MaterialEducativoNutriPro,
  type MensagemNutriPro,
  type MetaNutriPro,
  type ObjetivoNutricionalNutriPro,
  type OportunidadeComercialNutriPro,
  type OrigemItemBancoAlimentosNutriPro,
  type PacienteNutriResumo,
  type PrecificacaoComercialNutriPro,
  type TipoItemBancoAlimentosNutriPro,
  type PlanoAlimentarNutriPro,
  type ProntuarioNutriPro,
  type RenovacaoComercialNutriPro,
  type RelatorioGerencialNutriPro,
  type RegistroDiarioNutriPro,
  type SexoBiologicoNutriPro,
  type StatusAgendaNutriPro,
  type TemplateComunicacaoNutriPro,
  type TipoAgendaNutriPro,
  type VisaoComercialNutriPro,
  type VisaoNutriPro
} from "@/features/nutri-pro/api/nutri-pro-client";
import { carregarSessaoAutenticada } from "@/features/auth/lib/auth-storage";
import { cn } from "@/lib/utils";

type NutriProOperacionalViewProps = {
  empresaId: string;
  focoWorkspace?: FocoWorkspaceNutriPro;
  onNavegar?: (secao: FocoWorkspaceNutriPro) => void;
};

type FocoWorkspaceNutriPro =
  | "nutri-inicio"
  | "nutri-agenda"
  | "nutri-pacientes"
  | "nutri-prontuario"
  | "nutri-plano"
  | "nutri-avaliacoes"
  | "nutri-documentos"
  | "nutri-comercial";

type Icone = typeof Apple;

type TomModuloNutri = "emerald" | "sky" | "lime" | "amber";

type FormularioAvaliacaoNutri = {
  pesoKg: string;
  alturaCm: string;
  idade: string;
  sexo: SexoBiologicoNutriPro;
  objetivo: ObjetivoNutricionalNutriPro;
  fatorAtividade: string;
  observacoes: string;
};

type FormularioPacienteNutri = {
  nome: string;
  telefone: string;
  email: string;
  dataNascimento: string;
  observacoes: string;
};

type FormularioAgendaNutri = {
  pacienteId: string;
  data: string;
  horario: string;
  duracaoMinutos: string;
  tipo: TipoAgendaNutriPro;
  sala: string;
  profissionalNome: string;
  observacoes: string;
};
type FormularioBancoAlimentosNutri = {
  tipoItem: TipoItemBancoAlimentosNutriPro;
  nome: string;
  grupo: string;
  categoriaClinica: string;
  unidadeMedida: string;
  quantidadeBase: string;
  energiaKcalBase: string;
  proteinasBase: string;
  carboidratosBase: string;
  lipidiosBase: string;
  fibrasBase: string;
  sodioMgBase: string;
  fonteDados: string;
  marcaFabricante: string;
  orientacaoUso: string;
  observacoes: string;
};

type FormularioPrecificacaoComercialNutri = {
  codigo: string;
  titulo: string;
  precoMinimo: string;
  precoRecomendado: string;
  margemAlvoPercentual: string;
  descricao: string;
};

type FormularioTemplateComercialNutri = {
  codigo: string;
  titulo: string;
  contexto: string;
  texto: string;
  exigeAprovacaoHumana: boolean;
  envioAutomatico: boolean;
};

type FormularioConfiguracaoComercialNutri = {
  diasSemRetornoAlerta: string;
  diasPlanoAntigoAlerta: string;
  ticketRetornoPrevisto: string;
  ticketPacotePrevisto: string;
  precificacoes: FormularioPrecificacaoComercialNutri[];
  templates: FormularioTemplateComercialNutri[];
};

type AbaProntuarioNutriPro = "resumo" | "anamnese" | "avaliacoes" | "plano" | "acompanhamento" | "exames" | "prescricoes" | "documentos" | "historico";

type AbaPlanoNutriPro = "visao" | "portal" | "compras" | "planos" | "refeicoes" | "macros" | "pdf" | "historico" | "banco";

type AbaAvaliacaoNutriPro = "antropometria" | "gasto" | "historico" | "evolucao";

const abasProntuarioNutri: Array<{ id: AbaProntuarioNutriPro; label: string }> = [
  { id: "resumo", label: "Resumo" },
  { id: "anamnese", label: "Anamnese" },
  { id: "avaliacoes", label: "Avaliações" },
  { id: "plano", label: "Plano" },
  { id: "acompanhamento", label: "Acompanhamento" },
  { id: "exames", label: "Exames" },
  { id: "prescricoes", label: "Prescrições" },
  { id: "documentos", label: "Documentos" },
  { id: "historico", label: "Histórico" }
];

const abasPlanoNutri: Array<{ id: AbaPlanoNutriPro; label: string }> = [
  { id: "visao", label: "Visão geral" },
  { id: "portal", label: "Portal/app" },
  { id: "compras", label: "Compras" },
  { id: "banco", label: "Banco" },
  { id: "planos", label: "Planos ativos" },
  { id: "refeicoes", label: "Refeições" },
  { id: "macros", label: "Macros" },
  { id: "pdf", label: "PDF" },
  { id: "historico", label: "Histórico" }
];

const abasAvaliacoesNutri: Array<{ id: AbaAvaliacaoNutriPro; label: string }> = [
  { id: "antropometria", label: "Antropometria" },
  { id: "gasto", label: "Gasto energético" },
  { id: "historico", label: "Histórico" },
  { id: "evolucao", label: "Evolução clínica" }
];

const iconesIndicadores: Record<string, Icone> = {
  pacientes: Users,
  agendaHoje: CalendarDays,
  agenda7Dias: CalendarDays,
  servicos: Stethoscope,
  documentos: FileText,
  precificacao: Gauge,
  alertas: AlertTriangle,
  planos: Apple
};

const iconesAtalhos: Record<string, Icone> = {
  "gasto-energetico": Gauge,
  "exames-laboratoriais": ClipboardList,
  "plano-alimentar": Apple,
  prescricoes: FileText,
  prontuario: Users,
  avaliacao: Stethoscope,
  documentos: FileText
};

const iconesIndicadoresComerciais: Record<string, Icone> = {
  pacientesAtivos: Users,
  semRetorno: CalendarDays,
  pacotesRenovacao: Target,
  adesaoAdministrativa: ClipboardList,
  receitaPrevista: BadgeDollarSign,
  comPlanoAtivo: Apple
};

export function NutriProOperacionalView({ empresaId, focoWorkspace = "nutri-inicio", onNavegar }: NutriProOperacionalViewProps) {
  const [buscaPaciente, setBuscaPaciente] = useState("");
  const [pacienteSelecionadoId, setPacienteSelecionadoId] = useState<string | null>(null);
  const intervaloAgenda = useMemo(() => criarIntervaloAgendaNutri(), []);

  const visaoQuery = useQuery({
    queryKey: ["nutri-pro-visao", empresaId],
    queryFn: () => consultarVisaoNutriPro(empresaId),
    enabled: Boolean(empresaId)
  });

  const pacientesQuery = useQuery({
    queryKey: ["nutri-pro-pacientes", empresaId, buscaPaciente],
    queryFn: () => listarPacientesNutriPro({ empresaId, busca: buscaPaciente }),
    enabled: Boolean(empresaId)
  });

  const agendaQuery = useQuery({
    queryKey: ["nutri-pro-agenda", empresaId, intervaloAgenda.inicio, intervaloAgenda.fim],
    queryFn: () => listarAgendaNutriPro({ empresaId, inicio: intervaloAgenda.inicio, fim: intervaloAgenda.fim }),
    enabled: Boolean(empresaId && ["nutri-inicio", "nutri-agenda"].includes(focoWorkspace))
  });

  const relatorioGerencialQuery = useQuery({
    queryKey: ["nutri-pro-relatorio-gerencial", empresaId],
    queryFn: () => consultarRelatorioGerencialNutriPro({ empresaId }),
    enabled: Boolean(empresaId && focoWorkspace === "nutri-inicio")
  });

  const comercialQuery = useQuery({
    queryKey: ["nutri-pro-comercial", empresaId],
    queryFn: () => consultarComercialNutriPro({ empresaId }),
    enabled: Boolean(empresaId && focoWorkspace === "nutri-inicio")
  });

  const pacientes = pacientesQuery.data?.itens ?? [];

  useEffect(() => {
    if (!pacientes.length) {
      setPacienteSelecionadoId(null);
      return;
    }

    if (!pacienteSelecionadoId || !pacientes.some((paciente) => paciente.id === pacienteSelecionadoId)) {
      setPacienteSelecionadoId(pacientes[0].id);
    }
  }, [pacienteSelecionadoId, pacientes]);

  const indicadoresPrincipais = useMemo(
    () => (visaoQuery.data?.indicadores ?? []).filter((indicador) => ["pacientes", "agendaHoje", "agenda7Dias", "precificacao"].includes(indicador.codigo)),
    [visaoQuery.data]
  );

  const indicadoresApoio = useMemo(
    () => (visaoQuery.data?.indicadores ?? []).filter((indicador) => !["pacientes", "agendaHoje", "agenda7Dias", "precificacao"].includes(indicador.codigo)),
    [visaoQuery.data]
  );

  if (!empresaId) {
    return <EstadoNutriPro titulo="Selecione uma empresa" descricao="Escolha uma empresa para carregar a área operacional do Nutri Pro." />;
  }

  if (visaoQuery.isLoading) {
    return (
      <section className="rounded-lg border border-emerald-200 bg-emerald-50/45 p-4">
        <div className="flex min-h-44 items-center justify-center text-sm font-medium text-emerald-800">
          <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
          Carregando Nutri Pro
        </div>
      </section>
    );
  }

  if (visaoQuery.isError || !visaoQuery.data) {
    return <EstadoNutriPro titulo="Não foi possível carregar o Nutri Pro" descricao="Confira a sessão atual e tente novamente." alerta />;
  }

  const visao = visaoQuery.data;

  if (focoWorkspace === "nutri-agenda") {
    return (
      <TelaAgendaNutriPro
        empresaId={empresaId}
        agenda={agendaQuery.data?.itens ?? []}
        pacientes={pacientes}
        pacienteSelecionadoId={pacienteSelecionadoId}
        carregando={agendaQuery.isLoading}
        onSelecionarPaciente={setPacienteSelecionadoId}
      />
    );
  }

  if (focoWorkspace === "nutri-pacientes") {
    return (
      <TelaPacientesNutriPro
        empresaId={empresaId}
        buscaPaciente={buscaPaciente}
        pacientes={pacientes}
        pacienteSelecionadoId={pacienteSelecionadoId}
        carregando={pacientesQuery.isLoading}
        onBuscar={setBuscaPaciente}
        onSelecionar={setPacienteSelecionadoId}
      />
    );
  }

  if (focoWorkspace === "nutri-prontuario") {
    return <TelaPacienteSelecionadoNutriPro empresaId={empresaId} pacienteId={pacienteSelecionadoId} modo="prontuario" />;
  }

  if (focoWorkspace === "nutri-plano") {
    return <TelaPacienteSelecionadoNutriPro empresaId={empresaId} pacienteId={pacienteSelecionadoId} modo="plano" />;
  }

  if (focoWorkspace === "nutri-avaliacoes") {
    return <TelaPacienteSelecionadoNutriPro empresaId={empresaId} pacienteId={pacienteSelecionadoId} modo="avaliacoes" />;
  }

  if (focoWorkspace === "nutri-documentos") {
    return <TelaPacienteSelecionadoNutriPro empresaId={empresaId} pacienteId={pacienteSelecionadoId} modo="documentos" />;
  }

  if (focoWorkspace === "nutri-comercial") {
    return <TelaComercialNutriPro empresaId={empresaId} />;
  }

  return (
    <TelaInicioNutriPro
      visao={visao}
      indicadoresPrincipais={indicadoresPrincipais}
      indicadoresApoio={indicadoresApoio}
      agenda={agendaQuery.data?.itens ?? []}
      agendaCarregando={agendaQuery.isLoading}
      agendaComErro={agendaQuery.isError}
      pacientes={visao.pacientesRecentes.length ? visao.pacientesRecentes : pacientes}
      pacientesCarregando={pacientesQuery.isLoading}
      pacientesComErro={pacientesQuery.isError}
      relatorioGerencial={relatorioGerencialQuery.data}
      relatorioGerencialCarregando={relatorioGerencialQuery.isLoading}
      relatorioGerencialComErro={relatorioGerencialQuery.isError}
      comercial={comercialQuery.data}
      comercialCarregando={comercialQuery.isLoading}
      comercialComErro={comercialQuery.isError}
      pacienteSelecionadoId={pacienteSelecionadoId}
      onSelecionarPaciente={setPacienteSelecionadoId}
      onNavegar={onNavegar}
    />
  );
}

function TelaInicioNutriPro({
  visao,
  indicadoresPrincipais,
  indicadoresApoio,
  agenda,
  agendaCarregando,
  agendaComErro,
  pacientes,
  pacientesCarregando,
  pacientesComErro,
  relatorioGerencial,
  relatorioGerencialCarregando,
  relatorioGerencialComErro,
  comercial,
  comercialCarregando,
  comercialComErro,
  pacienteSelecionadoId,
  onSelecionarPaciente,
  onNavegar
}: {
  visao: VisaoNutriPro;
  indicadoresPrincipais: IndicadorNutriPro[];
  indicadoresApoio: IndicadorNutriPro[];
  agenda: CompromissoAgendaNutriPro[];
  agendaCarregando: boolean;
  agendaComErro: boolean;
  pacientes: PacienteNutriResumo[];
  pacientesCarregando: boolean;
  pacientesComErro: boolean;
  relatorioGerencial?: RelatorioGerencialNutriPro;
  relatorioGerencialCarregando: boolean;
  relatorioGerencialComErro: boolean;
  comercial?: VisaoComercialNutriPro;
  comercialCarregando: boolean;
  comercialComErro: boolean;
  pacienteSelecionadoId: string | null;
  onSelecionarPaciente: (pacienteId: string) => void;
  onNavegar?: (secao: FocoWorkspaceNutriPro) => void;
}) {
  const indicadoresDashboard = indicadoresPrincipais.length ? [...indicadoresPrincipais, ...indicadoresApoio] : visao.indicadores;
  const metricasExecutivas = useMemo(() => montarMetricasExecutivasNutri(indicadoresDashboard, comercial), [indicadoresDashboard, comercial]);
  const dadosAgenda = useMemo(() => montarDadosAgendaSemanaNutri(agenda), [agenda]);
  const dadosProducao = useMemo(() => montarDadosProducaoNutri(indicadoresDashboard), [indicadoresDashboard]);
  const dadosCarteira = useMemo(() => montarDadosCarteiraNutri(relatorioGerencial, comercial, indicadoresDashboard), [relatorioGerencial, comercial, indicadoresDashboard]);
  const acoesExecutivas = useMemo(() => montarAcoesExecutivasNutri(indicadoresDashboard, comercial), [indicadoresDashboard, comercial]);

  function acionarAtalho(atalho: AtalhoNutriPro) {
    onNavegar?.(resolverSecaoAtalhoNutri(atalho.codigo));
  }

  return (
    <section className="grid min-w-0 gap-4">
      <div className={cn("rounded-lg border border-slate-200 bg-white p-4", classeCardDashboardNutriPremium)}>
        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-emerald-800">Dashboard Nutri Pro</p>
            <h4 className="mt-1 text-xl font-semibold text-card-foreground">Central de comando da {visao.empresaNome}</h4>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
              Veja, em poucos segundos, o que movimenta sua carteira: agenda, adesão, planos ativos, oportunidades comerciais e pontos que pedem atenção.
            </p>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-1">
            <span className={cn("inline-flex items-center gap-2 rounded-md border px-3 py-2 text-xs font-semibold", visao.statusOperacional === "OPERACIONAL" ? "border-emerald-200 bg-emerald-50 text-emerald-900" : "border-amber-200 bg-amber-50 text-amber-900")}>
              <Sparkles className="h-4 w-4" />
              {visao.statusOperacionalRotulo}
            </span>
            <span className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700">
              <Clock className="h-4 w-4" />
              Atualizado em {formatarDataHora(visao.atualizadoEm)}
            </span>
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {metricasExecutivas.map((metrica) => (
          <CardMetricaExecutivaNutri key={metrica.codigo} metrica={metrica} />
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
        <section className="grid gap-4">
          <div className="grid gap-4 2xl:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
            <PainelAgendaSemanaNutri dados={dadosAgenda} carregando={agendaCarregando} comErro={agendaComErro} />
            <PainelCarteiraNutri dados={dadosCarteira} carregando={relatorioGerencialCarregando || comercialCarregando} comErro={relatorioGerencialComErro && comercialComErro} />
          </div>

          <div className="grid gap-4 2xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <PainelProducaoNutri dados={dadosProducao} />
            <section className={cn("rounded-lg border bg-white p-4", classeCardDashboardNutriPremium)}>
              <div className="flex flex-col gap-2 border-b pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-card-foreground">Ações prioritárias</p>
                  <p className="text-sm leading-6 text-muted-foreground">Comece pelas rotinas que mais geram evolução percebida: avaliar, documentar e entregar plano.</p>
                </div>
                <span className="w-fit rounded-md border border-sky-200 bg-sky-50 px-2 py-1 text-xs font-semibold text-sky-800">Atendimento</span>
              </div>
              <div className="mt-4 grid gap-3 lg:grid-cols-3">
                {visao.atalhosPrioritarios.map((atalho) => (
                  <CardAtalhoNutri key={atalho.codigo} atalho={atalho} principal onClick={() => acionarAtalho(atalho)} desabilitado={!onNavegar} />
                ))}
              </div>
            </section>
          </div>

          <div className="grid gap-3 xl:grid-cols-2">
            <GrupoNutri titulo="Indicadores de apoio" itens={indicadoresApoio} />
            <section className={cn("rounded-lg border bg-white p-4", classeCardDashboardNutriPremium)}>
              <div className="mb-3 flex items-start justify-between gap-3 border-b pb-3">
                <div>
                  <p className="text-sm font-semibold text-card-foreground">Próximas evoluções</p>
                  <p className="text-xs text-muted-foreground">Caminhos para aprofundar o cuidado e manter tudo registrado.</p>
                </div>
                <Activity className="h-5 w-5 text-emerald-800" />
              </div>
              <div className="grid gap-2">
                {visao.proximasEvolucoes.slice(0, 3).map((atalho) => (
                  <CardAtalhoNutri key={atalho.codigo} atalho={atalho} onClick={() => acionarAtalho(atalho)} desabilitado={!onNavegar} />
                ))}
              </div>
            </section>
          </div>
        </section>

        <aside className="grid gap-4">
          <section className={cn("rounded-lg border border-sky-100 bg-sky-50/50 p-4", classeCardDashboardNutriPremium)}>
            <div className="mb-3 flex items-start justify-between gap-3 border-b border-sky-100 pb-3">
              <div>
                <p className="text-sm font-semibold text-card-foreground">Prioridade recomendada</p>
                <p className="text-xs text-muted-foreground">Sinais que merecem sua atenção antes da próxima consulta.</p>
              </div>
              <Target className="h-5 w-5 text-sky-800" />
            </div>
            <div className="grid gap-2">
              {acoesExecutivas.map((acao) => (
                <button
                  key={acao.titulo}
                  type="button"
                  onClick={() => onNavegar?.(acao.secao)}
                  disabled={!onNavegar}
                  className={cn("rounded-md border bg-white p-3 text-left shadow-[0_10px_24px_rgba(15,23,42,0.08)] disabled:cursor-not-allowed disabled:opacity-70", classeCardDashboardNutriInterativoSuave, "hover:border-sky-300")}
                >
                  <span className="block text-sm font-semibold text-card-foreground">{acao.titulo}</span>
                  <span className="mt-1 block text-xs leading-5 text-muted-foreground">{acao.descricao}</span>
                </button>
              ))}
            </div>
          </section>

          <section className={cn("rounded-lg border bg-white p-4", classeCardDashboardNutriPremium)}>
            <div className="mb-3 flex items-start justify-between gap-3 border-b pb-3">
              <div>
                <p className="text-sm font-semibold text-card-foreground">Agenda em foco</p>
                <p className="text-xs text-muted-foreground">Compromissos próximos para preparar o atendimento sem improviso.</p>
              </div>
              <CalendarDays className="h-5 w-5 text-sky-800" />
            </div>
            {agendaComErro ? (
              <EstadoListaNutri texto="A agenda não carregou agora. Recarregue a página ou tente novamente em instantes." />
            ) : (
              <ListaAgendaNutri agenda={agenda.slice(0, 4)} carregando={agendaCarregando} vazio="Sua agenda Nutri está livre neste período." compacta />
            )}
          </section>

          <section className={cn("rounded-lg border bg-white p-4", classeCardDashboardNutriPremium)}>
            <div className="mb-3 flex items-start justify-between gap-3 border-b pb-3">
              <div>
                <p className="text-sm font-semibold text-card-foreground">Pacientes em acompanhamento</p>
                <p className="text-xs text-muted-foreground">Acesse rapidamente quem teve atividade recente na carteira.</p>
              </div>
              <Users className="h-5 w-5 text-emerald-800" />
            </div>
            {pacientesComErro ? (
              <EstadoListaNutri texto="Não foi possível carregar a carteira de pacientes agora." />
            ) : pacientesCarregando ? (
              <EstadoCarregandoNutri texto="Carregando pacientes" />
            ) : pacientes.length ? (
              <div className="grid gap-2">
                {pacientes.slice(0, 4).map((paciente) => (
                  <LinhaPacienteNutri
                    key={paciente.id}
                    paciente={paciente}
                    selecionado={paciente.id === pacienteSelecionadoId}
                    onSelecionar={() => onSelecionarPaciente(paciente.id)}
                  />
                ))}
              </div>
            ) : (
              <EstadoListaNutri texto="Nenhum paciente recente encontrado. Cadastre ou atualize um paciente para movimentar a carteira." />
            )}
          </section>

          <PainelPulsoComercialNutri comercial={comercial} carregando={comercialCarregando} comErro={comercialComErro} />
        </aside>
      </div>
    </section>
  );
}

type MetricaExecutivaNutri = {
  codigo: string;
  titulo: string;
  valor: string;
  descricao: string;
  status: string;
  icon: Icone;
};

type DadoAgendaDashboardNutri = {
  dia: string;
  data: string;
  atendimentos: number;
  retornos: number;
};

type DadoGraficoDashboardNutri = {
  nome: string;
  valor: number;
};

type AcaoExecutivaNutri = {
  titulo: string;
  descricao: string;
  secao: FocoWorkspaceNutriPro;
};

const classeCardDashboardNutriPremium = "border-slate-200/80 shadow-[0_18px_44px_rgba(15,23,42,0.12)] ring-1 ring-slate-950/[0.04]";
const classeCardDashboardNutriDestaque = "shadow-[0_20px_52px_rgba(15,118,110,0.16)] ring-1 ring-emerald-950/[0.05]";
const classeCardDashboardNutriInterativo = "transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_26px_70px_rgba(15,23,42,0.18)]";
const classeCardDashboardNutriInterativoSuave = "transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_rgba(15,23,42,0.14)]";

function CardMetricaExecutivaNutri({ metrica }: { metrica: MetricaExecutivaNutri }) {
  const Icon = metrica.icon;

  return (
    <article className={cn("rounded-lg border p-4", classeCardDashboardNutriDestaque, classeCardDashboardNutriInterativo, classeStatusDashboardNutri(metrica.status))}>
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white text-emerald-800 shadow-[0_10px_24px_rgba(15,118,110,0.16)]">
          <Icon className="h-5 w-5" />
        </span>
        <span className="rounded-md border bg-white px-2 py-1 text-xs font-semibold text-muted-foreground shadow-[0_8px_18px_rgba(15,23,42,0.08)]">{rotuloStatus(metrica.status)}</span>
      </div>
      <p className="mt-4 text-sm font-medium text-muted-foreground">{metrica.titulo}</p>
      <p className="mt-1 text-2xl font-semibold text-card-foreground">{metrica.valor}</p>
      <p className="mt-2 text-xs leading-5 text-muted-foreground">{metrica.descricao}</p>
    </article>
  );
}

function PainelAgendaSemanaNutri({
  dados,
  carregando,
  comErro
}: {
  dados: DadoAgendaDashboardNutri[];
  carregando: boolean;
  comErro: boolean;
}) {
  const total = dados.reduce((soma, item) => soma + item.atendimentos + item.retornos, 0);

  return (
    <section className={cn("rounded-lg border bg-white p-4", classeCardDashboardNutriPremium)}>
      <div className="mb-3 flex flex-col gap-2 border-b pb-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-card-foreground">Ritmo da agenda nos próximos 7 dias</p>
          <p className="text-xs text-muted-foreground">Antecipe dias cheios, retornos e janelas livres para organizar melhor a semana.</p>
        </div>
        <span className="w-fit rounded-md border bg-background px-2 py-1 text-xs font-semibold text-muted-foreground">{formatarNumero(total)} eventos</span>
      </div>
      {carregando ? (
        <EstadoCarregandoNutri texto="Carregando agenda" />
      ) : comErro ? (
        <EstadoListaNutri texto="A agenda não carregou dados suficientes para montar este gráfico." />
      ) : total === 0 ? (
        <EstadoListaNutri texto="Sem compromissos nos próximos dias. Boa hora para reativar retornos ou abrir horários estratégicos." />
      ) : (
        <ResponsiveContainer width="100%" height={230}>
          <AreaChart data={dados} margin={{ left: -18, right: 10, top: 8, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="dia" tick={{ fontSize: 11 }} interval={0} />
            <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
            <Tooltip
              formatter={(value, name) => [formatarNumero(Number(value)), rotuloGraficoAgendaNutri(String(name))]}
              labelFormatter={(label) => `Dia ${label}`}
            />
            <Area type="monotone" dataKey="atendimentos" stroke="#0f766e" fill="#ccfbf1" strokeWidth={2} />
            <Area type="monotone" dataKey="retornos" stroke="#0284c7" fill="#dbeafe" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      )}
    </section>
  );
}

function PainelCarteiraNutri({
  dados,
  carregando,
  comErro
}: {
  dados: DadoGraficoDashboardNutri[];
  carregando: boolean;
  comErro: boolean;
}) {
  return (
    <section className={cn("rounded-lg border bg-white p-4", classeCardDashboardNutriPremium)}>
      <div className="mb-3 flex flex-col gap-2 border-b pb-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-card-foreground">Carteira e continuidade</p>
          <p className="text-xs text-muted-foreground">Entenda quem já está em acompanhamento e onde ainda existe espaço para evoluir adesão.</p>
        </div>
        <span className="w-fit rounded-md border bg-background px-2 py-1 text-xs font-semibold text-muted-foreground">Gestão</span>
      </div>
      {carregando ? (
        <EstadoCarregandoNutri texto="Carregando carteira" />
      ) : comErro && !dados.length ? (
        <EstadoListaNutri texto="O relatório gerencial não carregou agora. Os demais indicadores continuam disponíveis." />
      ) : !dados.length ? (
        <EstadoListaNutri texto="Ainda não há histórico suficiente para medir continuidade da carteira." />
      ) : (
        <ResponsiveContainer width="100%" height={230}>
          <RechartsBarChart data={dados} margin={{ left: -18, right: 8, top: 8, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="nome" tick={{ fontSize: 11 }} interval={0} />
            <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
            <Tooltip formatter={(value) => [formatarNumero(Number(value)), "Total"]} />
            <Bar dataKey="valor" fill="#0f766e" radius={[4, 4, 0, 0]} />
          </RechartsBarChart>
        </ResponsiveContainer>
      )}
    </section>
  );
}

function PainelProducaoNutri({ dados }: { dados: DadoGraficoDashboardNutri[] }) {
  return (
    <section className={cn("rounded-lg border bg-white p-4", classeCardDashboardNutriPremium)}>
      <div className="mb-3 flex flex-col gap-2 border-b pb-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-card-foreground">Produção registrada</p>
          <p className="text-xs text-muted-foreground">Acompanhe entregas que comprovam valor: planos, avaliações, exames, documentos e preços.</p>
        </div>
        <span className="w-fit rounded-md border bg-background px-2 py-1 text-xs font-semibold text-muted-foreground">Operação</span>
      </div>
      {!dados.length ? (
        <EstadoListaNutri texto="Registre planos, avaliações ou documentos para visualizar a produção da operação Nutri." />
      ) : (
        <ResponsiveContainer width="100%" height={230}>
          <RechartsBarChart data={dados} margin={{ left: -18, right: 8, top: 8, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="nome" tick={{ fontSize: 11 }} interval={0} />
            <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
            <Tooltip formatter={(value) => [formatarNumero(Number(value)), "Total"]} />
            <Bar dataKey="valor" fill="#d97706" radius={[4, 4, 0, 0]} />
          </RechartsBarChart>
        </ResponsiveContainer>
      )}
    </section>
  );
}

function PainelPulsoComercialNutri({
  comercial,
  carregando,
  comErro
}: {
  comercial?: VisaoComercialNutriPro;
  carregando: boolean;
  comErro: boolean;
}) {
  return (
    <section className={cn("rounded-lg border bg-white p-4", classeCardDashboardNutriPremium)}>
      <div className="mb-3 flex items-start justify-between gap-3 border-b pb-3">
        <div>
          <p className="text-sm font-semibold text-card-foreground">Pulso comercial da carteira</p>
          <p className="text-xs text-muted-foreground">Veja oportunidades de retorno, renovação e receita sem perder o controle humano.</p>
        </div>
        <BadgeDollarSign className="h-5 w-5 text-emerald-800" />
      </div>
      {carregando ? (
        <EstadoCarregandoNutri texto="Carregando comercial" />
      ) : comErro || !comercial ? (
        <EstadoListaNutri texto="A visão comercial não carregou agora. Você ainda pode operar agenda, pacientes e planos normalmente." />
      ) : (
        <div className="grid gap-2">
          {comercial.indicadores.slice(0, 4).map((indicador) => {
            const Icon = iconesIndicadoresComerciais[indicador.codigo] ?? Sparkles;
            return (
              <div key={indicador.codigo} className={cn("rounded-md border p-3 shadow-[0_10px_24px_rgba(15,23,42,0.08)]", classeStatusComercialNutri(indicador.status))}>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-card-foreground">{indicador.titulo}</p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">{indicador.descricao}</p>
                  </div>
                  <Icon className="h-4 w-4 shrink-0 text-emerald-800" />
                </div>
                <p className="mt-2 text-lg font-semibold text-card-foreground">{formatarValorComercialNutri(indicador.valor, indicador.unidade)}</p>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

function EstadoListaNutri({ texto }: { texto: string }) {
  return <div className="rounded-md border bg-background p-4 text-sm leading-6 text-muted-foreground">{texto}</div>;
}

function CabecalhoModuloNutri({
  icon: Icon,
  eyebrow,
  titulo,
  descricao,
  badge,
  tone = "emerald",
  acao
}: {
  icon: Icone;
  eyebrow: string;
  titulo: string;
  descricao: string;
  badge: string;
  tone?: TomModuloNutri;
  acao?: ReactNode;
}) {
  const estilos: Record<TomModuloNutri, { container: string; icon: string; eyebrow: string; badge: string }> = {
    emerald: {
      container: "border-emerald-200 bg-emerald-50/55",
      icon: "bg-white text-emerald-800",
      eyebrow: "text-emerald-900",
      badge: "border-emerald-200 bg-white text-emerald-900"
    },
    sky: {
      container: "border-sky-200 bg-sky-50/60",
      icon: "bg-white text-sky-800",
      eyebrow: "text-sky-900",
      badge: "border-sky-200 bg-white text-sky-900"
    },
    lime: {
      container: "border-lime-200 bg-lime-50/65",
      icon: "bg-white text-lime-800",
      eyebrow: "text-lime-900",
      badge: "border-lime-200 bg-white text-lime-900"
    },
    amber: {
      container: "border-amber-200 bg-amber-50/65",
      icon: "bg-white text-amber-800",
      eyebrow: "text-amber-900",
      badge: "border-amber-200 bg-white text-amber-900"
    }
  };
  const estilo = estilos[tone];

  return (
    <section className={cn("min-w-0 overflow-hidden rounded-lg border p-4 shadow-sm", estilo.container)}>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex min-w-0 gap-3">
          <span className={cn("flex h-11 w-11 shrink-0 items-center justify-center rounded-md", estilo.icon)}>
            <Icon className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className={cn("text-sm font-semibold", estilo.eyebrow)}>{eyebrow}</p>
            <h4 className="mt-1 text-xl font-semibold text-card-foreground">{titulo}</h4>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">{descricao}</p>
          </div>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <span className={cn("inline-flex w-fit items-center rounded-md border px-3 py-2 text-xs font-semibold", estilo.badge)}>
            {badge}
          </span>
          {acao}
        </div>
      </div>
    </section>
  );
}

function TelaComercialNutriPro({ empresaId }: { empresaId: string }) {
  const queryClient = useQueryClient();
  const [formularioConfiguracao, setFormularioConfiguracao] = useState<FormularioConfiguracaoComercialNutri>(() => criarFormularioConfiguracaoComercialNutri());
  const [mensagemConfiguracao, setMensagemConfiguracao] = useState<string | null>(null);
  const [erroConfiguracao, setErroConfiguracao] = useState<string | null>(null);

  const comercialQuery = useQuery({
    queryKey: ["nutri-pro-comercial", empresaId],
    queryFn: () => consultarComercialNutriPro({ empresaId }),
    enabled: Boolean(empresaId)
  });

  const configuracaoQuery = useQuery({
    queryKey: ["nutri-pro-comercial-configuracao", empresaId],
    queryFn: () => consultarConfiguracaoComercialNutriPro({ empresaId }),
    enabled: Boolean(empresaId)
  });

  useEffect(() => {
    if (configuracaoQuery.data) {
      setFormularioConfiguracao(criarFormularioConfiguracaoComercialNutri(configuracaoQuery.data));
      setErroConfiguracao(null);
    }
  }, [configuracaoQuery.data]);

  const atualizarConfiguracaoMutation = useMutation({
    mutationFn: (dados: AtualizarConfiguracaoComercialNutriProInput) =>
      atualizarConfiguracaoComercialNutriPro({
        empresaId,
        dados
      }),
    onSuccess: () => {
      setMensagemConfiguracao("Configuração comercial salva para esta empresa.");
      setErroConfiguracao(null);
      void queryClient.invalidateQueries({ queryKey: ["nutri-pro-comercial", empresaId] });
      void queryClient.invalidateQueries({ queryKey: ["nutri-pro-comercial-configuracao", empresaId] });
    },
    onError: () => {
      setErroConfiguracao("Não foi possível salvar a configuração. Revise os campos e tente novamente.");
    }
  });

  function atualizarCampoConfiguracao(campo: keyof Omit<FormularioConfiguracaoComercialNutri, "precificacoes" | "templates">, valor: string) {
    setFormularioConfiguracao((estadoAtual) => ({
      ...estadoAtual,
      [campo]: valor
    }));
  }

  function atualizarPrecificacaoConfiguracao(indice: number, campo: keyof FormularioPrecificacaoComercialNutri, valor: string) {
    setFormularioConfiguracao((estadoAtual) => ({
      ...estadoAtual,
      precificacoes: estadoAtual.precificacoes.map((precificacao, indiceAtual) =>
        indiceAtual === indice ? { ...precificacao, [campo]: valor } : precificacao
      )
    }));
  }

  function atualizarTemplateConfiguracao(indice: number, campo: keyof Omit<FormularioTemplateComercialNutri, "exigeAprovacaoHumana" | "envioAutomatico">, valor: string) {
    setFormularioConfiguracao((estadoAtual) => ({
      ...estadoAtual,
      templates: estadoAtual.templates.map((template, indiceAtual) =>
        indiceAtual === indice ? { ...template, [campo]: valor } : template
      )
    }));
  }

  function salvarConfiguracao(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMensagemConfiguracao(null);
    setErroConfiguracao(null);

    try {
      atualizarConfiguracaoMutation.mutate(montarConfiguracaoComercialNutri(formularioConfiguracao));
    } catch (error) {
      setErroConfiguracao(error instanceof Error ? error.message : "Configuração comercial inválida.");
    }
  }

  if (comercialQuery.isLoading) {
    return <EstadoCarregandoNutri texto="Carregando Nutri Comercial" />;
  }

  if (comercialQuery.isError || !comercialQuery.data) {
    return <EstadoNutriPro titulo="Não foi possível carregar o Nutri Comercial" descricao="Confira sua sessão e tente novamente. A carteira comercial precisa dos dados da empresa ativa." alerta />;
  }

  const comercial = comercialQuery.data;
  const receitaPrevista = comercial.indicadores.find((indicador) => indicador.codigo === "receitaPrevista");

  return (
    <section className="grid min-w-0 gap-4">
      <CabecalhoModuloNutri
        icon={BadgeDollarSign}
        eyebrow="Nutri Comercial"
        titulo="Receita, retorno e renovação sob controle"
        descricao="Acompanhe oportunidades da carteira, revise preços por empresa e prepare mensagens comerciais com aprovação humana antes de qualquer contato."
        badge="Sem envio automático"
        tone="emerald"
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {comercial.indicadores.map((indicador) => (
          <CardIndicadorComercialNutri key={indicador.codigo} indicador={indicador} />
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
        <section className="grid gap-4">
          <EditorConfiguracaoComercialNutri
            formulario={formularioConfiguracao}
            carregando={configuracaoQuery.isLoading}
            erroCarregamento={configuracaoQuery.isError}
            salvando={atualizarConfiguracaoMutation.isPending}
            mensagem={mensagemConfiguracao}
            erro={erroConfiguracao}
            receitaPrevista={receitaPrevista}
            onSalvar={salvarConfiguracao}
            onAlterarCampo={atualizarCampoConfiguracao}
            onAlterarPrecificacao={atualizarPrecificacaoConfiguracao}
            onAlterarTemplate={atualizarTemplateConfiguracao}
          />

          <div className="rounded-lg border bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-2 border-b pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-card-foreground">Oportunidades comerciais</p>
                <p className="text-sm leading-6 text-muted-foreground">Sinais operacionais para retorno, adesão e continuidade com decisão profissional.</p>
              </div>
              <span className="w-fit rounded-md border bg-background px-2 py-1 text-xs font-semibold text-muted-foreground">
                {comercial.oportunidades.length} sinais
              </span>
            </div>
            <div className="mt-4 grid gap-3">
              {comercial.oportunidades.length ? (
                comercial.oportunidades.map((oportunidade) => (
                  <LinhaOportunidadeComercialNutri key={`${oportunidade.tipo}-${oportunidade.pacienteId}`} oportunidade={oportunidade} />
                ))
              ) : (
                <div className="rounded-md border bg-background p-4 text-sm leading-6 text-muted-foreground">Nenhuma oportunidade crítica agora. A carteira está sem alerta comercial prioritário para esta visão.</div>
              )}
            </div>
          </div>

          <div className="rounded-lg border bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-2 border-b pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-card-foreground">Calculadora administrativa de preço</p>
                <p className="text-sm leading-6 text-muted-foreground">Valores de referência para vender acompanhamento sem promessa clínica automatizada.</p>
              </div>
              {receitaPrevista ? <span className="w-fit rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-900">{formatarValorComercialNutri(receitaPrevista.valor, receitaPrevista.unidade)}</span> : null}
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {comercial.precificacoes.map((precificacao) => (
                <CardPrecificacaoComercialNutri key={precificacao.codigo} precificacao={precificacao} />
              ))}
            </div>
          </div>
        </section>

        <aside className="grid gap-4">
          <section className="rounded-lg border bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-start justify-between gap-3 border-b pb-3">
              <div>
                <p className="text-sm font-semibold text-card-foreground">Renovações</p>
                <p className="text-xs text-muted-foreground">Planos ativos que pedem acompanhamento comercial.</p>
              </div>
              <Target className="h-5 w-5 text-emerald-800" />
            </div>
            <div className="grid gap-2">
              {comercial.renovacoes.length ? (
                comercial.renovacoes.map((renovacao) => <LinhaRenovacaoComercialNutri key={renovacao.planoId} renovacao={renovacao} />)
              ) : (
                <p className="rounded-md border bg-background p-3 text-sm leading-6 text-muted-foreground">Nenhum plano ativo em renovação agora. Quando houver sinal de continuidade, ele aparecerá aqui.</p>
              )}
            </div>
          </section>

          <section className="rounded-lg border bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-start justify-between gap-3 border-b pb-3">
              <div>
                <p className="text-sm font-semibold text-card-foreground">Templates WhatsApp</p>
                <p className="text-xs text-muted-foreground">Mensagens prontas para copiar, revisar e aprovar antes do envio.</p>
              </div>
              <MessageCircle className="h-5 w-5 text-emerald-800" />
            </div>
            <div className="grid gap-3">
              {comercial.templates.map((template) => (
                <CardTemplateComercialNutri key={template.codigo} template={template} />
              ))}
            </div>
          </section>
        </aside>
      </div>
    </section>
  );
}

function EditorConfiguracaoComercialNutri({
  formulario,
  carregando,
  erroCarregamento,
  salvando,
  mensagem,
  erro,
  receitaPrevista,
  onSalvar,
  onAlterarCampo,
  onAlterarPrecificacao,
  onAlterarTemplate
}: {
  formulario: FormularioConfiguracaoComercialNutri;
  carregando: boolean;
  erroCarregamento: boolean;
  salvando: boolean;
  mensagem: string | null;
  erro: string | null;
  receitaPrevista?: IndicadorComercialNutriPro;
  onSalvar: (event: FormEvent<HTMLFormElement>) => void;
  onAlterarCampo: (campo: keyof Omit<FormularioConfiguracaoComercialNutri, "precificacoes" | "templates">, valor: string) => void;
  onAlterarPrecificacao: (indice: number, campo: keyof FormularioPrecificacaoComercialNutri, valor: string) => void;
  onAlterarTemplate: (indice: number, campo: keyof Omit<FormularioTemplateComercialNutri, "exigeAprovacaoHumana" | "envioAutomatico">, valor: string) => void;
}) {
  if (carregando) {
    return <EstadoCarregandoNutri texto="Carregando configuração comercial" />;
  }

  if (erroCarregamento) {
    return <EstadoNutriPro titulo="Não foi possível carregar a configuração comercial" descricao="A visão comercial continua disponível, mas a edição precisa da API de configuração por empresa." alerta />;
  }

  return (
    <form onSubmit={onSalvar} className="rounded-lg border bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 border-b pb-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-card-foreground">Configuração comercial por empresa</p>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">Edite regras de retorno, tickets previstos, preços e mensagens comerciais mantendo aprovação humana e rastreabilidade.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {receitaPrevista ? (
            <span className="w-fit rounded-md border border-emerald-200 bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-900">
              {formatarValorComercialNutri(receitaPrevista.valor, receitaPrevista.unidade)}
            </span>
          ) : null}
          <button
            type="submit"
            disabled={salvando}
            className="inline-flex h-9 items-center justify-center gap-2 rounded-md bg-emerald-800 px-3 text-xs font-semibold text-white transition-colors hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {salvando ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Salvar configuração
          </button>
        </div>
      </div>

      {mensagem ? <p className="mt-3 rounded-md border border-emerald-200 bg-emerald-50 p-3 text-sm font-medium text-emerald-900">{mensagem}</p> : null}
      {erro ? <p className="mt-3 rounded-md border border-rose-200 bg-rose-50 p-3 text-sm font-medium text-rose-900">{erro}</p> : null}

      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <CampoConfiguracaoComercialNutri
          label="Dias sem retorno"
          value={formulario.diasSemRetornoAlerta}
          inputMode="numeric"
          onChange={(valor) => onAlterarCampo("diasSemRetornoAlerta", valor)}
        />
        <CampoConfiguracaoComercialNutri
          label="Dias plano antigo"
          value={formulario.diasPlanoAntigoAlerta}
          inputMode="numeric"
          onChange={(valor) => onAlterarCampo("diasPlanoAntigoAlerta", valor)}
        />
        <CampoConfiguracaoComercialNutri
          label="Ticket retorno"
          value={formulario.ticketRetornoPrevisto}
          inputMode="decimal"
          onChange={(valor) => onAlterarCampo("ticketRetornoPrevisto", valor)}
        />
        <CampoConfiguracaoComercialNutri
          label="Ticket pacote"
          value={formulario.ticketPacotePrevisto}
          inputMode="decimal"
          onChange={(valor) => onAlterarCampo("ticketPacotePrevisto", valor)}
        />
      </div>

      <div className="mt-5 grid gap-4 2xl:grid-cols-[minmax(0,1fr)_minmax(360px,440px)]">
        <section className="min-w-0">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-card-foreground">Precificação editável</p>
            <span className="rounded-md border bg-background px-2 py-1 text-xs font-semibold text-muted-foreground">{formulario.precificacoes.length} ofertas</span>
          </div>
          <div className="mt-3 grid gap-3 lg:grid-cols-2">
            {formulario.precificacoes.map((precificacao, indice) => (
              <article key={precificacao.codigo} className="min-w-0 rounded-md border bg-background p-3">
                <CampoConfiguracaoComercialNutri label="Titulo" value={precificacao.titulo} onChange={(valor) => onAlterarPrecificacao(indice, "titulo", valor)} />
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  <CampoConfiguracaoComercialNutri label="Minimo" value={precificacao.precoMinimo} inputMode="decimal" onChange={(valor) => onAlterarPrecificacao(indice, "precoMinimo", valor)} />
                  <CampoConfiguracaoComercialNutri label="Recomendado" value={precificacao.precoRecomendado} inputMode="decimal" onChange={(valor) => onAlterarPrecificacao(indice, "precoRecomendado", valor)} />
                  <CampoConfiguracaoComercialNutri label="Margem %" value={precificacao.margemAlvoPercentual} inputMode="decimal" onChange={(valor) => onAlterarPrecificacao(indice, "margemAlvoPercentual", valor)} />
                </div>
                <label className="mt-3 grid gap-1 text-xs font-semibold text-muted-foreground">
                  Descricao
                  <textarea
                    value={precificacao.descricao}
                    onChange={(event) => onAlterarPrecificacao(indice, "descricao", event.target.value)}
                    rows={3}
                    className="min-h-20 w-full resize-y rounded-md border bg-white px-3 py-2 text-sm font-normal leading-5 text-card-foreground outline-none transition-colors focus:border-emerald-500"
                  />
                </label>
              </article>
            ))}
          </div>
        </section>

        <section className="min-w-0">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-card-foreground">Templates aprovados</p>
            <span className="rounded-md border bg-background px-2 py-1 text-xs font-semibold text-muted-foreground">Sem envio automático</span>
          </div>
          <div className="mt-3 grid gap-3">
            {formulario.templates.map((template, indice) => (
              <article key={template.codigo} className="min-w-0 rounded-md border bg-background p-3">
                <div className="grid gap-2 sm:grid-cols-2">
                  <CampoConfiguracaoComercialNutri label="Titulo" value={template.titulo} onChange={(valor) => onAlterarTemplate(indice, "titulo", valor)} />
                  <CampoConfiguracaoComercialNutri label="Contexto" value={template.contexto} onChange={(valor) => onAlterarTemplate(indice, "contexto", valor)} />
                </div>
                <label className="mt-3 grid gap-1 text-xs font-semibold text-muted-foreground">
                  Texto
                  <textarea
                    value={template.texto}
                    onChange={(event) => onAlterarTemplate(indice, "texto", event.target.value)}
                    rows={4}
                    className="min-h-28 w-full resize-y rounded-md border bg-white px-3 py-2 text-sm font-normal leading-5 text-card-foreground outline-none transition-colors focus:border-emerald-500"
                  />
                </label>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-md border bg-white px-2 py-1 text-xs font-semibold text-muted-foreground">Aprovação humana</span>
                  <span className="rounded-md border bg-white px-2 py-1 text-xs font-semibold text-muted-foreground">Envio automático bloqueado</span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </form>
  );
}

function CampoConfiguracaoComercialNutri({
  label,
  value,
  inputMode = "text",
  onChange
}: {
  label: string;
  value: string;
  inputMode?: "text" | "numeric" | "decimal";
  onChange: (valor: string) => void;
}) {
  return (
    <label className="grid min-w-0 gap-1 text-xs font-semibold text-muted-foreground">
      {label}
      <input
        value={value}
        inputMode={inputMode}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 min-w-0 rounded-md border bg-white px-3 text-sm font-normal text-card-foreground outline-none transition-colors focus:border-emerald-500"
      />
    </label>
  );
}

function TelaAgendaNutriPro({
  empresaId,
  agenda,
  pacientes,
  pacienteSelecionadoId,
  carregando,
  onSelecionarPaciente
}: {
  empresaId: string;
  agenda: CompromissoAgendaNutriPro[];
  pacientes: PacienteNutriResumo[];
  pacienteSelecionadoId: string | null;
  carregando: boolean;
  onSelecionarPaciente: (pacienteId: string) => void;
}) {
  const queryClient = useQueryClient();
  const sessao = carregarSessaoAutenticada();
  const profissionalNomePadrao = sessao?.usuario.nome ?? "Profissional Nutri";
  const profissionalId = sessao?.usuario.id ?? null;
  const [buscaAgenda, setBuscaAgenda] = useState("");
  const [statusAgenda, setStatusAgenda] = useState<StatusAgendaNutriPro | "TODOS">("TODOS");
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [mensagemAgenda, setMensagemAgenda] = useState<string | null>(null);
  const [formulario, setFormulario] = useState<FormularioAgendaNutri>(() =>
    criarFormularioAgendaNutri(pacienteSelecionadoId ?? pacientes[0]?.id ?? "", profissionalNomePadrao)
  );
  const agendaFiltrada = filtrarAgendaNutri(agenda, buscaAgenda, statusAgenda);
  const compromissosHoje = agenda.filter((compromisso) => ehMesmoDia(new Date(compromisso.inicio), new Date())).length;

  useEffect(() => {
    setFormulario((estadoAtual) => ({
      ...estadoAtual,
      pacienteId: estadoAtual.pacienteId || pacienteSelecionadoId || pacientes[0]?.id || "",
      profissionalNome: estadoAtual.profissionalNome || profissionalNomePadrao
    }));
  }, [pacienteSelecionadoId, pacientes, profissionalNomePadrao]);

  const criarAgendaMutation = useMutation({
    mutationFn: () => {
      const intervalo = calcularIntervaloAgendaNutri(formulario.data, formulario.horario, formulario.duracaoMinutos);

      return criarCompromissoAgendaNutriPro({
        empresaId,
        clientePacienteId: formulario.pacienteId,
        profissionalId,
        profissionalNome: formulario.profissionalNome.trim() || profissionalNomePadrao,
        sala: formulario.sala.trim() || null,
        tipo: formulario.tipo,
        inicio: intervalo.inicio,
        fim: intervalo.fim,
        observacoes: formulario.observacoes.trim() || null
      });
    },
    onSuccess: (compromisso) => {
      setMensagemAgenda("Agendamento criado com sucesso.");
      setMostrarFormulario(false);
      if (compromisso.clientePacienteId) {
        onSelecionarPaciente(compromisso.clientePacienteId);
        queryClient.invalidateQueries({ queryKey: ["nutri-pro-prontuario", empresaId, compromisso.clientePacienteId] });
      }
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-agenda", empresaId] });
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-visao", empresaId] });
      setFormulario(criarFormularioAgendaNutri(compromisso.clientePacienteId ?? pacienteSelecionadoId ?? pacientes[0]?.id ?? "", profissionalNomePadrao));
    },
    onError: (error) => {
      setMensagemAgenda(error instanceof Error ? error.message : "Não foi possível criar o agendamento.");
    }
  });

  function salvarAgendamentoNutri() {
    setMensagemAgenda(null);
    if (!formulario.pacienteId) {
      setMensagemAgenda("Selecione ou cadastre um paciente antes de criar o agendamento.");
      return;
    }
    if (!formulario.data || !formulario.horario) {
      setMensagemAgenda("Informe data e horário para criar o agendamento.");
      return;
    }
    criarAgendaMutation.mutate();
  }

  function enviarFormularioAgenda(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    salvarAgendamentoNutri();
  }

  return (
    <section className="grid min-w-0 gap-4">
      <CabecalhoModuloNutri
        icon={CalendarDays}
        eyebrow="Agenda Nutri"
        titulo="Compromissos preparados para atender sem improviso"
        descricao="Filtre a semana, encontre retornos rapidamente e crie novos agendamentos mantendo paciente, sala, tipo e contexto no mesmo fluxo."
        badge={`${formatarNumero(agenda.length)} compromissos no periodo`}
        tone="sky"
      />
      <div className="grid gap-3 md:grid-cols-3">
        <ResumoAgendaNutri icon={CalendarDays} label="Hoje" value={compromissosHoje} description="Atendimentos que merecem preparo antes da consulta." />
        <ResumoAgendaNutri icon={Clock} label="Próximos 7 dias" value={agenda.length} description="Capacidade da semana para consultas, retornos e avaliações." />
        <ResumoAgendaNutri icon={Activity} label="Visão filtrada" value={agendaFiltrada.length} description="Resultado atual da busca e do status selecionado." />
      </div>

      <section className="rounded-lg border bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 border-b pb-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-emerald-800">Agenda nutricional</p>
            <h4 className="mt-1 text-xl font-semibold text-card-foreground">Atendimentos, retornos e avaliações</h4>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">Use a agenda para organizar o próximo contato do paciente sem abrir prontuário, plano ou documentos ao mesmo tempo.</p>
          </div>
          <div className="grid gap-2 sm:grid-cols-[minmax(220px,1fr)_180px] lg:min-w-[560px]">
            <label className="grid gap-1 text-sm font-medium text-card-foreground">
              Busca
              <input
                value={buscaAgenda}
                onChange={(event) => setBuscaAgenda(event.target.value)}
                className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
                placeholder="Busque por profissional, sala ou observação"
              />
            </label>
            <label className="grid gap-1 text-sm font-medium text-card-foreground">
              Status
              <select
                value={statusAgenda}
                onChange={(event) => setStatusAgenda(event.target.value as StatusAgendaNutriPro | "TODOS")}
                className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
              >
                <option value="TODOS">Todos</option>
                <option value="AGENDADO">Agendado</option>
                <option value="CONFIRMADO">Confirmado</option>
                <option value="REALIZADO">Realizado</option>
                <option value="CANCELADO">Cancelado</option>
                <option value="FALTOU">Faltou</option>
                <option value="REMARCADO">Remarcado</option>
              </select>
            </label>
            <button
              type="button"
              onClick={() => {
                setMensagemAgenda(null);
                setMostrarFormulario((valorAtual) => !valorAtual);
              }}
              className="inline-flex h-10 items-center justify-center gap-2 self-end rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:col-span-2"
            >
              {mostrarFormulario ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {mostrarFormulario ? "Fechar formulário" : "Novo compromisso"}
            </button>
          </div>
        </div>

        {mensagemAgenda ? (
          <div className="mt-4 rounded-md border border-sky-200 bg-sky-50 px-3 py-2 text-sm leading-6 text-sky-900">{mensagemAgenda}</div>
        ) : null}

        {mostrarFormulario ? (
          <form onSubmit={enviarFormularioAgenda} className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50/45 p-4">
            <div className="flex flex-col gap-2 border-b border-emerald-100 pb-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-emerald-900">Novo agendamento</p>
                <p className="mt-1 text-xs leading-5 text-emerald-950/70">Registre o compromisso com dados suficientes para a equipe entender quem vem, por que vem e onde será atendido.</p>
              </div>
              <span className="w-fit rounded-md border border-emerald-200 bg-white px-2 py-1 text-xs font-semibold text-emerald-800">Agenda comum</span>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              <label className="grid gap-1 text-sm font-medium text-card-foreground md:col-span-2">
                Paciente
                <select
                  value={formulario.pacienteId}
                  onChange={(event) => {
                    setFormulario((estadoAtual) => ({ ...estadoAtual, pacienteId: event.target.value }));
                    if (event.target.value) {
                      onSelecionarPaciente(event.target.value);
                    }
                  }}
                  className="h-10 rounded-md border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
                  required
                >
                  <option value="">Selecione um paciente</option>
                  {pacientes.map((paciente) => (
                    <option key={paciente.id} value={paciente.id}>{paciente.nome}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1 text-sm font-medium text-card-foreground">
                Tipo
                <select
                  value={formulario.tipo}
                  onChange={(event) => setFormulario((estadoAtual) => ({ ...estadoAtual, tipo: event.target.value as TipoAgendaNutriPro }))}
                  className="h-10 rounded-md border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
                >
                  <option value="ATENDIMENTO">Atendimento</option>
                  <option value="RETORNO">Retorno</option>
                  <option value="AVALIACAO">Avaliação</option>
                  <option value="OUTRO">Outro</option>
                </select>
              </label>
              <label className="grid gap-1 text-sm font-medium text-card-foreground">
                Duração
                <input
                  value={formulario.duracaoMinutos}
                  onChange={(event) => setFormulario((estadoAtual) => ({ ...estadoAtual, duracaoMinutos: event.target.value }))}
                  type="number"
                  min="15"
                  step="15"
                  className="h-10 rounded-md border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
                />
              </label>
              <label className="grid gap-1 text-sm font-medium text-card-foreground">
                Data
                <input
                  value={formulario.data}
                  onChange={(event) => setFormulario((estadoAtual) => ({ ...estadoAtual, data: event.target.value }))}
                  type="date"
                  className="h-10 rounded-md border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
                  required
                />
              </label>
              <label className="grid gap-1 text-sm font-medium text-card-foreground">
                Horário
                <input
                  value={formulario.horario}
                  onChange={(event) => setFormulario((estadoAtual) => ({ ...estadoAtual, horario: event.target.value }))}
                  type="time"
                  className="h-10 rounded-md border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
                  required
                />
              </label>
              <label className="grid gap-1 text-sm font-medium text-card-foreground">
                Sala
                <input
                  value={formulario.sala}
                  onChange={(event) => setFormulario((estadoAtual) => ({ ...estadoAtual, sala: event.target.value }))}
                  className="h-10 rounded-md border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
                  placeholder="Consultório Nutri 1"
                />
              </label>
              <label className="grid gap-1 text-sm font-medium text-card-foreground">
                Profissional
                <input
                  value={formulario.profissionalNome}
                  onChange={(event) => setFormulario((estadoAtual) => ({ ...estadoAtual, profissionalNome: event.target.value }))}
                  className="h-10 rounded-md border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
                  placeholder="Nome do profissional"
                />
              </label>
              <label className="grid gap-1 text-sm font-medium text-card-foreground md:col-span-2 xl:col-span-4">
                Observações
                <textarea
                  value={formulario.observacoes}
                  onChange={(event) => setFormulario((estadoAtual) => ({ ...estadoAtual, observacoes: event.target.value }))}
                  className="min-h-24 rounded-md border bg-white px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
                  placeholder="Objetivo do atendimento, retorno ou observação rápida."
                />
              </label>
            </div>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setMostrarFormulario(false)}
                className="inline-flex h-10 items-center justify-center rounded-md border bg-white px-4 text-sm font-semibold text-card-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={salvarAgendamentoNutri}
                disabled={criarAgendaMutation.isPending}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60"
              >
                {criarAgendaMutation.isPending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Salvar compromisso
              </button>
            </div>
          </form>
        ) : null}

        <ListaAgendaNutri agenda={agendaFiltrada} carregando={carregando} vazio="Nenhum compromisso encontrado. Ajuste os filtros ou crie um novo retorno para manter a jornada ativa." />
      </section>
    </section>
  );
}

function TelaPacientesNutriPro({
  empresaId,
  buscaPaciente,
  pacientes,
  pacienteSelecionadoId,
  carregando,
  onBuscar,
  onSelecionar
}: {
  empresaId: string;
  buscaPaciente: string;
  pacientes: PacienteNutriResumo[];
  pacienteSelecionadoId: string | null;
  carregando: boolean;
  onBuscar: (valor: string) => void;
  onSelecionar: (pacienteId: string) => void;
}) {
  const queryClient = useQueryClient();
  const pacienteSelecionado = pacientes.find((paciente) => paciente.id === pacienteSelecionadoId) ?? pacientes[0] ?? null;
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [mensagemPaciente, setMensagemPaciente] = useState<string | null>(null);
  const [formulario, setFormulario] = useState<FormularioPacienteNutri>(criarFormularioPacienteNutri);

  const cadastrarPacienteMutation = useMutation({
    mutationFn: () =>
      cadastrarPacienteNutriPro({
        empresaId,
        nome: formulario.nome.trim(),
        telefone: formulario.telefone.trim() || null,
        email: formulario.email.trim() || null,
        dataNascimento: formulario.dataNascimento || null,
        observacoes: formulario.observacoes.trim() || null
      }),
    onSuccess: (paciente) => {
      setMensagemPaciente("Paciente cadastrado com sucesso.");
      setMostrarFormulario(false);
      setFormulario(criarFormularioPacienteNutri());
      onBuscar("");
      onSelecionar(paciente.id);
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-pacientes", empresaId] });
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-visao", empresaId] });
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-prontuario", empresaId, paciente.id] });
    },
    onError: (error) => {
      setMensagemPaciente(error instanceof Error ? error.message : "Não foi possível cadastrar o paciente.");
    }
  });

  function enviarFormularioPaciente(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMensagemPaciente(null);
    if (!formulario.nome.trim()) {
      setMensagemPaciente("Informe o nome do paciente.");
      return;
    }
    cadastrarPacienteMutation.mutate();
  }

  return (
    <section className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
      <div className="xl:col-span-2">
        <CabecalhoModuloNutri
          icon={Users}
          eyebrow="Pacientes Nutri"
          titulo="Carteira organizada para agir com contexto"
          descricao="Busque, cadastre e selecione pacientes mantendo a tela focada em gestão da carteira. Dados clínicos, plano e documentos continuam em áreas dedicadas."
          badge={`${formatarNumero(pacientes.length)} pacientes carregados`}
          tone="emerald"
        />
      </div>
      <section className="rounded-lg border bg-white p-4 shadow-sm">
        <div className="flex flex-col gap-3 border-b pb-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-emerald-800">Pacientes Nutri</p>
            <h4 className="mt-1 text-xl font-semibold text-card-foreground">Lista viva da carteira</h4>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">Localize rapidamente quem precisa de atendimento, retorno, plano ou documento sem perder o foco da operação.</p>
          </div>
          <div className="grid gap-2 lg:min-w-[420px]">
            <label className="grid gap-1 text-sm font-medium text-card-foreground">
              Busca
              <input
                value={buscaPaciente}
                onChange={(event) => onBuscar(event.target.value)}
                className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
                placeholder="Busque por nome, email ou telefone"
              />
            </label>
            <button
              type="button"
              onClick={() => {
                setMensagemPaciente(null);
                setMostrarFormulario((valorAtual) => !valorAtual);
              }}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {mostrarFormulario ? <X className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {mostrarFormulario ? "Fechar formulário" : "Adicionar paciente"}
            </button>
          </div>
        </div>

        {mensagemPaciente ? (
          <div className="mt-4 rounded-md border border-sky-200 bg-sky-50 px-3 py-2 text-sm leading-6 text-sky-900">{mensagemPaciente}</div>
        ) : null}

        {mostrarFormulario ? (
          <form onSubmit={enviarFormularioPaciente} className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50/45 p-4">
            <div className="flex flex-col gap-2 border-b border-emerald-100 pb-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-emerald-900">Novo paciente Nutri</p>
                <p className="mt-1 text-xs leading-5 text-emerald-950/70">Cadastre somente o essencial agora. O prontuário, o plano e os documentos podem ser completados na jornada do paciente.</p>
              </div>
              <span className="w-fit rounded-md border border-emerald-200 bg-white px-2 py-1 text-xs font-semibold text-emerald-800">Área Nutri</span>
            </div>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <label className="grid gap-1 text-sm font-medium text-card-foreground md:col-span-2">
                Nome
                <input
                  value={formulario.nome}
                  onChange={(event) => setFormulario((estadoAtual) => ({ ...estadoAtual, nome: event.target.value }))}
                  className="h-10 rounded-md border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
                  placeholder="Nome completo do paciente"
                  maxLength={160}
                  required
                />
              </label>
              <label className="grid gap-1 text-sm font-medium text-card-foreground">
                Telefone
                <input
                  value={formulario.telefone}
                  onChange={(event) => setFormulario((estadoAtual) => ({ ...estadoAtual, telefone: event.target.value }))}
                  className="h-10 rounded-md border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
                  placeholder="(21) 99999-9999"
                  maxLength={40}
                />
              </label>
              <label className="grid gap-1 text-sm font-medium text-card-foreground">
                Data de nascimento
                <input
                  value={formulario.dataNascimento}
                  onChange={(event) => setFormulario((estadoAtual) => ({ ...estadoAtual, dataNascimento: event.target.value }))}
                  type="date"
                  className="h-10 rounded-md border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
                />
              </label>
              <label className="grid gap-1 text-sm font-medium text-card-foreground md:col-span-2">
                Email
                <input
                  value={formulario.email}
                  onChange={(event) => setFormulario((estadoAtual) => ({ ...estadoAtual, email: event.target.value }))}
                  type="email"
                  className="h-10 rounded-md border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
                  placeholder="paciente@email.com"
                  maxLength={160}
                />
              </label>
              <label className="grid gap-1 text-sm font-medium text-card-foreground md:col-span-2">
                Observações
                <textarea
                  value={formulario.observacoes}
                  onChange={(event) => setFormulario((estadoAtual) => ({ ...estadoAtual, observacoes: event.target.value }))}
                  className="min-h-24 rounded-md border bg-white px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
                  placeholder="Objetivo inicial, preferência de contato ou contexto breve."
                  maxLength={1000}
                />
              </label>
            </div>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setMostrarFormulario(false)}
                className="inline-flex h-10 items-center justify-center rounded-md border bg-white px-4 text-sm font-semibold text-card-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={cadastrarPacienteMutation.isPending}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-60"
              >
                {cadastrarPacienteMutation.isPending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Salvar paciente
              </button>
            </div>
          </form>
        ) : null}

        <div className="mt-4 grid gap-3 md:grid-cols-2 2xl:grid-cols-3">
          {carregando ? (
            <div className="flex min-h-32 items-center justify-center rounded-md border bg-background text-sm text-muted-foreground md:col-span-2 2xl:col-span-3">
              <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
              Carregando pacientes
            </div>
          ) : pacientes.length ? (
            pacientes.map((paciente) => (
              <LinhaPacienteNutri
                key={paciente.id}
                paciente={paciente}
                selecionado={paciente.id === pacienteSelecionadoId}
                onSelecionar={() => onSelecionar(paciente.id)}
              />
            ))
          ) : (
            <div className="rounded-md border bg-background p-4 text-sm text-muted-foreground md:col-span-2 2xl:col-span-3">Nenhum paciente encontrado. Cadastre o primeiro paciente para iniciar prontuário, plano e acompanhamento.</div>
          )}
        </div>
      </section>

      <aside className="rounded-lg border border-sky-100 bg-sky-50/55 p-4 shadow-sm">
        <p className="text-sm font-semibold text-card-foreground">Paciente selecionado</p>
        {pacienteSelecionado ? (
          <div className="mt-4 rounded-lg border bg-white p-4">
            <p className="text-lg font-semibold text-card-foreground">{pacienteSelecionado.nome}</p>
            <p className="mt-1 text-sm text-muted-foreground">{pacienteSelecionado.telefone ?? "Sem telefone cadastrado"}</p>
            {pacienteSelecionado.observacoes ? <p className="mt-3 text-sm leading-6 text-muted-foreground">{pacienteSelecionado.observacoes}</p> : null}
            <p className="mt-4 rounded-md border border-emerald-200 bg-emerald-50 p-3 text-xs leading-5 text-emerald-900">
              Próximo passo: use Prontuário, Plano, Avaliações ou Documentos no menu lateral para trabalhar com este paciente sem misturar fluxos.
            </p>
          </div>
        ) : (
          <div className="mt-4 rounded-md border bg-white p-4 text-sm text-muted-foreground">Selecione um paciente na lista.</div>
        )}
      </aside>
    </section>
  );
}

function TelaPacienteSelecionadoNutriPro({
  empresaId,
  pacienteId,
  modo
}: {
  empresaId: string;
  pacienteId: string | null;
  modo: "prontuario" | "plano" | "avaliacoes" | "documentos";
}) {
  return <ProntuarioNutriProPainel empresaId={empresaId} pacienteId={pacienteId} modo={modo} />;
}

function ProntuarioNutriProPainel({
  empresaId,
  pacienteId,
  modo
}: {
  empresaId: string;
  pacienteId: string | null;
  modo: "prontuario" | "plano" | "avaliacoes" | "documentos";
}) {
  const [submenuProntuarioAtivo, definirSubmenuProntuarioAtivo] = useState<AbaProntuarioNutriPro>("resumo");
  const [submenuPlanoAtivo, definirSubmenuPlanoAtivo] = useState<AbaPlanoNutriPro>("visao");
  const [submenuAvaliacaoAtivo, definirSubmenuAvaliacaoAtivo] = useState<AbaAvaliacaoNutriPro>("antropometria");

  const prontuarioQuery = useQuery({
    queryKey: ["nutri-pro-prontuario", empresaId, pacienteId],
    queryFn: () => consultarProntuarioNutriPro({ empresaId, pacienteId: pacienteId ?? "" }),
    enabled: Boolean(empresaId && pacienteId)
  });

  useEffect(() => {
    definirSubmenuProntuarioAtivo("resumo");
    definirSubmenuPlanoAtivo("visao");
    definirSubmenuAvaliacaoAtivo("antropometria");
  }, [modo, pacienteId]);

  if (!pacienteId) {
    return <EstadoNutriPro titulo="Selecione um paciente" descricao="Escolha um paciente na tela Pacientes para abrir esta área com contexto clínico." />;
  }

  if (prontuarioQuery.isLoading) {
    return (
      <section className="rounded-lg border bg-white p-4 shadow-sm">
        <div className="flex min-h-44 items-center justify-center text-sm text-muted-foreground">
          <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
          Carregando prontuário
        </div>
      </section>
    );
  }

  if (prontuarioQuery.isError || !prontuarioQuery.data) {
    return <EstadoNutriPro titulo="Prontuário indisponível" descricao="Não foi possível abrir o prontuário deste paciente." alerta />;
  }

  const prontuario = prontuarioQuery.data;

  return (
    <section className="grid gap-4">
      <CabecalhoPacienteNutri prontuario={prontuario} modo={modo} />

      {modo === "prontuario" ? (
        <section className="min-w-0 overflow-hidden rounded-lg border bg-white p-4 shadow-sm">
          <AbasNutri<AbaProntuarioNutriPro> abas={abasProntuarioNutri} ativa={submenuProntuarioAtivo} onSelecionar={definirSubmenuProntuarioAtivo} />
          <div className="mt-4">
            <ConteudoProntuarioNutri empresaId={empresaId} prontuario={prontuario} aba={submenuProntuarioAtivo} />
          </div>
        </section>
      ) : null}

      {modo === "plano" ? (
        <AreaPlanoAlimentarNutri empresaId={empresaId} prontuario={prontuario} abaAtiva={submenuPlanoAtivo} onSelecionarAba={definirSubmenuPlanoAtivo} />
      ) : null}

      {modo === "avaliacoes" ? (
        <AreaAvaliacoesNutri empresaId={empresaId} prontuario={prontuario} abaAtiva={submenuAvaliacaoAtivo} onSelecionarAba={definirSubmenuAvaliacaoAtivo} />
      ) : null}

      {modo === "documentos" ? <AreaDocumentosNutri empresaId={empresaId} prontuario={prontuario} /> : null}
    </section>
  );
}

function CabecalhoPacienteNutri({ prontuario, modo }: { prontuario: ProntuarioNutriPro; modo: "prontuario" | "plano" | "avaliacoes" | "documentos" }) {
  const titulos: Record<typeof modo, { titulo: string; descricao: string; tone: TomModuloNutri; icon: Icone }> = {
    prontuario: {
      titulo: "Prontuário nutricional",
      descricao: "Resumo, histórico e próximos passos do paciente em uma visão clara, sem empilhar todos os fluxos na mesma tela.",
      tone: "emerald",
      icon: ClipboardList
    },
    plano: {
      titulo: "Plano alimentar",
      descricao: "Planos, refeições, macros, portal do paciente e exportação profissional organizados por etapa de trabalho.",
      tone: "lime",
      icon: Apple
    },
    avaliacoes: {
      titulo: "Avaliações",
      descricao: "Antropometria, gasto energético, histórico e evolução em um fluxo preparado para comparação e acompanhamento.",
      tone: "amber",
      icon: Gauge
    },
    documentos: {
      titulo: "Exames e documentos",
      descricao: "Solicitações, prescrições, PDFs e documentos profissionais com contexto do paciente e rastreabilidade.",
      tone: "sky",
      icon: FileText
    }
  };
  const contexto = titulos[modo];

  return (
    <CabecalhoModuloNutri
      icon={contexto.icon}
      eyebrow={contexto.titulo}
      titulo={prontuario.paciente.nome}
      descricao={`${textoPaciente(prontuario)} · ${contexto.descricao}`}
      badge={prontuario.paciente.ativo ? "Paciente ativo" : "Paciente inativo"}
      tone={contexto.tone}
    />
  );
}

function AbasNutri<T extends string>({
  abas,
  ativa,
  onSelecionar
}: {
  abas: Array<{ id: T; label: string }>;
  ativa: T;
  onSelecionar: (aba: T) => void;
}) {
  return (
    <div className="flex w-full min-w-0 max-w-full gap-2 overflow-x-auto pb-1" role="tablist">
      {abas.map((aba) => (
        <button
          key={aba.id}
          type="button"
          role="tab"
          aria-selected={ativa === aba.id}
          onClick={() => onSelecionar(aba.id)}
          className={cn(
            "h-10 shrink-0 rounded-md border px-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
            ativa === aba.id ? "border-primary bg-primary text-primary-foreground shadow-sm" : "bg-background text-muted-foreground hover:border-primary/50 hover:text-card-foreground"
          )}
        >
          {aba.label}
        </button>
      ))}
    </div>
  );
}

function ConteudoProntuarioNutri({ empresaId, prontuario, aba }: { empresaId: string; prontuario: ProntuarioNutriPro; aba: AbaProntuarioNutriPro }) {
  if (aba === "anamnese") {
    return <PainelSimplesNutri titulo="Anamnese" descricao="Registro preparado para queixas, rotina, preferências, sintomas e contexto do acompanhamento." icon={ClipboardList} />;
  }

  if (aba === "avaliacoes") {
    return <FluxoAvaliacaoEGastoEnergetico empresaId={empresaId} prontuario={prontuario} />;
  }

  if (aba === "plano") {
    return <AreaPlanoAlimentarNutri empresaId={empresaId} prontuario={prontuario} abaAtiva="visao" onSelecionarAba={() => undefined} semAbas />;
  }

  if (aba === "acompanhamento") {
    return <AreaAcompanhamentoPacienteNutri empresaId={empresaId} prontuario={prontuario} />;
  }

  if (aba === "exames") {
    return <FluxoExamesLaboratoriais empresaId={empresaId} prontuario={prontuario} />;
  }

  if (aba === "prescricoes") {
    return <FluxoPrescricoes empresaId={empresaId} prontuario={prontuario} />;
  }

  if (aba === "documentos") {
    return <DocumentosGeraisNutri empresaId={empresaId} prontuario={prontuario} />;
  }

  if (aba === "historico") {
    return (
      <div className="grid gap-3 md:grid-cols-2">
        <ResumoProntuarioCard label="Consultas futuras" value={prontuario.resumo.consultasFuturas} />
        <ResumoProntuarioCard label="Documentos emitidos" value={prontuario.resumo.documentos} />
        <ResumoProntuarioCard label="Simulações Nutri" value={prontuario.resumo.simulacoesPrecificacao} />
        <ResumoProntuarioCard label="Planos ativos" value={prontuario.resumo.planosAlimentaresAtivos} />
      </div>
    );
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,0.9fr)_minmax(300px,0.6fr)]">
      <section className="rounded-lg border bg-background p-4">
        <p className="text-sm font-semibold text-card-foreground">Resumo do paciente</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <ResumoProntuarioCard label="Consultas futuras" value={prontuario.resumo.consultasFuturas} />
          <ResumoProntuarioCard label="Documentos" value={prontuario.resumo.documentos} />
          <ResumoProntuarioCard label="Planos ativos" value={prontuario.resumo.planosAlimentaresAtivos} />
          <ResumoProntuarioCard label="Simulações Nutri" value={prontuario.resumo.simulacoesPrecificacao} />
        </div>
      </section>
      <section className="rounded-lg border border-sky-100 bg-sky-50/60 p-4">
        <p className="text-sm font-semibold text-card-foreground">Ações organizadas por menu</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Plano alimentar, avaliações, exames e documentos agora ficam nas áreas dedicadas do menu lateral. O prontuário mostra o contexto do paciente sem empilhar todos os fluxos.
        </p>
      </section>
    </div>
  );
}

function AreaPlanoAlimentarNutri({
  empresaId,
  prontuario,
  abaAtiva,
  onSelecionarAba,
  semAbas = false
}: {
  empresaId: string;
  prontuario: ProntuarioNutriPro;
  abaAtiva: AbaPlanoNutriPro;
  onSelecionarAba: (aba: AbaPlanoNutriPro) => void;
  semAbas?: boolean;
}) {
  const queryClient = useQueryClient();
  const planosQuery = useQuery({
    queryKey: ["nutri-pro-planos-alimentares", empresaId, prontuario.paciente.id],
    queryFn: () => listarPlanosAlimentaresNutriPro({ empresaId, pacienteId: prontuario.paciente.id }),
    enabled: Boolean(empresaId && prontuario.paciente.id)
  });
  const documentosPlanoQuery = useQuery({
    queryKey: ["nutri-pro-documentos", empresaId, prontuario.paciente.id, "PLANO_ALIMENTAR"],
    queryFn: () => listarDocumentosProfissionaisNutriPro({ empresaId, pacienteId: prontuario.paciente.id, tipo: "PLANO_ALIMENTAR" }),
    enabled: Boolean(empresaId && prontuario.paciente.id)
  });
  const planoPublicadoQuery = useQuery({
    queryKey: ["nutri-pro-plano-publicado", empresaId, prontuario.paciente.id],
    queryFn: () => consultarPlanoPublicadoNutriPro({ empresaId, pacienteId: prontuario.paciente.id }),
    enabled: Boolean(empresaId && prontuario.paciente.id),
    retry: false
  });
  const listaComprasQuery = useQuery({
    queryKey: ["nutri-pro-lista-compras", empresaId, prontuario.paciente.id],
    queryFn: () => consultarListaComprasNutriPro({ empresaId, pacienteId: prontuario.paciente.id }),
    enabled: Boolean(empresaId && prontuario.paciente.id),
    retry: false
  });
  const criarPlanoMutation = useMutation({
    mutationFn: () =>
      criarPlanoAlimentarNutriPro({
        empresaId,
        pacienteId: prontuario.paciente.id,
        dados: criarPlanoAlimentarInicial()
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-planos-alimentares", empresaId, prontuario.paciente.id] });
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-prontuario", empresaId, prontuario.paciente.id] });
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-visao", empresaId] });
    }
  });

  const planos = planosQuery.data?.itens ?? [];
  const planoPublicado = planoPublicadoQuery.data ?? null;
  const planoEmFoco = criarPlanoMutation.data ?? planoPublicado ?? planos[0] ?? null;
  const documentosPlano = documentosPlanoQuery.data?.itens ?? [];

  const publicarPlanoMutation = useMutation({
    mutationFn: () => {
      if (!planoEmFoco) {
        throw new Error("Plano alimentar não selecionado.");
      }
      return publicarPlanoAlimentarNutriPro({ empresaId, pacienteId: prontuario.paciente.id, planoId: planoEmFoco.id });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-planos-alimentares", empresaId, prontuario.paciente.id] });
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-plano-publicado", empresaId, prontuario.paciente.id] });
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-lista-compras", empresaId, prontuario.paciente.id] });
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-prontuario", empresaId, prontuario.paciente.id] });
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-visao", empresaId] });
    }
  });

  const criarDocumentoPlanoMutation = useMutation({
    mutationFn: () => {
      if (!planoEmFoco) {
        throw new Error("Plano alimentar não selecionado.");
      }
      return criarDocumentoProfissionalNutriPro(criarDocumentoPlanoAlimentar(empresaId, prontuario, planoEmFoco));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-documentos", empresaId, prontuario.paciente.id] });
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-prontuario", empresaId, prontuario.paciente.id] });
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-visao", empresaId] });
    }
  });

  const abaRenderizada = semAbas ? "visao" : abaAtiva;

  return (
    <section className="min-w-0 overflow-hidden rounded-lg border bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 border-b pb-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-lime-800">Área de plano alimentar</p>
          <h5 className="mt-1 text-base font-semibold text-card-foreground">Construção, publicação e histórico do plano</h5>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">Trabalhe uma etapa por vez: visão geral, portal do paciente, lista de compras, refeições, macros, PDF e banco alimentar.</p>
        </div>
        <button
          type="button"
          onClick={() => criarPlanoMutation.mutate()}
          disabled={criarPlanoMutation.isPending}
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {criarPlanoMutation.isPending ? "Criando plano" : "Criar primeiro plano"}
        </button>
      </div>
      {!semAbas ? <div className="mt-4"><AbasNutri<AbaPlanoNutriPro> abas={abasPlanoNutri} ativa={abaAtiva} onSelecionar={onSelecionarAba} /></div> : null}
      <div className="mt-4">
        <ConteudoPlanoNutri
          empresaId={empresaId}
          pacienteId={prontuario.paciente.id}
          aba={abaRenderizada}
          plano={planoEmFoco}
          planos={planos}
          documentosPlano={documentosPlano}
          planoPublicado={planoPublicado}
          listaCompras={listaComprasQuery.data ?? null}
          carregando={planosQuery.isLoading || documentosPlanoQuery.isLoading}
          criandoDocumento={criarDocumentoPlanoMutation.isPending}
          documentoCriado={criarDocumentoPlanoMutation.data ?? null}
          erroDocumento={criarDocumentoPlanoMutation.isError}
          onCriarDocumento={() => criarDocumentoPlanoMutation.mutate()}
          publicandoPlano={publicarPlanoMutation.isPending}
          onPublicarPlano={() => publicarPlanoMutation.mutate()}
        />
      </div>
    </section>
  );
}

function ConteudoPlanoNutri({
  empresaId,
  pacienteId,
  aba,
  plano,
  planos,
  documentosPlano,
  planoPublicado,
  listaCompras,
  carregando,
  criandoDocumento,
  documentoCriado,
  erroDocumento,
  onCriarDocumento,
  publicandoPlano,
  onPublicarPlano
}: {
  empresaId: string;
  pacienteId: string;
  aba: AbaPlanoNutriPro;
  plano: PlanoAlimentarNutriPro | null;
  planos: PlanoAlimentarNutriPro[];
  documentosPlano: DocumentoProfissionalNutriPro[];
  planoPublicado: PlanoAlimentarNutriPro | null;
  listaCompras: ListaComprasNutriPro | null;
  carregando: boolean;
  criandoDocumento: boolean;
  documentoCriado: DocumentoProfissionalNutriPro | null;
  erroDocumento: boolean;
  onCriarDocumento: () => void;
  publicandoPlano: boolean;
  onPublicarPlano: () => void;
}) {
  if (carregando) {
    return <EstadoCarregandoNutri texto="Carregando planos alimentares" />;
  }

  if (!plano && aba !== "historico" && aba !== "planos" && aba !== "banco") {
    return <EstadoNutriPro titulo="Nenhum plano alimentar" descricao="Crie o primeiro plano para liberar refeições, macros e PDF." />;
  }

  if (aba === "banco") {
    return <BancoAlimentosNutri empresaId={empresaId} />;
  }

  if (aba === "planos" || aba === "historico") {
    return <ListaPlanosNutri planos={planos} />;
  }

  if (aba === "refeicoes" && plano) {
    return <ListaRefeicoesPlano plano={plano} />;
  }

  if (aba === "macros" && plano) {
    return <ResumoMacrosPlano plano={plano} />;
  }

  if (aba === "portal") {
    return <PainelPublicacaoPlano plano={plano} planoPublicado={planoPublicado} publicando={publicandoPlano} onPublicar={onPublicarPlano} />;
  }

  if (aba === "compras") {
    return <ListaComprasPlano listaCompras={listaCompras} />;
  }

  if (aba === "pdf") {
    return (
      <div className="grid gap-4">
        <BibliotecaProfissionalNutri
          empresaId={empresaId}
          pacienteId={pacienteId}
          plano={plano}
          criandoDocumento={criandoDocumento}
          onCriarDocumento={onCriarDocumento}
        />
        <section className="rounded-lg border bg-background p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-card-foreground">Documento e PDF</p>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">Gere o documento profissional do plano com carimbo CRN pelo módulo de documentos.</p>
            </div>
            <button
              type="button"
              onClick={onCriarDocumento}
              disabled={criandoDocumento || !plano}
              className="inline-flex h-10 shrink-0 items-center justify-center rounded-md border bg-white px-4 text-sm font-semibold text-card-foreground transition-colors hover:border-primary/50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {criandoDocumento ? "Gerando documento" : "Gerar documento do plano"}
            </button>
          </div>
          {erroDocumento ? <p className="mt-3 text-sm font-medium text-destructive">Não foi possível gerar o documento do plano.</p> : null}
          {documentoCriado ? <ResumoDocumentoNutri documento={documentoCriado} compacto /> : null}
          {!documentoCriado && documentosPlano[0] ? <ResumoDocumentoNutri documento={documentosPlano[0]} compacto /> : null}
          <ListaDocumentosNutri titulo="Histórico de PDFs do plano" documentos={documentosPlano} carregando={false} vazio="Nenhum PDF de plano alimentar registrado ainda." />
        </section>
      </div>
    );
  }

  return plano ? <ResumoPlanoCompacto plano={plano} /> : <ListaPlanosNutri planos={planos} />;
}

function AreaAcompanhamentoPacienteNutri({ empresaId, prontuario }: { empresaId: string; prontuario: ProntuarioNutriPro }) {
  const queryClient = useQueryClient();
  const profissionalNome = carregarSessaoAutenticada()?.usuario.nome ?? "Nutricionista responsável";
  const pacienteId = prontuario.paciente.id;

  const diarioQuery = useQuery({
    queryKey: ["nutri-pro-diario", empresaId, pacienteId],
    queryFn: () => listarDiarioAlimentarNutriPro({ empresaId, pacienteId }),
    enabled: Boolean(empresaId && pacienteId)
  });
  const metasQuery = useQuery({
    queryKey: ["nutri-pro-metas", empresaId, pacienteId],
    queryFn: () => listarMetasNutriPro({ empresaId, pacienteId }),
    enabled: Boolean(empresaId && pacienteId)
  });
  const lembretesQuery = useQuery({
    queryKey: ["nutri-pro-lembretes", empresaId, pacienteId],
    queryFn: () => listarLembretesNutriPro({ empresaId, pacienteId }),
    enabled: Boolean(empresaId && pacienteId)
  });
  const mensagensQuery = useQuery({
    queryKey: ["nutri-pro-mensagens", empresaId, pacienteId],
    queryFn: () => listarMensagensNutriPro({ empresaId, pacienteId }),
    enabled: Boolean(empresaId && pacienteId)
  });
  const planoPublicadoQuery = useQuery({
    queryKey: ["nutri-pro-plano-publicado", empresaId, pacienteId],
    queryFn: () => consultarPlanoPublicadoNutriPro({ empresaId, pacienteId }),
    enabled: Boolean(empresaId && pacienteId),
    retry: false
  });
  const planosQuery = useQuery({
    queryKey: ["nutri-pro-planos-alimentares", empresaId, pacienteId],
    queryFn: () => listarPlanosAlimentaresNutriPro({ empresaId, pacienteId }),
    enabled: Boolean(empresaId && pacienteId)
  });

  const diario = diarioQuery.data?.itens ?? [];
  const registroPendente = diario.find((registro) => registro.statusRevisao === "PENDENTE") ?? null;
  const metas = metasQuery.data?.itens ?? [];
  const lembretes = lembretesQuery.data?.itens ?? [];
  const mensagens = mensagensQuery.data?.itens ?? [];
  const planoPublicado = planoPublicadoQuery.data ?? null;
  const planos = planosQuery.data?.itens ?? [];
  const registrosRevisados = diario.filter((registro) => registro.statusRevisao === "REVISADO").length;
  const percentualDiarioRevisado = diario.length ? Math.round((registrosRevisados / diario.length) * 100) : 0;
  const scoreAdesao = Math.min(
    100,
    Math.round(
      (planoPublicado ? 25 : 0) +
        Math.min(25, diario.length * 5) +
        Math.min(20, metas.length * 8) +
        Math.min(15, lembretes.length * 5) +
        Math.min(15, mensagens.length * 3)
    )
  );
  const nivelAdesao = scoreAdesao >= 75 ? "Boa adesão" : scoreAdesao >= 50 ? "Atenção ativa" : "Risco de abandono";
  const retornoEmDias = scoreAdesao >= 75 ? 30 : scoreAdesao >= 50 ? 14 : 7;
  const dataRetorno = new Date();
  dataRetorno.setDate(dataRetorno.getDate() + retornoEmDias);
  const planoRenovacao = planos[0] ?? planoPublicado ?? null;
  const alertasAdesao = [
    registroPendente ? "Diário alimentar pendente de revisão profissional." : null,
    !planoPublicado ? "Nenhum plano publicado no portal/app do paciente." : null,
    !metas.length ? "Paciente ainda sem metas objetivas cadastradas." : null,
    !lembretes.length ? "Nenhum lembrete de rotina configurado." : null,
    !mensagens.length ? "Sem conversa de acompanhamento registrada." : null
  ].filter(Boolean) as string[];
  const mensagemAssistida = `Olá, ${prontuario.paciente.nome}. Vi seu acompanhamento no AtendePro e quero alinhar seu próximo retorno em ${retornoEmDias} dias para ajustar plano, metas e rotina. Se algo saiu do combinado, me envie pelo diário que eu reviso com você.`;

  const revisarDiarioMutation = useMutation({
    mutationFn: () => {
      if (!registroPendente) {
        throw new Error("Nenhum registro pendente.");
      }
      return revisarRegistroDiarioNutriPro({
        empresaId,
        pacienteId,
        registroId: registroPendente.id,
        dados: { parecerProfissional: "Registro revisado. Manter acompanhamento e avisar se houver desconforto ou mudança de rotina." }
      });
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["nutri-pro-diario", empresaId, pacienteId] })
  });

  const criarMetaMutation = useMutation({
    mutationFn: () =>
      criarMetaNutriPro({
        empresaId,
        pacienteId,
        dados: {
          tipo: "HIDRATACAO",
          descricao: "Atingir a meta diária de hidratação combinada no acompanhamento.",
          valorMeta: 2,
          unidade: "L",
          dataAlvo: null
        }
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["nutri-pro-metas", empresaId, pacienteId] })
  });

  const criarLembreteMutation = useMutation({
    mutationFn: () =>
      criarLembreteNutriPro({
        empresaId,
        pacienteId,
        dados: {
          titulo: "Registrar diário alimentar",
          descricao: "Enviar percepção de fome, saciedade e adesão do dia.",
          horario: "20:00",
          frequencia: "DIARIA"
        }
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["nutri-pro-lembretes", empresaId, pacienteId] })
  });

  const enviarMensagemMutation = useMutation({
    mutationFn: () =>
      enviarMensagemNutriPro({
        empresaId,
        pacienteId,
        dados: {
          remetenteTipo: "PROFISSIONAL",
          remetenteNome: profissionalNome,
          texto: "Olá! Seu acompanhamento está ativo. Me envie pelo diário como está a adesão ao plano e qualquer dúvida do dia.",
          contexto: "Acompanhamento Nutri"
        }
      }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["nutri-pro-mensagens", empresaId, pacienteId] })
  });

  return (
    <section className="grid gap-4">
      <div className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
        <section className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-white to-lime-50 p-4 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-emerald-950">Painel de adesão do paciente</p>
              <p className="mt-1 text-sm leading-6 text-emerald-950/75">Diário, metas, plano publicado e conversa em um único radar operacional.</p>
            </div>
            <span className={cn("w-fit rounded-full border px-3 py-1 text-xs font-semibold", scoreAdesao >= 75 ? "border-emerald-300 bg-white text-emerald-800" : scoreAdesao >= 50 ? "border-amber-300 bg-white text-amber-800" : "border-rose-300 bg-white text-rose-800")}>
              {nivelAdesao}
            </span>
          </div>
          <div className="mt-5 grid gap-4 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-center">
            <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-8 border-emerald-200 bg-white text-center shadow-sm">
              <span className="text-3xl font-semibold text-emerald-950">{scoreAdesao}</span>
              <span className="text-xs font-semibold text-emerald-800">score</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <SinalAdesaoNutri label="Diário revisado" valor={`${percentualDiarioRevisado}%`} detalhe={`${registrosRevisados}/${diario.length} registros`} />
              <SinalAdesaoNutri label="Plano no app" valor={planoPublicado ? "Ativo" : "Pendente"} detalhe={planoPublicado?.objetivo ?? "Publicar para o paciente"} />
              <SinalAdesaoNutri label="Metas ativas" valor={formatarNumero(metas.length)} detalhe="Objetivos acompanháveis" />
              <SinalAdesaoNutri label="Mensagens" valor={formatarNumero(mensagens.length)} detalhe="Contato pós-consulta" />
            </div>
          </div>
          <div className="mt-5 overflow-hidden rounded-full border bg-white">
            <span className="block h-3 rounded-full bg-emerald-500 transition-all" style={{ width: `${scoreAdesao}%` }} />
          </div>
          <div className="mt-4 grid gap-2">
            {alertasAdesao.length ? (
              alertasAdesao.map((alerta) => (
                <p key={alerta} className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium leading-5 text-amber-900">{alerta}</p>
              ))
            ) : (
              <p className="rounded-md border border-emerald-200 bg-white px-3 py-2 text-xs font-medium leading-5 text-emerald-900">Sem alertas críticos de adesão neste paciente.</p>
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-sky-950">Renovação e retorno inteligente</p>
              <p className="mt-1 text-sm leading-6 text-sky-950/75">Sugestão de retorno, pacote e mensagem assistida para retenção Nutri.</p>
            </div>
            <CalendarDays className="h-5 w-5 text-sky-800" />
          </div>
          <div className="mt-4 grid gap-3">
            <CampoPreparado label="Retorno recomendado" value={`${formatarDataCurta(dataRetorno)} · em ${retornoEmDias} dias`} />
            <CampoPreparado label="Plano/pacote sugerido" value={planoRenovacao ? `Acompanhamento de 4 semanas para ${planoRenovacao.objetivo}` : "Pacote mensal de adesão e ajustes"} />
            <div className="rounded-md border bg-white p-3">
              <p className="text-xs font-semibold text-muted-foreground">Mensagem assistida</p>
              <p className="mt-2 text-sm leading-6 text-card-foreground">{mensagemAssistida}</p>
              <button
                type="button"
                onClick={() => enviarMensagemMutation.mutate()}
                disabled={enviarMensagemMutation.isPending}
                className="mt-3 inline-flex h-9 items-center justify-center rounded-md bg-primary px-3 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Enviar recado de acompanhamento
              </button>
            </div>
          </div>
        </section>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <CardAcompanhamentoNutri icon={ClipboardList} titulo="Diário" valor={diario.length} detalhe={`${registroPendente ? 1 : 0} pendente de revisão`} />
        <CardAcompanhamentoNutri icon={Target} titulo="Metas" valor={metas.length} detalhe="Objetivos ativos do paciente" />
        <CardAcompanhamentoNutri icon={Clock} titulo="Lembretes" valor={lembretes.length} detalhe="Rotina combinada" />
        <CardAcompanhamentoNutri icon={MessageCircle} titulo="Mensagens" valor={mensagens.length} detalhe="Recados assíncronos" />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <PainelListaAcompanhamento
          titulo="Diário alimentar"
          carregando={diarioQuery.isLoading}
          vazio="Nenhum registro do paciente ainda."
          acao={registroPendente ? "Revisar pendente" : undefined}
          onAcao={registroPendente ? () => revisarDiarioMutation.mutate() : undefined}
          acaoDesabilitada={revisarDiarioMutation.isPending}
        >
          {diario.map((registro) => <LinhaRegistroDiarioNutri key={registro.id} registro={registro} />)}
        </PainelListaAcompanhamento>

        <PainelListaAcompanhamento
          titulo="Metas e lembretes"
          carregando={metasQuery.isLoading || lembretesQuery.isLoading}
          vazio="Nenhuma meta ou lembrete configurado."
          acao="Criar meta/lembrete"
          onAcao={() => {
            criarMetaMutation.mutate();
            criarLembreteMutation.mutate();
          }}
          acaoDesabilitada={criarMetaMutation.isPending || criarLembreteMutation.isPending}
        >
          {metas.map((meta) => <LinhaMetaNutri key={meta.id} meta={meta} />)}
          {lembretes.map((lembrete) => (
            <article key={lembrete.id} className="rounded-md border bg-background p-3 text-sm">
              <p className="font-semibold text-card-foreground">{lembrete.titulo}</p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                {lembrete.horario ?? "Sem horário"} · {lembrete.frequencia} · {lembrete.status}
              </p>
            </article>
          ))}
        </PainelListaAcompanhamento>

        <div className="xl:col-span-2">
          <PainelListaAcompanhamento
            titulo="Recados Nutri"
            carregando={mensagensQuery.isLoading}
            vazio="Nenhuma mensagem trocada ainda."
            acao="Enviar recado"
            onAcao={() => enviarMensagemMutation.mutate()}
            acaoDesabilitada={enviarMensagemMutation.isPending}
          >
            {mensagens.map((mensagem) => <LinhaMensagemNutri key={mensagem.id} mensagem={mensagem} />)}
          </PainelListaAcompanhamento>
        </div>
      </div>
    </section>
  );
}

function BancoAlimentosNutri({ empresaId }: { empresaId: string }) {
  const queryClient = useQueryClient();
  const [busca, setBusca] = useState("");
  const [tipoItem, setTipoItem] = useState<TipoItemBancoAlimentosNutriPro | "TODOS">("TODOS");
  const [origem, setOrigem] = useState<OrigemItemBancoAlimentosNutriPro | "TODOS">("TODOS");
  const [mensagem, setMensagem] = useState<string | null>(null);
  const [formulario, setFormulario] = useState<FormularioBancoAlimentosNutri>(criarFormularioBancoAlimentosNutri);

  const bancoQuery = useQuery({
    queryKey: ["nutri-pro-banco-alimentos", empresaId, busca, tipoItem, origem],
    queryFn: () =>
      consultarBancoAlimentosNutriPro({
        empresaId,
        busca,
        tipoItem: tipoItem === "TODOS" ? undefined : tipoItem,
        origem: origem === "TODOS" ? undefined : origem
      }),
    enabled: Boolean(empresaId)
  });

  const cadastrarMutation = useMutation({
    mutationFn: () =>
      cadastrarItemBancoAlimentosNutriPro({
        empresaId,
        dados: {
          tipoItem: formulario.tipoItem,
          origem: "PERSONALIZADO",
          nome: formulario.nome.trim(),
          grupo: formulario.grupo.trim() || null,
          categoriaClinica: formulario.categoriaClinica.trim() || null,
          unidadeMedida: formulario.unidadeMedida.trim(),
          quantidadeBase: numeroBancoNutri(formulario.quantidadeBase),
          energiaKcalBase: numeroBancoNutri(formulario.energiaKcalBase),
          proteinasBase: numeroBancoNutri(formulario.proteinasBase),
          carboidratosBase: numeroBancoNutri(formulario.carboidratosBase),
          lipidiosBase: numeroBancoNutri(formulario.lipidiosBase),
          fibrasBase: numeroBancoNutri(formulario.fibrasBase),
          sodioMgBase: numeroBancoNutri(formulario.sodioMgBase),
          fonteDados: formulario.fonteDados.trim() || null,
          marcaFabricante: formulario.marcaFabricante.trim() || null,
          orientacaoUso: formulario.orientacaoUso.trim() || null,
          observacoes: formulario.observacoes.trim() || null
        }
      }),
    onSuccess: (item) => {
      setMensagem(`${item.nome} cadastrado no banco Nutri.`);
      setFormulario(criarFormularioBancoAlimentosNutri());
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-banco-alimentos", empresaId] });
    },
    onError: (error) => {
      setMensagem(error instanceof Error ? error.message : "Nao foi possivel cadastrar o item no banco Nutri.");
    }
  });

  const banco: BancoAlimentosNutriPro | null = bancoQuery.data ?? null;
  const itens = banco?.itens ?? [];
  const metricas = banco?.metricas ?? { totalItens: 0, alimentos: 0, suplementos: 0, padrao: 0, personalizados: 0 };

  function enviarFormulario(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMensagem(null);
    if (!formulario.nome.trim() || !formulario.unidadeMedida.trim()) {
      setMensagem("Informe nome e unidade de medida do item.");
      return;
    }
    cadastrarMutation.mutate();
  }

  return (
    <section className="grid gap-4">
      <div className="rounded-lg border border-lime-200 bg-lime-50/60 p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-lime-900">Banco de alimentos e suplementos</p>
            <p className="mt-1 max-w-3xl text-sm leading-6 text-lime-950/75">Consulte itens padrao do AtendePro e cadastre alimentos ou suplementos personalizados da clinica com macros, fibras, sodio, fonte e orientacao de uso.</p>
          </div>
          {bancoQuery.isLoading ? <LoaderCircle className="h-5 w-5 animate-spin text-lime-800" /> : null}
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          <CardBancoNutri icon={Database} titulo="Total" valor={metricas.totalItens} detalhe="Itens disponiveis" />
          <CardBancoNutri icon={Apple} titulo="Alimentos" valor={metricas.alimentos} detalhe="Composicao alimentar" />
          <CardBancoNutri icon={Pill} titulo="Suplementos" valor={metricas.suplementos} detalhe="Formulas e ergogenicos" />
          <CardBancoNutri icon={Sparkles} titulo="Padrao" valor={metricas.padrao} detalhe="Catalogo AtendePro" />
          <CardBancoNutri icon={Users} titulo="Personalizados" valor={metricas.personalizados} detalhe="Da empresa" />
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_420px]">
        <section className="rounded-lg border bg-white p-4 shadow-sm">
          <div className="grid gap-3 md:grid-cols-3">
            <label className="grid gap-1 text-sm font-medium text-card-foreground">
              Busca
              <input
                value={busca}
                onChange={(event) => setBusca(event.target.value)}
                className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
                placeholder="Nome, grupo, fonte ou fabricante"
              />
            </label>
            <label className="grid gap-1 text-sm font-medium text-card-foreground">
              Tipo
              <select value={tipoItem} onChange={(event) => setTipoItem(event.target.value as TipoItemBancoAlimentosNutriPro | "TODOS")} className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring">
                <option value="TODOS">Todos</option>
                <option value="ALIMENTO">Alimentos</option>
                <option value="SUPLEMENTO">Suplementos</option>
              </select>
            </label>
            <label className="grid gap-1 text-sm font-medium text-card-foreground">
              Origem
              <select value={origem} onChange={(event) => setOrigem(event.target.value as OrigemItemBancoAlimentosNutriPro | "TODOS")} className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring">
                <option value="TODOS">Todas</option>
                <option value="PADRAO">Padrao</option>
                <option value="PERSONALIZADO">Personalizados</option>
              </select>
            </label>
          </div>

          <div className="mt-4 grid gap-3">
            {itens.length ? itens.map((item) => <LinhaItemBancoNutri key={item.id} item={item} />) : <EstadoNutriPro titulo="Nenhum item encontrado" descricao="Ajuste os filtros ou cadastre um alimento personalizado para esta empresa." />}
          </div>
        </section>

        <form onSubmit={enviarFormulario} className="rounded-lg border border-emerald-200 bg-emerald-50/45 p-4 shadow-sm">
          <div className="border-b border-emerald-100 pb-3">
            <p className="text-sm font-semibold text-emerald-900">Cadastrar item personalizado</p>
            <p className="mt-1 text-xs leading-5 text-emerald-950/70">Use para alimentos de rotina da clinica, manipulados, suplementos ou marcas especificas.</p>
          </div>
          {mensagem ? <div className="mt-3 rounded-md border border-sky-200 bg-sky-50 px-3 py-2 text-xs leading-5 text-sky-900">{mensagem}</div> : null}
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="grid gap-1 text-sm font-medium text-card-foreground">
              Tipo
              <select value={formulario.tipoItem} onChange={(event) => setFormulario((estado) => ({ ...estado, tipoItem: event.target.value as TipoItemBancoAlimentosNutriPro }))} className="h-10 rounded-md border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring">
                <option value="ALIMENTO">Alimento</option>
                <option value="SUPLEMENTO">Suplemento</option>
              </select>
            </label>
            <label className="grid gap-1 text-sm font-medium text-card-foreground">
              Unidade
              <input value={formulario.unidadeMedida} onChange={(event) => setFormulario((estado) => ({ ...estado, unidadeMedida: event.target.value }))} className="h-10 rounded-md border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring" placeholder="g, ml, dose" />
            </label>
            <label className="grid gap-1 text-sm font-medium text-card-foreground sm:col-span-2">
              Nome
              <input value={formulario.nome} onChange={(event) => setFormulario((estado) => ({ ...estado, nome: event.target.value }))} className="h-10 rounded-md border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring" placeholder="Ex.: Mix proteico da clinica" />
            </label>
            <label className="grid gap-1 text-sm font-medium text-card-foreground">
              Grupo
              <input value={formulario.grupo} onChange={(event) => setFormulario((estado) => ({ ...estado, grupo: event.target.value }))} className="h-10 rounded-md border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring" placeholder="Proteinas, frutas..." />
            </label>
            <label className="grid gap-1 text-sm font-medium text-card-foreground">
              Categoria clinica
              <input value={formulario.categoriaClinica} onChange={(event) => setFormulario((estado) => ({ ...estado, categoriaClinica: event.target.value }))} className="h-10 rounded-md border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring" placeholder="Performance, fibra..." />
            </label>
            {[
              ["Base", "quantidadeBase"],
              ["Kcal", "energiaKcalBase"],
              ["Proteinas", "proteinasBase"],
              ["Carboidratos", "carboidratosBase"],
              ["Lipidios", "lipidiosBase"],
              ["Fibras", "fibrasBase"],
              ["Sodio mg", "sodioMgBase"]
            ].map(([label, campo]) => (
              <label key={campo} className="grid gap-1 text-sm font-medium text-card-foreground">
                {label}
                <input
                  value={formulario[campo as keyof FormularioBancoAlimentosNutri]}
                  onChange={(event) => setFormulario((estado) => ({ ...estado, [campo]: event.target.value }))}
                  type="number"
                  min="0"
                  step="0.01"
                  className="h-10 rounded-md border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
                />
              </label>
            ))}
            <label className="grid gap-1 text-sm font-medium text-card-foreground sm:col-span-2">
              Fonte dos dados
              <input value={formulario.fonteDados} onChange={(event) => setFormulario((estado) => ({ ...estado, fonteDados: event.target.value }))} className="h-10 rounded-md border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring" placeholder="Rotulo, TACO, laboratorio, ficha tecnica..." />
            </label>
            <label className="grid gap-1 text-sm font-medium text-card-foreground sm:col-span-2">
              Fabricante/marca
              <input value={formulario.marcaFabricante} onChange={(event) => setFormulario((estado) => ({ ...estado, marcaFabricante: event.target.value }))} className="h-10 rounded-md border bg-white px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring" placeholder="Opcional" />
            </label>
            <label className="grid gap-1 text-sm font-medium text-card-foreground sm:col-span-2">
              Orientacao de uso
              <textarea value={formulario.orientacaoUso} onChange={(event) => setFormulario((estado) => ({ ...estado, orientacaoUso: event.target.value }))} className="min-h-20 rounded-md border bg-white px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring" placeholder="Dose, horario, cuidado ou restricao." />
            </label>
          </div>
          <button type="submit" disabled={cadastrarMutation.isPending} className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60">
            {cadastrarMutation.isPending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Salvar no banco Nutri
          </button>
        </form>
      </div>
    </section>
  );
}

function CardBancoNutri({ icon: Icon, titulo, valor, detalhe }: { icon: Icone; titulo: string; valor: number; detalhe: string }) {
  return (
    <article className="rounded-lg border bg-white p-3 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <span className="flex h-9 w-9 items-center justify-center rounded-md bg-lime-50 text-lime-800"><Icon className="h-4 w-4" /></span>
        <span className="text-lg font-semibold text-card-foreground">{formatarNumero(valor)}</span>
      </div>
      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-lime-900">{titulo}</p>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">{detalhe}</p>
    </article>
  );
}

function LinhaItemBancoNutri({ item }: { item: ItemBancoAlimentosNutriPro }) {
  return (
    <article className="rounded-lg border bg-background p-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-semibold text-card-foreground">{item.nome}</p>
            <span className={cn("rounded-md border px-2 py-1 text-xs font-semibold", item.origem === "PADRAO" ? "border-lime-200 bg-lime-50 text-lime-900" : "border-sky-200 bg-sky-50 text-sky-900")}>{item.origemRotulo}</span>
            <span className="rounded-md border bg-white px-2 py-1 text-xs font-semibold text-muted-foreground">{item.tipoItemRotulo}</span>
          </div>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.grupo ?? "Sem grupo"} · {item.categoriaClinica ?? "Sem categoria clinica"} · Fonte: {item.fonteDados ?? "nao informada"}</p>
          {item.orientacaoUso ? <p className="mt-2 text-xs leading-5 text-muted-foreground">{item.orientacaoUso}</p> : null}
        </div>
        <div className="grid min-w-[260px] grid-cols-2 gap-2 text-xs text-muted-foreground sm:grid-cols-4">
          <MacroBancoNutri label="Kcal" valor={item.energiaKcalBase} />
          <MacroBancoNutri label="Prot" valor={item.proteinasBase} sufixo="g" />
          <MacroBancoNutri label="Carb" valor={item.carboidratosBase} sufixo="g" />
          <MacroBancoNutri label="Lip" valor={item.lipidiosBase} sufixo="g" />
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
        <span className="rounded-md border bg-white px-2 py-1">Base: {formatarNumero(item.quantidadeBase)} {item.unidadeMedida}</span>
        <span className="rounded-md border bg-white px-2 py-1">Fibras: {formatarNumero(item.fibrasBase)}g</span>
        <span className="rounded-md border bg-white px-2 py-1">Sodio: {formatarNumero(item.sodioMgBase)}mg</span>
        {item.marcaFabricante ? <span className="rounded-md border bg-white px-2 py-1">{item.marcaFabricante}</span> : null}
      </div>
    </article>
  );
}

function MacroBancoNutri({ label, valor, sufixo = "" }: { label: string; valor: number; sufixo?: string }) {
  return (
    <div className="rounded-md border bg-white px-2 py-1 text-center">
      <p className="font-semibold text-card-foreground">{formatarNumero(valor)}{sufixo}</p>
      <p>{label}</p>
    </div>
  );
}

function criarFormularioBancoAlimentosNutri(): FormularioBancoAlimentosNutri {
  return {
    tipoItem: "ALIMENTO",
    nome: "",
    grupo: "",
    categoriaClinica: "",
    unidadeMedida: "g",
    quantidadeBase: "100",
    energiaKcalBase: "0",
    proteinasBase: "0",
    carboidratosBase: "0",
    lipidiosBase: "0",
    fibrasBase: "0",
    sodioMgBase: "0",
    fonteDados: "Rotulo validado em consulta",
    marcaFabricante: "",
    orientacaoUso: "",
    observacoes: ""
  };
}

function numeroBancoNutri(valor: string) {
  const numero = Number(valor.replace(",", "."));
  return Number.isFinite(numero) ? numero : 0;
}
function AreaAvaliacoesNutri({
  empresaId,
  prontuario,
  abaAtiva,
  onSelecionarAba
}: {
  empresaId: string;
  prontuario: ProntuarioNutriPro;
  abaAtiva: AbaAvaliacaoNutriPro;
  onSelecionarAba: (aba: AbaAvaliacaoNutriPro) => void;
}) {
  return (
    <section className="min-w-0 overflow-hidden rounded-lg border bg-white p-4 shadow-sm">
      <div className="border-b pb-4">
        <p className="text-sm font-semibold text-amber-800">Área de avaliações</p>
        <h5 className="mt-1 text-base font-semibold text-card-foreground">Medidas, gasto energético e evolução comparável</h5>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">Registre dados antropométricos, acompanhe histórico e transforme cada nova avaliação em uma leitura objetiva da evolução do paciente.</p>
      </div>
      <div className="mt-4">
        <AbasNutri<AbaAvaliacaoNutriPro> abas={abasAvaliacoesNutri} ativa={abaAtiva} onSelecionar={onSelecionarAba} />
      </div>
      <div className="mt-4">
        {abaAtiva === "antropometria" ? <FluxoAvaliacaoEGastoEnergetico empresaId={empresaId} prontuario={prontuario} /> : null}
        {abaAtiva === "gasto" ? <PainelSimplesNutri titulo="Gasto energético estimado" descricao="Registre peso, altura e fator de atividade na aba Antropometria. O sistema calcula TMB, GEB, GET e meta energética para apoiar o plano, sempre com decisão profissional." icon={Gauge} /> : null}
        {abaAtiva === "historico" ? <HistoricoAvaliacoesNutri empresaId={empresaId} prontuario={prontuario} /> : null}
        {abaAtiva === "evolucao" ? <PainelEvolucaoClinicaNutri empresaId={empresaId} prontuario={prontuario} /> : null}
      </div>
    </section>
  );
}

function PainelEvolucaoClinicaNutri({ empresaId, prontuario }: { empresaId: string; prontuario: ProntuarioNutriPro }) {
  const pacienteId = prontuario.paciente.id;
  const avaliacoesQuery = useQuery({
    queryKey: ["nutri-pro-avaliacoes-antropometricas", empresaId, pacienteId],
    queryFn: () => listarAvaliacoesAntropometricasNutriPro({ empresaId, pacienteId }),
    enabled: Boolean(empresaId && pacienteId)
  });
  const examesQuery = useQuery({
    queryKey: ["nutri-pro-exames-avancados", empresaId, pacienteId],
    queryFn: () => listarExamesAvancadosNutriPro({ empresaId, pacienteId }),
    enabled: Boolean(empresaId && pacienteId)
  });
  const evolucaoQuery = useQuery({
    queryKey: ["nutri-pro-evolucao", empresaId, pacienteId],
    queryFn: () => listarEvolucaoNutriPro({ empresaId, pacienteId }),
    enabled: Boolean(empresaId && pacienteId)
  });
  const metasQuery = useQuery({
    queryKey: ["nutri-pro-metas", empresaId, pacienteId],
    queryFn: () => listarMetasNutriPro({ empresaId, pacienteId }),
    enabled: Boolean(empresaId && pacienteId)
  });
  const avaliacoes = [...(avaliacoesQuery.data?.itens ?? [])].sort((a, b) => new Date(a.criadoEm).getTime() - new Date(b.criadoEm).getTime());
  const exames = examesQuery.data?.itens ?? [];
  const evolucoes = evolucaoQuery.data?.itens ?? [];
  const metas = metasQuery.data?.itens ?? [];
  const primeiraAvaliacao = avaliacoes[0] ?? null;
  const ultimaAvaliacao = avaliacoes[avaliacoes.length - 1] ?? null;
  const pesoMaximo = Math.max(1, ...avaliacoes.map((avaliacao) => avaliacao.pesoKg));
  const variacaoPeso = primeiraAvaliacao && ultimaAvaliacao ? ultimaAvaliacao.pesoKg - primeiraAvaliacao.pesoKg : 0;
  const carregando = avaliacoesQuery.isLoading || examesQuery.isLoading || evolucaoQuery.isLoading || metasQuery.isLoading;

  if (carregando) {
    return <EstadoCarregandoNutri texto="Carregando evolução clínica" />;
  }

  return (
    <section className="grid gap-4">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <CampoPreparado label="Peso atual" value={ultimaAvaliacao ? `${formatarDecimal(ultimaAvaliacao.pesoKg)} kg` : "Sem avaliação"} />
        <CampoPreparado label="Variação no período" value={avaliacoes.length > 1 ? `${variacaoPeso >= 0 ? "+" : ""}${formatarDecimal(variacaoPeso)} kg` : "Aguardando 2 registros"} />
        <CampoPreparado label="Exames acompanhados" value={formatarNumero(exames.length)} />
        <CampoPreparado label="Metas monitoradas" value={formatarNumero(metas.length)} />
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <section className="rounded-lg border bg-background p-4">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-card-foreground">Gráfico longitudinal de peso</p>
              <p className="mt-1 text-xs text-muted-foreground">Últimos registros antropométricos do paciente.</p>
            </div>
            <Activity className="h-5 w-5 text-emerald-800" />
          </div>
          <div className="mt-4 grid gap-3">
            {avaliacoes.length ? (
              avaliacoes.slice(-8).map((avaliacao) => (
                <div key={avaliacao.id} className="grid gap-1">
                  <div className="flex items-center justify-between gap-3 text-xs font-medium text-muted-foreground">
                    <span>{formatarDataCurta(avaliacao.criadoEm)}</span>
                    <span>{formatarDecimal(avaliacao.pesoKg)} kg · IMC {formatarDecimal(avaliacao.imc)}</span>
                  </div>
                  <div className="overflow-hidden rounded-full border bg-white">
                    <span className="block h-3 rounded-full bg-emerald-500" style={{ width: `${Math.max(8, (avaliacao.pesoKg / pesoMaximo) * 100)}%` }} />
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-md border bg-white p-3 text-sm text-muted-foreground">Nenhum ponto clínico para montar gráfico ainda.</div>
            )}
          </div>
        </section>

        <section className="rounded-lg border bg-background p-4">
          <p className="text-sm font-semibold text-card-foreground">Timeline clínica</p>
          <div className="mt-4 grid gap-2">
            {evolucoes.length ? evolucoes.map((item) => <LinhaEvolucaoNutri key={`${item.tipo}-${item.data}-${item.titulo}`} item={item} />) : <div className="rounded-md border bg-white p-3 text-sm text-muted-foreground">Nenhum evento de evolução registrado ainda.</div>}
          </div>
        </section>

        <section className="rounded-lg border bg-background p-4">
          <p className="text-sm font-semibold text-card-foreground">Exames e marcadores</p>
          <div className="mt-4 grid gap-2">
            {exames.length ? exames.map((exame) => <LinhaExameAvancadoNutri key={exame.id} exame={exame} />) : <div className="rounded-md border bg-white p-3 text-sm text-muted-foreground">Nenhum exame avançado cadastrado.</div>}
          </div>
        </section>

        <section className="rounded-lg border bg-background p-4">
          <p className="text-sm font-semibold text-card-foreground">Metas e comparação de período</p>
          <div className="mt-4 grid gap-2">
            {metas.length ? metas.map((meta) => <LinhaMetaNutri key={meta.id} meta={meta} />) : <div className="rounded-md border bg-white p-3 text-sm text-muted-foreground">Nenhuma meta configurada para comparar evolução.</div>}
          </div>
        </section>
      </div>
    </section>
  );
}

function LinhaEvolucaoNutri({ item }: { item: EvolucaoNutriPro }) {
  return (
    <article className="rounded-md border bg-white p-3 text-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <p className="font-semibold text-card-foreground">{item.titulo}</p>
        <span className="rounded-md border bg-background px-2 py-1 text-xs font-semibold text-muted-foreground">{item.status}</span>
      </div>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">{item.descricao}</p>
      <p className="mt-2 text-xs font-medium text-muted-foreground">{item.tipo} · {formatarDataHora(item.data)}</p>
    </article>
  );
}

function LinhaExameAvancadoNutri({ exame }: { exame: ExameAvancadoNutriPro }) {
  return (
    <article className="rounded-md border bg-white p-3 text-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <p className="font-semibold text-card-foreground">{exame.nome}</p>
        <span className="rounded-md border bg-background px-2 py-1 text-xs font-semibold text-muted-foreground">{exame.status}</span>
      </div>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">
        {formatarDecimal(exame.valor)} {exame.unidadeMedida} · {formatarDataCurta(exame.dataExame)}
      </p>
      {exame.observacoes ? <p className="mt-2 text-xs leading-5 text-muted-foreground">{exame.observacoes}</p> : null}
    </article>
  );
}

function AreaDocumentosNutri({ empresaId, prontuario }: { empresaId: string; prontuario: ProntuarioNutriPro }) {
  const [abaDocumentoAtiva, definirAbaDocumentoAtiva] = useState<"exames" | "prescricoes" | "documentos">("exames");
  const abasDocumento: Array<{ id: "exames" | "prescricoes" | "documentos"; label: string }> = [
    { id: "exames", label: "Exames" },
    { id: "prescricoes", label: "Prescrições" },
    { id: "documentos", label: "Histórico" }
  ];

  return (
    <section className="min-w-0 overflow-hidden rounded-lg border bg-white p-4 shadow-sm">
      <div className="border-b pb-4">
        <p className="text-sm font-semibold text-sky-800">Área de documentos</p>
        <h5 className="mt-1 text-base font-semibold text-card-foreground">Documentos profissionais prontos para rastrear e entregar</h5>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">Emita solicitações, prescrições e PDFs com histórico organizado, mantendo cada documento vinculado ao paciente e ao contexto do atendimento.</p>
      </div>
      <div className="mt-4">
        <AbasNutri abas={abasDocumento} ativa={abaDocumentoAtiva} onSelecionar={definirAbaDocumentoAtiva} />
      </div>
      <div className="mt-4">
        {abaDocumentoAtiva === "exames" ? <FluxoExamesLaboratoriais empresaId={empresaId} prontuario={prontuario} /> : null}
        {abaDocumentoAtiva === "prescricoes" ? <FluxoPrescricoes empresaId={empresaId} prontuario={prontuario} /> : null}
        {abaDocumentoAtiva === "documentos" ? <DocumentosGeraisNutri empresaId={empresaId} prontuario={prontuario} /> : null}
      </div>
    </section>
  );
}

function DocumentosGeraisNutri({ empresaId, prontuario }: { empresaId: string; prontuario: ProntuarioNutriPro }) {
  const documentosQuery = useQuery({
    queryKey: ["nutri-pro-documentos", empresaId, prontuario.paciente.id, "TODOS"],
    queryFn: () => listarDocumentosProfissionaisNutriPro({ empresaId, pacienteId: prontuario.paciente.id }),
    enabled: Boolean(empresaId && prontuario.paciente.id)
  });
  return (
    <ListaDocumentosNutri
      titulo="Documentos do paciente"
      documentos={documentosQuery.data?.itens ?? []}
      carregando={documentosQuery.isLoading}
      vazio="Nenhum documento profissional registrado para este paciente."
    />
  );
}

function HistoricoAvaliacoesNutri({ empresaId, prontuario }: { empresaId: string; prontuario: ProntuarioNutriPro }) {
  const avaliacoesQuery = useQuery({
    queryKey: ["nutri-pro-avaliacoes-antropometricas", empresaId, prontuario.paciente.id],
    queryFn: () => listarAvaliacoesAntropometricasNutriPro({ empresaId, pacienteId: prontuario.paciente.id }),
    enabled: Boolean(empresaId && prontuario.paciente.id)
  });
  const avaliacoes = avaliacoesQuery.data?.itens ?? [];
  return (
    <section className="rounded-lg border bg-background p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-card-foreground">Histórico de avaliações</p>
        {avaliacoesQuery.isLoading ? <LoaderCircle className="h-4 w-4 animate-spin text-muted-foreground" /> : null}
      </div>
      <div className="mt-3 grid gap-2">
        {avaliacoes.length ? avaliacoes.map((avaliacao) => <LinhaAvaliacaoNutri key={avaliacao.id} avaliacao={avaliacao} />) : <div className="rounded-md border bg-white p-3 text-sm text-muted-foreground">Nenhuma avaliação registrada ainda.</div>}
      </div>
    </section>
  );
}

function ResumoAgendaNutri({ icon: Icon, label, value, description }: { icon: Icone; label: string; value: number; description: string }) {
  return (
    <article className="rounded-lg border border-sky-100 bg-sky-50/60 p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white text-sky-800">
          <Icon className="h-5 w-5" />
        </span>
        <span className="rounded-md border bg-white px-2 py-1 text-xs font-semibold text-sky-800">Agenda</span>
      </div>
      <p className="mt-4 text-sm font-medium text-muted-foreground">{label}</p>
      <p className="mt-1 text-2xl font-semibold text-card-foreground">{formatarNumero(value)}</p>
      <p className="mt-2 text-xs leading-5 text-muted-foreground">{description}</p>
    </article>
  );
}

function ListaAgendaNutri({
  agenda,
  carregando,
  vazio,
  compacta = false
}: {
  agenda: CompromissoAgendaNutriPro[];
  carregando: boolean;
  vazio: string;
  compacta?: boolean;
}) {
  if (carregando) {
    return <EstadoCarregandoNutri texto="Carregando agenda" />;
  }

  if (!agenda.length) {
    return <div className="rounded-md border bg-white p-4 text-sm leading-6 text-muted-foreground">{vazio}</div>;
  }

  return (
    <div className={cn("mt-4 grid gap-2", compacta ? "" : "md:grid-cols-2")}>
      {agenda.map((compromisso) => (
        <article key={compromisso.id} className="rounded-lg border bg-white p-3 text-sm">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-semibold text-card-foreground">{formatarAgendaPeriodo(compromisso.inicio, compromisso.fim)}</p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">{compromisso.profissionalNome}</p>
            </div>
            <span className={cn("shrink-0 rounded-md border px-2 py-1 text-xs font-semibold", classeStatusAgenda(compromisso.status))}>
              {rotuloStatusAgenda(compromisso.status)}
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
            <span className="rounded-md border bg-background px-2 py-1">{rotuloTipoAgenda(compromisso.tipo)}</span>
            {compromisso.sala ? <span className="rounded-md border bg-background px-2 py-1">{compromisso.sala}</span> : null}
          </div>
          {compromisso.observacoes ? <p className="mt-3 line-clamp-2 text-xs leading-5 text-muted-foreground">{compromisso.observacoes}</p> : null}
        </article>
      ))}
    </div>
  );
}

function EstadoCarregandoNutri({ texto }: { texto: string }) {
  return (
    <div className="flex min-h-28 items-center justify-center rounded-md border bg-background text-sm text-muted-foreground">
      <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
      {texto}
    </div>
  );
}

function PainelSimplesNutri({ titulo, descricao, icon: Icon }: { titulo: string; descricao: string; icon: Icone }) {
  return (
    <section className="rounded-lg border border-sky-100 bg-sky-50/60 p-4">
      <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white text-sky-800">
        <Icon className="h-5 w-5" />
      </span>
      <h5 className="mt-4 text-base font-semibold text-card-foreground">{titulo}</h5>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{descricao}</p>
    </section>
  );
}

function CardAcompanhamentoNutri({ icon: Icon, titulo, valor, detalhe }: { icon: Icone; titulo: string; valor: number; detalhe: string }) {
  return (
    <article className="rounded-lg border bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-emerald-50 text-emerald-800">
          <Icon className="h-5 w-5" />
        </span>
        <span className="text-2xl font-semibold text-card-foreground">{formatarNumero(valor)}</span>
      </div>
      <p className="mt-3 text-sm font-semibold text-card-foreground">{titulo}</p>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">{detalhe}</p>
    </article>
  );
}

function SinalAdesaoNutri({ label, valor, detalhe }: { label: string; valor: string; detalhe: string }) {
  return (
    <div className="rounded-md border bg-white p-3">
      <p className="text-xs font-semibold text-muted-foreground">{label}</p>
      <p className="mt-1 text-lg font-semibold text-card-foreground">{valor}</p>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">{detalhe}</p>
    </div>
  );
}

function PainelListaAcompanhamento({
  titulo,
  carregando,
  vazio,
  acao,
  onAcao,
  acaoDesabilitada,
  children
}: {
  titulo: string;
  carregando: boolean;
  vazio: string;
  acao?: string;
  onAcao?: () => void;
  acaoDesabilitada?: boolean;
  children: ReactNode;
}) {
  const possuiConteudo = Array.isArray(children) ? children.length > 0 : Boolean(children);

  return (
    <section className="rounded-lg border bg-white p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-semibold text-card-foreground">{titulo}</p>
        {acao && onAcao ? (
          <button
            type="button"
            onClick={onAcao}
            disabled={acaoDesabilitada}
            className="inline-flex h-9 items-center justify-center rounded-md border bg-background px-3 text-xs font-semibold text-card-foreground transition-colors hover:border-primary/50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {acao}
          </button>
        ) : null}
      </div>
      <div className="mt-3 grid gap-2">
        {carregando ? <EstadoCarregandoNutri texto={`Carregando ${titulo.toLowerCase()}`} /> : possuiConteudo ? children : <div className="rounded-md border bg-background p-3 text-sm text-muted-foreground">{vazio}</div>}
      </div>
    </section>
  );
}

function LinhaRegistroDiarioNutri({ registro }: { registro: RegistroDiarioNutriPro }) {
  return (
    <article className="rounded-md border bg-background p-3 text-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <p className="font-semibold text-card-foreground">{registro.refeicaoNome ?? "Registro alimentar"}</p>
        <span className={cn("rounded-md border px-2 py-1 text-xs font-semibold", registro.statusRevisao === "REVISADO" ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-800")}>
          {registro.statusRevisao === "REVISADO" ? "Revisado" : "Pendente"}
        </span>
      </div>
      <p className="mt-2 text-xs leading-5 text-muted-foreground">{registro.texto}</p>
      {registro.parecerProfissional ? <p className="mt-2 rounded-md border bg-white p-2 text-xs leading-5 text-emerald-900">{registro.parecerProfissional}</p> : null}
      <p className="mt-2 text-xs font-medium text-muted-foreground">{formatarDataHora(registro.registradoEm)}</p>
    </article>
  );
}

function LinhaMetaNutri({ meta }: { meta: MetaNutriPro }) {
  return (
    <article className="rounded-md border bg-background p-3 text-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <p className="font-semibold text-card-foreground">{rotuloTipoMetaNutri(meta.tipo)}</p>
        <span className="rounded-md border bg-white px-2 py-1 text-xs font-semibold text-emerald-800">{meta.status}</span>
      </div>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">
        {meta.descricao} · meta {formatarDecimal(meta.valorMeta)} {meta.unidade ?? ""}
      </p>
    </article>
  );
}

function LinhaMensagemNutri({ mensagem }: { mensagem: MensagemNutriPro }) {
  return (
    <article className="rounded-md border bg-background p-3 text-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <p className="font-semibold text-card-foreground">{mensagem.remetenteNome}</p>
        <span className="rounded-md border bg-white px-2 py-1 text-xs font-semibold text-muted-foreground">{mensagem.remetenteTipo}</span>
      </div>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">{mensagem.texto}</p>
      <p className="mt-2 text-xs font-medium text-muted-foreground">{mensagem.contexto ?? "Acompanhamento"} · {formatarDataHora(mensagem.enviadaEm)}</p>
    </article>
  );
}

function ResumoPlanoCompacto({ plano }: { plano: PlanoAlimentarNutriPro }) {
  return (
    <section className="rounded-lg border border-lime-200 bg-lime-50/70 p-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-lime-950">{plano.objetivo}</p>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-lime-950/80">{plano.descricao ?? "Plano alimentar com refeições e macros calculados automaticamente."}</p>
        </div>
        <span className="w-fit rounded-md border border-lime-300 bg-white px-2 py-1 text-xs font-semibold text-lime-800">{plano.statusRotulo}</span>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <CampoPreparado label="Energia diária" value={formatarKcal(plano.energiaTotalKcal)} />
        <CampoPreparado label="Proteínas" value={formatarMacro(plano.proteinasTotal)} />
        <CampoPreparado label="Carboidratos" value={formatarMacro(plano.carboidratosTotal)} />
        <CampoPreparado label="Lipídios" value={formatarMacro(plano.lipidiosTotal)} />
      </div>
    </section>
  );
}

function ListaPlanosNutri({ planos }: { planos: PlanoAlimentarNutriPro[] }) {
  return (
    <section className="rounded-lg border bg-background p-4">
      <p className="text-sm font-semibold text-card-foreground">Planos alimentares</p>
      <div className="mt-3 grid gap-2">
        {planos.length ? planos.map((plano) => <LinhaPlanoAlimentar key={plano.id} plano={plano} />) : <div className="rounded-md border bg-white p-3 text-sm text-muted-foreground">Nenhum plano alimentar registrado ainda.</div>}
      </div>
    </section>
  );
}

function ListaRefeicoesPlano({ plano }: { plano: PlanoAlimentarNutriPro }) {
  return (
    <section className="grid gap-3">
      {plano.refeicoes.map((refeicao) => (
        <article key={refeicao.id} className="rounded-lg border bg-background p-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-card-foreground">
                {refeicao.nome}
                {refeicao.horario ? <span className="font-medium text-muted-foreground"> · {refeicao.horario}</span> : null}
              </p>
              {refeicao.observacoes ? <p className="mt-1 text-xs leading-5 text-muted-foreground">{refeicao.observacoes}</p> : null}
            </div>
            <span className="w-fit rounded-md border bg-white px-2 py-1 text-xs font-semibold text-emerald-800">{formatarKcal(refeicao.energiaTotalKcal)}</span>
          </div>
          <div className="mt-3 grid gap-2">
            {refeicao.itens.map((item) => (
              <div key={item.id} className="grid gap-2 rounded-md border bg-white p-3 text-sm md:grid-cols-[minmax(0,1fr)_auto]">
                <div className="min-w-0">
                  <p className="font-semibold text-card-foreground">
                    {item.nome}
                    <span className="ml-2 rounded-md border bg-background px-2 py-0.5 text-xs font-semibold text-muted-foreground">{item.tipoItemRotulo}</span>
                  </p>
                  <p className="mt-1 text-xs leading-5 text-muted-foreground">
                    {formatarDecimal(item.quantidade)} {item.unidadeMedida}
                    {item.grupo ? ` · ${item.grupo}` : ""}
                    {item.observacoes ? ` · ${item.observacoes}` : ""}
                  </p>
                </div>
                <p className="text-xs font-semibold text-muted-foreground md:text-right">
                  {formatarKcal(item.energiaKcal)} · P {formatarMacro(item.proteinas)} · C {formatarMacro(item.carboidratos)} · L {formatarMacro(item.lipidios)}
                </p>
              </div>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}

function ResumoMacrosPlano({ plano }: { plano: PlanoAlimentarNutriPro }) {
  const totalMacros = plano.proteinasTotal + plano.carboidratosTotal + plano.lipidiosTotal;
  const macros = [
    { label: "Proteínas", valor: plano.proteinasTotal, cor: "bg-emerald-500" },
    { label: "Carboidratos", valor: plano.carboidratosTotal, cor: "bg-sky-500" },
    { label: "Lipídios", valor: plano.lipidiosTotal, cor: "bg-amber-500" }
  ];

  return (
    <section className="rounded-lg border bg-background p-4">
      <p className="text-sm font-semibold text-card-foreground">Resumo de macronutrientes</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <CampoPreparado label="Energia diária" value={formatarKcal(plano.energiaTotalKcal)} />
        {macros.map((macro) => <CampoPreparado key={macro.label} label={macro.label} value={formatarMacro(macro.valor)} />)}
      </div>
      <div className="mt-4 overflow-hidden rounded-full border bg-white">
        <div className="flex h-4">
          {macros.map((macro) => (
            <span key={macro.label} className={macro.cor} style={{ width: `${totalMacros > 0 ? (macro.valor / totalMacros) * 100 : 0}%` }} />
          ))}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {macros.map((macro) => (
          <span key={macro.label} className="rounded-md border bg-white px-2 py-1 text-xs font-semibold text-muted-foreground">{macro.label}: {formatarMacro(macro.valor)}</span>
        ))}
      </div>
    </section>
  );
}

function PainelPublicacaoPlano({
  plano,
  planoPublicado,
  publicando,
  onPublicar
}: {
  plano: PlanoAlimentarNutriPro | null;
  planoPublicado: PlanoAlimentarNutriPro | null;
  publicando: boolean;
  onPublicar: () => void;
}) {
  return (
    <section className="grid gap-3 rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-start">
      <div>
        <p className="text-sm font-semibold text-emerald-950">Publicação no portal e app</p>
        <p className="mt-2 text-sm leading-6 text-emerald-950/80">
          O plano ativo aparece para o paciente com refeições, horários, suplementos e observações. Ao publicar um novo plano, o ativo anterior vira histórico.
        </p>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          <CampoPreparado label="Plano em edição" value={plano?.objetivo ?? "Nenhum plano selecionado"} />
          <CampoPreparado label="Publicado agora" value={planoPublicado?.objetivo ?? "Nenhum plano publicado"} />
        </div>
      </div>
      <button
        type="button"
        disabled={!plano || publicando}
        onClick={onPublicar}
        className="inline-flex h-10 shrink-0 items-center justify-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {publicando ? "Publicando" : "Publicar no portal/app"}
      </button>
    </section>
  );
}

function ListaComprasPlano({ listaCompras }: { listaCompras: ListaComprasNutriPro | null }) {
  if (!listaCompras) {
    return <EstadoNutriPro titulo="Lista de compras indisponível" descricao="Publique um plano alimentar ativo para gerar a lista de compras do paciente." />;
  }

  return (
    <section className="rounded-lg border bg-background p-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-card-foreground">Lista de compras</p>
          <p className="mt-1 text-xs text-muted-foreground">{listaCompras.objetivoPlano} · gerada em {formatarDataHora(listaCompras.geradoEm)}</p>
        </div>
        <span className="w-fit rounded-md border bg-white px-2 py-1 text-xs font-semibold text-emerald-800">Compartilhável no portal/app</span>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {listaCompras.grupos.length ? (
          listaCompras.grupos.map((grupo) => (
            <article key={grupo.categoria} className="rounded-lg border bg-white p-3">
              <p className="text-sm font-semibold text-card-foreground">{grupo.categoria}</p>
              <div className="mt-3 grid gap-2">
                {grupo.itens.map((item) => (
                  <div key={`${grupo.categoria}-${item.nome}-${item.unidadeMedida}`} className="rounded-md border bg-background p-3 text-sm">
                    <p className="font-semibold text-card-foreground">{item.nome}</p>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      {formatarDecimal(item.quantidade)} {item.unidadeMedida}
                      {item.refeicoes ? ` · ${item.refeicoes}` : ""}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-md border bg-white p-3 text-sm text-muted-foreground">Nenhum alimento encontrado no plano publicado.</div>
        )}
      </div>
    </section>
  );
}

function BibliotecaProfissionalNutri({
  empresaId,
  pacienteId,
  plano,
  criandoDocumento,
  onCriarDocumento
}: {
  empresaId: string;
  pacienteId: string;
  plano: PlanoAlimentarNutriPro | null;
  criandoDocumento: boolean;
  onCriarDocumento: () => void;
}) {
  const queryClient = useQueryClient();
  const materiaisQuery = useQuery({
    queryKey: ["nutri-pro-materiais-educativos", empresaId, pacienteId, plano?.id],
    queryFn: () => listarMateriaisEducativosNutriPro({ empresaId, pacienteId, planoId: plano?.id ?? "" }),
    enabled: Boolean(empresaId && pacienteId && plano?.id)
  });
  const criarMaterialMutation = useMutation({
    mutationFn: () => {
      if (!plano) {
        throw new Error("Plano alimentar não selecionado.");
      }
      return criarMaterialEducativoNutriPro({
        empresaId,
        pacienteId,
        planoId: plano.id,
        dados: {
          tipo: "ORIENTACAO",
          titulo: "Guia de adesão ao plano alimentar",
          objetivo: plano.objetivo,
          conteudo: [
            "Orientações práticas para melhorar adesão ao plano:",
            "- registrar diário alimentar nos dias combinados;",
            "- avisar fome, saciedade, sintomas ou dificuldade de preparo;",
            "- manter hidratação e horários prioritários;",
            "- retornar para ajuste antes de abandonar o plano."
          ].join("\n"),
          observacoes: "Material gerado pelo AtendePro para apoio profissional e exportação segura."
        }
      });
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["nutri-pro-materiais-educativos", empresaId, pacienteId, plano?.id] })
  });
  const materiais = materiaisQuery.data?.itens ?? [];

  return (
    <section className="rounded-lg border border-lime-200 bg-lime-50/70 p-4">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <p className="text-sm font-semibold text-lime-950">Biblioteca profissional Nutri exportável</p>
          <p className="mt-1 text-sm leading-6 text-lime-950/80">Materiais, receitas e orientações ficam vinculados ao plano e podem ser empacotados no documento com carimbo profissional.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => criarMaterialMutation.mutate()}
            disabled={!plano || criarMaterialMutation.isPending}
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-md border border-lime-300 bg-white px-4 text-sm font-semibold text-lime-950 transition-colors hover:border-lime-500 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {criarMaterialMutation.isPending ? "Criando material" : "Criar orientação"}
          </button>
          <button
            type="button"
            onClick={onCriarDocumento}
            disabled={!plano || criandoDocumento}
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {criandoDocumento ? "Exportando" : "Exportar com carimbo"}
          </button>
        </div>
      </div>
      {criarMaterialMutation.isError ? <p className="mt-3 text-sm font-medium text-destructive">Não foi possível criar o material educativo.</p> : null}
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {materiaisQuery.isLoading ? (
          <EstadoCarregandoNutri texto="Carregando biblioteca profissional" />
        ) : materiais.length ? (
          materiais.map((material) => <LinhaMaterialEducativoNutri key={material.id} material={material} />)
        ) : (
          <div className="rounded-md border bg-white p-3 text-sm leading-6 text-muted-foreground">Nenhum material vinculado a este plano ainda. Crie uma orientação para entregar um pós-consulta mais completo.</div>
        )}
      </div>
    </section>
  );
}

function LinhaMaterialEducativoNutri({ material }: { material: MaterialEducativoNutriPro }) {
  return (
    <article className="rounded-md border bg-white p-3 text-sm">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <p className="font-semibold text-card-foreground">{material.titulo}</p>
        <span className="rounded-md border bg-lime-50 px-2 py-1 text-xs font-semibold text-lime-800">{material.tipo}</span>
      </div>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">{material.objetivo ?? "Orientação profissional"}</p>
      <p className="mt-2 line-clamp-3 text-xs leading-5 text-muted-foreground">{material.conteudo}</p>
      <p className="mt-2 text-xs font-medium text-muted-foreground">Criado em {formatarDataHora(material.criadoEm)}</p>
    </article>
  );
}

function CardIndicadorComercialNutri({ indicador }: { indicador: IndicadorComercialNutriPro }) {
  const Icon = iconesIndicadoresComerciais[indicador.codigo] ?? Sparkles;

  return (
    <article className={cn("rounded-lg border p-4 shadow-sm", classeStatusComercialNutri(indicador.status))}>
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white text-emerald-800">
          <Icon className="h-5 w-5" />
        </span>
        <span className="rounded-md border bg-white px-2 py-1 text-xs font-semibold text-muted-foreground">{rotuloStatusComercialNutri(indicador.status)}</span>
      </div>
      <p className="mt-4 text-sm font-medium text-muted-foreground">{indicador.titulo}</p>
      <p className="mt-1 text-2xl font-semibold text-card-foreground">{formatarValorComercialNutri(indicador.valor, indicador.unidade)}</p>
      <p className="mt-2 text-xs leading-5 text-muted-foreground">{indicador.descricao}</p>
    </article>
  );
}

function LinhaOportunidadeComercialNutri({ oportunidade }: { oportunidade: OportunidadeComercialNutriPro }) {
  return (
    <article className="rounded-lg border bg-background p-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-card-foreground">{oportunidade.pacienteNome}</p>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">{oportunidade.descricao}</p>
        </div>
        <span className={cn("w-fit rounded-md border px-2 py-1 text-xs font-semibold", oportunidade.prioridade === "ALTA" ? "border-amber-200 bg-amber-50 text-amber-900" : "border-sky-200 bg-sky-50 text-sky-900")}>
          {oportunidade.prioridade}
        </span>
      </div>
      <div className="mt-3 grid gap-2 text-xs leading-5 text-muted-foreground sm:grid-cols-2">
        <p className="rounded-md border bg-white p-3">{oportunidade.acaoRecomendada}</p>
        <p className="rounded-md border bg-white p-3">{oportunidade.evidencia}</p>
      </div>
    </article>
  );
}

function CardPrecificacaoComercialNutri({ precificacao }: { precificacao: PrecificacaoComercialNutriPro }) {
  return (
    <article className="rounded-lg border bg-background p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-card-foreground">{precificacao.titulo}</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">{precificacao.descricao}</p>
        </div>
        <BadgeDollarSign className="h-5 w-5 shrink-0 text-emerald-800" />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        <div className="rounded-md border bg-white p-3">
          <p className="text-xs font-medium text-muted-foreground">Minimo</p>
          <p className="mt-1 text-lg font-semibold text-card-foreground">{formatarMoedaNutri(precificacao.precoMinimo)}</p>
        </div>
        <div className="rounded-md border border-emerald-200 bg-emerald-50 p-3">
          <p className="text-xs font-medium text-emerald-900">Recomendado</p>
          <p className="mt-1 text-lg font-semibold text-emerald-950">{formatarMoedaNutri(precificacao.precoRecomendado)}</p>
        </div>
      </div>
      <p className="mt-3 text-xs font-semibold text-muted-foreground">Margem alvo {formatarPercentualNutri(precificacao.margemAlvoPercentual)}</p>
    </article>
  );
}

function LinhaRenovacaoComercialNutri({ renovacao }: { renovacao: RenovacaoComercialNutriPro }) {
  return (
    <article className="rounded-md border bg-background p-3">
      <div className="flex items-start justify-between gap-2">
        <p className="min-w-0 text-sm font-semibold text-card-foreground">{renovacao.pacienteNome}</p>
        <span className={cn("shrink-0 rounded-md border px-2 py-1 text-xs font-semibold", classeRenovacaoComercialNutri(renovacao.status))}>{rotuloRenovacaoComercialNutri(renovacao.status)}</span>
      </div>
      <p className="mt-2 text-xs leading-5 text-muted-foreground">{renovacao.descricao}</p>
      <p className="mt-2 text-xs font-medium leading-5 text-card-foreground">{renovacao.proximaAcao}</p>
    </article>
  );
}

function CardTemplateComercialNutri({ template }: { template: TemplateComunicacaoNutriPro }) {
  function copiarTemplate() {
    void navigator.clipboard?.writeText(template.texto);
  }

  return (
    <article className="rounded-lg border bg-background p-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-card-foreground">{template.titulo}</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">{template.contexto}</p>
        </div>
        <button
          type="button"
          onClick={copiarTemplate}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border bg-white text-emerald-800 transition-colors hover:border-emerald-400"
          aria-label={`Copiar template ${template.titulo}`}
          title="Copiar"
        >
          <Copy className="h-4 w-4" />
        </button>
      </div>
      <p className="mt-3 line-clamp-4 text-xs leading-5 text-muted-foreground">{template.texto}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="rounded-md border bg-white px-2 py-1 text-xs font-semibold text-muted-foreground">{template.exigeAprovacaoHumana ? "Aprovacao humana" : "Livre"}</span>
        <span className="rounded-md border bg-white px-2 py-1 text-xs font-semibold text-muted-foreground">{template.envioAutomatico ? "Envio automatico" : "Sem envio automatico"}</span>
      </div>
    </article>
  );
}

function CardIndicadorNutri({ indicador }: { indicador: IndicadorNutriPro }) {
  const Icon = iconesIndicadores[indicador.codigo] ?? Sparkles;
  const destaque = classeStatusIndicador(indicador.status);

  return (
    <article className={cn("rounded-lg border p-4 shadow-sm", destaque)}>
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white text-emerald-800">
          <Icon className="h-5 w-5" />
        </span>
        <span className="rounded-md border bg-white px-2 py-1 text-xs font-semibold text-muted-foreground">{rotuloStatus(indicador.status)}</span>
      </div>
      <p className="mt-4 text-sm font-medium text-muted-foreground">{indicador.titulo}</p>
      <p className="mt-1 text-2xl font-semibold text-card-foreground">{formatarNumero(indicador.valor)}</p>
      <p className="mt-2 text-xs leading-5 text-muted-foreground">{indicador.descricao}</p>
    </article>
  );
}

function GrupoNutri({ titulo, itens }: { titulo: string; itens: IndicadorNutriPro[] }) {
  return (
    <div className={cn("rounded-lg border bg-white p-4", classeCardDashboardNutriPremium)}>
      <p className="text-sm font-semibold text-card-foreground">{titulo}</p>
      <div className="mt-3 grid gap-2">
        {itens.map((indicador) => {
          const Icon = iconesIndicadores[indicador.codigo] ?? Sparkles;
          return (
            <div key={indicador.codigo} className="flex items-start justify-between gap-3 rounded-md border bg-background p-3 shadow-[0_10px_24px_rgba(15,23,42,0.07)]">
              <span className="flex min-w-0 items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-card-foreground">{indicador.titulo}</span>
                  <span className="mt-1 block text-xs leading-5 text-muted-foreground">{indicador.descricao}</span>
                </span>
              </span>
              <span className="shrink-0 text-lg font-semibold text-card-foreground">{formatarNumero(indicador.valor)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CardAtalhoNutri({
  atalho,
  principal = false,
  onClick,
  desabilitado = false
}: {
  atalho: AtalhoNutriPro;
  principal?: boolean;
  onClick?: () => void;
  desabilitado?: boolean;
}) {
  const Icon = iconesAtalhos[atalho.codigo] ?? Sparkles;
  const texto = textoAtalhoDashboardNutri(atalho);

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={desabilitado}
      className={cn(
        "group min-h-24 rounded-lg border bg-background p-4 text-left shadow-[0_12px_28px_rgba(15,23,42,0.09)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-70",
        classeCardDashboardNutriInterativoSuave,
        principal ? "border-emerald-300 bg-emerald-50/70 hover:border-emerald-500" : "hover:border-primary/45"
      )}
      aria-label={`${texto.titulo}: ${rotuloStatusAtalho(atalho.status)}`}
    >
      <span className="flex items-start justify-between gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white text-emerald-800 shadow-[0_10px_24px_rgba(15,118,110,0.12)]">
          <Icon className="h-5 w-5" />
        </span>
        <ChevronRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
      </span>
      <span className="mt-3 block text-sm font-semibold text-card-foreground">{texto.titulo}</span>
      <span className="mt-2 block text-xs leading-5 text-muted-foreground">{texto.descricao}</span>
      <span className="mt-3 inline-flex rounded-md border bg-white px-2 py-1 text-xs font-semibold text-emerald-800">{rotuloStatusAtalho(atalho.status)}</span>
    </button>
  );
}

function FluxoAvaliacaoEGastoEnergetico({ empresaId, prontuario }: { empresaId: string; prontuario: ProntuarioNutriPro }) {
  const queryClient = useQueryClient();
  const idadeInicial = prontuario.paciente.idade ?? 30;
  const [formulario, setFormulario] = useState<FormularioAvaliacaoNutri>({
    pesoKg: "70",
    alturaCm: "168",
    idade: String(idadeInicial),
    sexo: "FEMININO",
    objetivo: "MANUTENCAO",
    fatorAtividade: "1.40",
    observacoes: ""
  });

  useEffect(() => {
    setFormulario((estadoAtual) => ({ ...estadoAtual, idade: String(idadeInicial) }));
  }, [idadeInicial, prontuario.paciente.id]);

  const avaliacoesQuery = useQuery({
    queryKey: ["nutri-pro-avaliacoes-antropometricas", empresaId, prontuario.paciente.id],
    queryFn: () => listarAvaliacoesAntropometricasNutriPro({ empresaId, pacienteId: prontuario.paciente.id }),
    enabled: Boolean(empresaId && prontuario.paciente.id)
  });

  const criarAvaliacaoMutation = useMutation({
    mutationFn: (dados: CriarAvaliacaoAntropometricaNutriProInput) =>
      criarAvaliacaoAntropometricaNutriPro({
        empresaId,
        pacienteId: prontuario.paciente.id,
        dados
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-avaliacoes-antropometricas", empresaId, prontuario.paciente.id] });
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-prontuario", empresaId, prontuario.paciente.id] });
    }
  });

  const avaliacoes = avaliacoesQuery.data?.itens ?? [];
  const avaliacaoMaisRecente = criarAvaliacaoMutation.data ?? avaliacoes[0] ?? null;

  function atualizarCampo(campo: keyof FormularioAvaliacaoNutri, valor: string) {
    setFormulario((estadoAtual) => ({ ...estadoAtual, [campo]: valor }));
  }

  function registrarAvaliacao(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    criarAvaliacaoMutation.mutate({
      pesoKg: Number(formulario.pesoKg),
      alturaCm: Number(formulario.alturaCm),
      idade: Number(formulario.idade),
      sexo: formulario.sexo,
      objetivo: formulario.objetivo,
      fatorAtividade: Number(formulario.fatorAtividade),
      observacoes: formulario.observacoes.trim() || null
    });
  }

  return (
    <div className="grid gap-4">
      <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm leading-6 text-amber-900">
        Cálculos estimativos. O AtendePro apoia a avaliação, mas a conduta final deve ser validada pela nutricionista.
      </div>

      <form onSubmit={registrarAvaliacao} className="grid gap-3 rounded-lg border bg-white p-4">
        <div className="grid gap-3 md:grid-cols-3">
          <CampoFormularioAvaliacao label="Peso (kg)" value={formulario.pesoKg} min="1" max="500" step="0.01" onChange={(valor) => atualizarCampo("pesoKg", valor)} />
          <CampoFormularioAvaliacao label="Altura (cm)" value={formulario.alturaCm} min="30" max="250" step="0.01" onChange={(valor) => atualizarCampo("alturaCm", valor)} />
          <CampoFormularioAvaliacao label="Idade" value={formulario.idade} min="1" max="120" step="1" onChange={(valor) => atualizarCampo("idade", valor)} />
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <label className="grid gap-1 text-sm font-medium text-card-foreground">
            Sexo biológico
            <select
              value={formulario.sexo}
              onChange={(event) => atualizarCampo("sexo", event.target.value as SexoBiologicoNutriPro)}
              className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
            >
              <option value="FEMININO">Feminino</option>
              <option value="MASCULINO">Masculino</option>
              <option value="NAO_INFORMADO">Não informado</option>
            </select>
          </label>
          <label className="grid gap-1 text-sm font-medium text-card-foreground">
            Objetivo
            <select
              value={formulario.objetivo}
              onChange={(event) => atualizarCampo("objetivo", event.target.value as ObjetivoNutricionalNutriPro)}
              className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
            >
              <option value="PERDA_DE_PESO">Perda de peso</option>
              <option value="GANHO_DE_MASSA">Ganho de massa</option>
              <option value="MANUTENCAO">Manutenção</option>
              <option value="PERFORMANCE">Performance</option>
              <option value="SAUDE">Saúde</option>
            </select>
          </label>
          <CampoFormularioAvaliacao label="Fator de atividade" value={formulario.fatorAtividade} min="1" max="3" step="0.01" onChange={(valor) => atualizarCampo("fatorAtividade", valor)} />
        </div>
        <label className="grid gap-1 text-sm font-medium text-card-foreground">
          Observações
          <textarea
            value={formulario.observacoes}
            onChange={(event) => atualizarCampo("observacoes", event.target.value)}
            className="min-h-24 rounded-md border bg-background px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
            placeholder="Contexto clínico, rotina, objetivo ou observações técnicas"
          />
        </label>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-5 text-muted-foreground">Fórmula inicial: Mifflin-St Jeor. Fórmulas configuráveis ficam para evolução futura.</p>
          <button
            type="submit"
            disabled={criarAvaliacaoMutation.isPending}
            className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {criarAvaliacaoMutation.isPending ? "Salvando avaliação" : "Salvar avaliação"}
          </button>
        </div>
        {criarAvaliacaoMutation.isError ? <p className="text-sm font-medium text-destructive">Não foi possível salvar a avaliação. Confira os dados e tente novamente.</p> : null}
      </form>

      {avaliacaoMaisRecente ? <ResumoAvaliacaoNutri avaliacao={avaliacaoMaisRecente} /> : null}

      <section className="rounded-lg border bg-white p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-card-foreground">Histórico de avaliações</p>
            <p className="text-xs text-muted-foreground">Registros mais recentes do paciente.</p>
          </div>
          {avaliacoesQuery.isLoading ? <LoaderCircle className="h-4 w-4 animate-spin text-muted-foreground" /> : null}
        </div>
        <div className="mt-3 grid gap-2">
          {avaliacoes.length ? (
            avaliacoes.map((avaliacao) => <LinhaAvaliacaoNutri key={avaliacao.id} avaliacao={avaliacao} />)
          ) : (
            <div className="rounded-md border bg-background p-3 text-sm text-muted-foreground">Nenhuma avaliação antropométrica registrada ainda.</div>
          )}
        </div>
      </section>
    </div>
  );
}

function CampoFormularioAvaliacao({
  label,
  value,
  min,
  max,
  step,
  onChange
}: {
  label: string;
  value: string;
  min: string;
  max: string;
  step: string;
  onChange: (valor: string) => void;
}) {
  return (
    <label className="grid gap-1 text-sm font-medium text-card-foreground">
      {label}
      <input
        type="number"
        min={min}
        max={max}
        step={step}
        required
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-10 rounded-md border bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring"
      />
    </label>
  );
}

function ResumoAvaliacaoNutri({ avaliacao }: { avaliacao: AvaliacaoAntropometricaNutriPro }) {
  return (
    <section className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4">
      <div className="flex flex-col gap-2 border-b border-emerald-200 pb-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-emerald-900">Resultado estimado</p>
          <p className="text-xs text-emerald-900/75">{avaliacao.formula}</p>
        </div>
        <span className="w-fit rounded-md border border-emerald-300 bg-white px-2 py-1 text-xs font-semibold text-emerald-800">
          {avaliacao.objetivoRotulo}
        </span>
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
        <CampoPreparado label="IMC" value={formatarDecimal(avaliacao.imc)} />
        <CampoPreparado label="TMB" value={formatarKcal(avaliacao.tmbKcal)} />
        <CampoPreparado label="GEB" value={formatarKcal(avaliacao.gebKcal)} />
        <CampoPreparado label="GET" value={formatarKcal(avaliacao.getKcal)} />
        <CampoPreparado label="Meta energética" value={formatarKcal(avaliacao.metaEnergeticaKcal)} />
      </div>
      <p className="mt-3 text-xs leading-5 text-emerald-950/80">{avaliacao.aviso}</p>
    </section>
  );
}

function LinhaAvaliacaoNutri({ avaliacao }: { avaliacao: AvaliacaoAntropometricaNutriPro }) {
  return (
    <article className="grid gap-2 rounded-md border bg-background p-3 text-sm sm:grid-cols-[minmax(0,1fr)_auto]">
      <div>
        <p className="font-semibold text-card-foreground">{formatarDataHora(avaliacao.criadoEm)}</p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">
          {formatarDecimal(avaliacao.pesoKg)} kg · {formatarDecimal(avaliacao.alturaCm)} cm · IMC {formatarDecimal(avaliacao.imc)} · {avaliacao.sexoRotulo}
        </p>
      </div>
      <div className="flex flex-wrap gap-2 sm:justify-end">
        <span className="rounded-md border bg-white px-2 py-1 text-xs font-semibold text-muted-foreground">{avaliacao.objetivoRotulo}</span>
        <span className="rounded-md border bg-white px-2 py-1 text-xs font-semibold text-emerald-800">GET {formatarKcal(avaliacao.getKcal)}</span>
      </div>
    </article>
  );
}

function FluxoExamesLaboratoriais({ empresaId, prontuario }: { empresaId: string; prontuario: ProntuarioNutriPro }) {
  const queryClient = useQueryClient();
  const documentosQuery = useQuery({
    queryKey: ["nutri-pro-documentos", empresaId, prontuario.paciente.id, "SOLICITACAO_EXAMES"],
    queryFn: () => listarDocumentosProfissionaisNutriPro({ empresaId, pacienteId: prontuario.paciente.id, tipo: "SOLICITACAO_EXAMES" }),
    enabled: Boolean(empresaId && prontuario.paciente.id)
  });

  const criarSolicitacaoMutation = useMutation({
    mutationFn: () => criarDocumentoProfissionalNutriPro(criarSolicitacaoExamesInicial(empresaId, prontuario)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-documentos", empresaId, prontuario.paciente.id] });
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-prontuario", empresaId, prontuario.paciente.id] });
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-visao", empresaId] });
    }
  });

  const documentos = documentosQuery.data?.itens ?? [];
  const documentoEmFoco = criarSolicitacaoMutation.data ?? documentos[0] ?? null;

  return (
    <div className="grid gap-4">
      <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-emerald-900">Solicitação laboratorial</p>
            <p className="mt-1 text-sm leading-6 text-emerald-950/80">
              Gere uma solicitação inicial com exames frequentes no acompanhamento nutricional. O documento já fica no prontuário e pode virar PDF.
            </p>
          </div>
          <button
            type="button"
            onClick={() => criarSolicitacaoMutation.mutate()}
            disabled={criarSolicitacaoMutation.isPending}
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {criarSolicitacaoMutation.isPending ? "Criando solicitação" : "Criar solicitação de exames"}
          </button>
        </div>
        {criarSolicitacaoMutation.isError ? <p className="mt-3 text-sm font-medium text-destructive">Não foi possível criar a solicitação. Confira a conexão e tente novamente.</p> : null}
      </div>

      {documentoEmFoco ? <ResumoDocumentoNutri documento={documentoEmFoco} /> : null}
      <ListaDocumentosNutri titulo="Histórico de solicitações" documentos={documentos} carregando={documentosQuery.isLoading} vazio="Nenhuma solicitação de exames registrada ainda." />
    </div>
  );
}

function LinhaPlanoAlimentar({ plano }: { plano: PlanoAlimentarNutriPro }) {
  return (
    <article className="grid gap-2 rounded-md border bg-background p-3 text-sm sm:grid-cols-[minmax(0,1fr)_auto]">
      <div>
        <p className="font-semibold text-card-foreground">{plano.objetivo}</p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">
          {formatarDataHora(plano.criadoEm)} · {plano.refeicoes.length} refeições · {formatarKcal(plano.energiaTotalKcal)}
        </p>
      </div>
      <div className="flex flex-wrap gap-2 sm:justify-end">
        <span className="rounded-md border bg-white px-2 py-1 text-xs font-semibold text-emerald-800">{plano.statusRotulo}</span>
        <span className="rounded-md border bg-white px-2 py-1 text-xs font-semibold text-muted-foreground">P {formatarMacro(plano.proteinasTotal)}</span>
      </div>
    </article>
  );
}

function FluxoPrescricoes({ empresaId, prontuario }: { empresaId: string; prontuario: ProntuarioNutriPro }) {
  const queryClient = useQueryClient();
  const documentosQuery = useQuery({
    queryKey: ["nutri-pro-documentos", empresaId, prontuario.paciente.id, "PRESCRICAO"],
    queryFn: () => listarDocumentosProfissionaisNutriPro({ empresaId, pacienteId: prontuario.paciente.id, tipo: "PRESCRICAO" }),
    enabled: Boolean(empresaId && prontuario.paciente.id)
  });

  const criarPrescricaoMutation = useMutation({
    mutationFn: () => criarDocumentoProfissionalNutriPro(criarPrescricaoInicial(empresaId, prontuario)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-documentos", empresaId, prontuario.paciente.id] });
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-prontuario", empresaId, prontuario.paciente.id] });
      queryClient.invalidateQueries({ queryKey: ["nutri-pro-visao", empresaId] });
    }
  });

  const documentos = documentosQuery.data?.itens ?? [];
  const documentoEmFoco = criarPrescricaoMutation.data ?? documentos[0] ?? null;

  return (
    <div className="grid gap-4">
      <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="text-sm font-semibold text-sky-950">Prescrição de suplementação</p>
            <p className="mt-1 text-sm leading-6 text-sky-950/80">
              Registre uma prescrição inicial com suplementação e orientações. A responsabilidade técnica permanece com a nutricionista.
            </p>
          </div>
          <button
            type="button"
            onClick={() => criarPrescricaoMutation.mutate()}
            disabled={criarPrescricaoMutation.isPending}
            className="inline-flex h-10 shrink-0 items-center justify-center rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {criarPrescricaoMutation.isPending ? "Criando prescrição" : "Criar prescrição inicial"}
          </button>
        </div>
        {criarPrescricaoMutation.isError ? <p className="mt-3 text-sm font-medium text-destructive">Não foi possível criar a prescrição. Confira a conexão e tente novamente.</p> : null}
      </div>

      {documentoEmFoco ? <ResumoDocumentoNutri documento={documentoEmFoco} /> : null}
      <ListaDocumentosNutri titulo="Histórico de prescrições" documentos={documentos} carregando={documentosQuery.isLoading} vazio="Nenhuma prescrição registrada ainda." />
    </div>
  );
}

function ResumoDocumentoNutri({ documento, compacto = false }: { documento: DocumentoProfissionalNutriPro; compacto?: boolean }) {
  return (
    <article className={cn("rounded-lg border bg-white p-4", compacto ? "mt-3" : "")}>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-card-foreground">{documento.titulo}</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            {rotuloTipoDocumento(documento.tipo)} · {rotuloStatusDocumento(documento.status)} · {formatarDataHora(documento.criadoEm)}
          </p>
        </div>
        <a
          href={caminhoPdfDocumentoNutriPro(documento.id)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-10 shrink-0 items-center justify-center rounded-md border bg-background px-4 text-sm font-semibold text-card-foreground transition-colors hover:border-primary/50"
        >
          Abrir PDF
        </a>
      </div>
      {!compacto ? <p className="mt-3 line-clamp-4 whitespace-pre-line text-sm leading-6 text-muted-foreground">{documento.conteudo}</p> : null}
    </article>
  );
}

function ListaDocumentosNutri({
  titulo,
  documentos,
  carregando,
  vazio
}: {
  titulo: string;
  documentos: DocumentoProfissionalNutriPro[];
  carregando: boolean;
  vazio: string;
}) {
  return (
    <section className="rounded-lg border bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-card-foreground">{titulo}</p>
          <p className="text-xs text-muted-foreground">Documentos emitidos pelo módulo profissional.</p>
        </div>
        {carregando ? <LoaderCircle className="h-4 w-4 animate-spin text-muted-foreground" /> : null}
      </div>
      <div className="mt-3 grid gap-2">
        {documentos.length ? (
          documentos.map((documento) => (
            <article key={documento.id} className="grid gap-2 rounded-md border bg-background p-3 text-sm sm:grid-cols-[minmax(0,1fr)_auto]">
              <div className="min-w-0">
                <p className="truncate font-semibold text-card-foreground">{documento.titulo}</p>
                <p className="mt-1 text-xs leading-5 text-muted-foreground">{formatarDataHora(documento.criadoEm)} · {rotuloStatusDocumento(documento.status)}</p>
              </div>
              <a
                href={caminhoPdfDocumentoNutriPro(documento.id)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 items-center justify-center rounded-md border bg-white px-3 text-xs font-semibold text-card-foreground transition-colors hover:border-primary/50"
              >
                PDF
              </a>
            </article>
          ))
        ) : (
          <div className="rounded-md border bg-background p-3 text-sm text-muted-foreground">{vazio}</div>
        )}
      </div>
    </section>
  );
}

function criarPlanoAlimentarInicial(): CriarPlanoAlimentarNutriProInput {
  return {
    objetivo: "Plano inicial de acompanhamento",
    descricao: "Plano alimentar operacional inicial criado no Nutri Pro.",
    status: "ATIVO",
    refeicoes: [
      {
        nome: "Café da manhã",
        horario: "08:00",
        observacoes: "Manter hidratação ao acordar.",
        ordenacao: 0,
        itens: [
          {
            tipoItem: "ALIMENTO",
            nome: "Pão integral",
            grupo: "Cereais",
            unidadeMedida: "g",
            quantidadeBase: 50,
            quantidade: 50,
            energiaKcalBase: 125,
            proteinasBase: 5,
            carboidratosBase: 23,
            lipidiosBase: 2,
            ordenacao: 0
          },
          {
            tipoItem: "ALIMENTO",
            nome: "Ovo",
            grupo: "Proteínas",
            unidadeMedida: "un",
            quantidadeBase: 1,
            quantidade: 2,
            energiaKcalBase: 70,
            proteinasBase: 6,
            carboidratosBase: 0,
            lipidiosBase: 5,
            ordenacao: 1
          }
        ]
      },
      {
        nome: "Almoço",
        horario: "12:30",
        observacoes: "Priorizar salada e mastigação lenta.",
        ordenacao: 1,
        itens: [
          {
            tipoItem: "ALIMENTO",
            nome: "Arroz integral",
            grupo: "Cereais",
            unidadeMedida: "g",
            quantidadeBase: 100,
            quantidade: 120,
            energiaKcalBase: 124,
            proteinasBase: 2.6,
            carboidratosBase: 25.8,
            lipidiosBase: 1,
            ordenacao: 0
          },
          {
            tipoItem: "ALIMENTO",
            nome: "Frango grelhado",
            grupo: "Proteínas",
            unidadeMedida: "g",
            quantidadeBase: 100,
            quantidade: 120,
            energiaKcalBase: 197,
            proteinasBase: 24.4,
            carboidratosBase: 0,
            lipidiosBase: 2,
            ordenacao: 1
          }
        ]
      },
      {
        nome: "Lanche da tarde",
        horario: "16:00",
        observacoes: "Usar nos dias de treino.",
        ordenacao: 2,
        itens: [
          {
            tipoItem: "ALIMENTO",
            nome: "Banana",
            grupo: "Frutas",
            unidadeMedida: "un",
            quantidadeBase: 1,
            quantidade: 1,
            energiaKcalBase: 89,
            proteinasBase: 1.1,
            carboidratosBase: 22.8,
            lipidiosBase: 0.3,
            ordenacao: 0
          },
          {
            tipoItem: "SUPLEMENTO",
            nome: "Whey protein",
            grupo: "Proteína",
            unidadeMedida: "g",
            quantidadeBase: 30,
            quantidade: 30,
            energiaKcalBase: 120,
            proteinasBase: 24,
            carboidratosBase: 3,
            lipidiosBase: 1.5,
            observacoes: "Diluir em água.",
            ordenacao: 1
          }
        ]
      }
    ]
  };
}

function criarSolicitacaoExamesInicial(empresaId: string, prontuario: ProntuarioNutriPro): CriarDocumentoProfissionalNutriProInput {
  const profissional = profissionalDocumento();
  const exames = ["Hemograma completo", "Glicemia de jejum", "Insulina", "Vitamina D", "Perfil lipídico", "Ferritina"];
  return {
    empresaId,
    clientePacienteId: prontuario.paciente.id,
    profissionalId: profissional.id,
    profissionalNome: profissional.nome,
    titulo: `Solicitação de exames laboratoriais - ${prontuario.paciente.nome}`,
    tipo: "SOLICITACAO_EXAMES",
    status: "EMITIDO",
    conteudo: [
      "Solicitação de exames laboratoriais",
      `Paciente: ${prontuario.paciente.nome}`,
      `Profissional: ${profissional.nome}`,
      "Conselho: CRN/RJ 00000-D",
      "",
      "Exames solicitados:",
      ...exames.map((exame) => `- ${exame}`),
      "",
      "Justificativa/observações:",
      "Acompanhamento nutricional inicial para avaliação metabólica, estado nutricional e apoio à conduta profissional.",
      "",
      "Aviso: o AtendePro organiza o documento, mas a solicitação e a responsabilidade técnica são da nutricionista."
    ].join("\n")
  };
}

function criarPrescricaoInicial(empresaId: string, prontuario: ProntuarioNutriPro): CriarDocumentoProfissionalNutriProInput {
  const profissional = profissionalDocumento();
  return {
    empresaId,
    clientePacienteId: prontuario.paciente.id,
    profissionalId: profissional.id,
    profissionalNome: profissional.nome,
    titulo: `Prescrição nutricional inicial - ${prontuario.paciente.nome}`,
    tipo: "PRESCRICAO",
    status: "EMITIDO",
    conteudo: [
      "Prescrição de suplementação e orientações nutricionais",
      `Paciente: ${prontuario.paciente.nome}`,
      `Profissional: ${profissional.nome}`,
      "Conselho: CRN/RJ 00000-D",
      "",
      "Itens iniciais:",
      "- Whey protein: 30 g após treino, conforme tolerância e avaliação profissional.",
      "- Creatina: 3 g ao dia, conforme indicação individual.",
      "",
      "Orientações:",
      "Manter hidratação, registrar sintomas e comunicar qualquer desconforto. Ajustes devem ser feitos pela nutricionista responsável.",
      "",
      "Aviso: documento demonstrativo local. A conduta final deve ser validada por profissional habilitado."
    ].join("\n")
  };
}

function criarDocumentoPlanoAlimentar(
  empresaId: string,
  prontuario: ProntuarioNutriPro,
  plano: PlanoAlimentarNutriPro
): CriarDocumentoProfissionalNutriProInput {
  const profissional = profissionalDocumento();
  const refeicoes = plano.refeicoes.flatMap((refeicao) => [
    `${refeicao.nome}${refeicao.horario ? ` (${refeicao.horario})` : ""}`,
    ...refeicao.itens.map((item) => `- ${item.nome}: ${formatarDecimal(item.quantidade)} ${item.unidadeMedida}`),
    refeicao.observacoes ? `Observações: ${refeicao.observacoes}` : ""
  ]);

  return {
    empresaId,
    clientePacienteId: prontuario.paciente.id,
    profissionalId: profissional.id,
    profissionalNome: profissional.nome,
    titulo: `${plano.objetivo} - ${prontuario.paciente.nome}`,
    tipo: "PLANO_ALIMENTAR",
    status: "EMITIDO",
    conteudo: [
      "Plano alimentar",
      `Paciente: ${prontuario.paciente.nome}`,
      `Profissional: ${profissional.nome}`,
      "Conselho: CRN/RJ 00000-D",
      `Objetivo: ${plano.objetivo}`,
      plano.descricao ? `Descrição: ${plano.descricao}` : "",
      "",
      "Resumo diário:",
      `Energia total: ${formatarKcal(plano.energiaTotalKcal)}`,
      `Proteínas: ${formatarMacro(plano.proteinasTotal)}`,
      `Carboidratos: ${formatarMacro(plano.carboidratosTotal)}`,
      `Lipídios: ${formatarMacro(plano.lipidiosTotal)}`,
      "",
      "Refeições:",
      ...refeicoes.filter(Boolean),
      "",
      "Aviso: o plano alimentar deve ser validado e acompanhado pela nutricionista responsável."
    ].join("\n")
  };
}

function profissionalDocumento() {
  const usuario = carregarSessaoAutenticada()?.usuario;
  return {
    id: usuario?.id ?? null,
    nome: usuario?.nome ?? "Nutricionista responsável"
  };
}

function rotuloTipoDocumento(tipo: string) {
  const rotulos: Record<string, string> = {
    SOLICITACAO_EXAMES: "Solicitação de exames",
    PRESCRICAO: "Prescrição",
    PLANO_ALIMENTAR: "Plano alimentar",
    ORIENTACAO: "Orientação",
    RELATORIO: "Relatório",
    TERMO: "Termo",
    DECLARACAO: "Declaração",
    RECIBO: "Recibo",
    OUTRO: "Documento"
  };
  return rotulos[tipo] ?? tipo;
}

function rotuloTipoMetaNutri(tipo: string) {
  const rotulos: Record<string, string> = {
    HIDRATACAO: "Hidratação",
    REFEICOES: "Refeições",
    PESO: "Peso",
    MEDIDAS: "Medidas",
    HABITO: "Hábito"
  };
  return rotulos[tipo] ?? tipo;
}

function rotuloStatusDocumento(status: string) {
  const rotulos: Record<string, string> = {
    RASCUNHO: "Rascunho",
    EMITIDO: "Emitido",
    CANCELADO: "Cancelado"
  };
  return rotulos[status] ?? status;
}

function FluxoAnamnese() {
  return <CampoPreparado label="Anamnese inicial" value="Queixas, rotina, sintomas, preferências e observações do paciente." />;
}

function FluxoMetas() {
  return <CampoPreparado label="Metas" value="Definir objetivos, prazo de acompanhamento e retorno recomendado." />;
}

function CampoPreparado({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border bg-white p-3">
      <p className="text-xs font-semibold text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm font-semibold text-card-foreground">{value}</p>
    </div>
  );
}

function ResumoProntuarioCard({ label, value }: { label: string; value: number }) {
  return (
    <article className="rounded-lg border bg-background p-3">
      <p className="text-xs font-semibold text-muted-foreground">{label}</p>
      <p className="mt-1 text-xl font-semibold text-card-foreground">{formatarNumero(value)}</p>
    </article>
  );
}

function LinhaPacienteNutri({
  paciente,
  selecionado,
  onSelecionar
}: {
  paciente: PacienteNutriResumo;
  selecionado: boolean;
  onSelecionar: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={selecionado}
      onClick={onSelecionar}
      className={cn(
        "rounded-md border p-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        selecionado ? "border-emerald-500 bg-emerald-50" : "bg-background hover:border-emerald-300"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-card-foreground">{paciente.nome}</p>
          <p className="mt-1 text-xs font-medium text-muted-foreground">{paciente.telefone ?? "Sem telefone"}</p>
        </div>
        <span className={cn("rounded-md border px-2 py-1 text-xs font-semibold", paciente.ativo ? "bg-emerald-50 text-emerald-800" : "bg-slate-50 text-slate-700")}>
          {paciente.ativo ? "Ativo" : "Inativo"}
        </span>
      </div>
      {paciente.observacoes ? <p className="mt-2 line-clamp-2 text-xs leading-5 text-muted-foreground">{paciente.observacoes}</p> : null}
    </button>
  );
}

function EstadoNutriPro({ titulo, descricao, alerta = false }: { titulo: string; descricao: string; alerta?: boolean }) {
  return (
    <section className={cn("flex min-h-52 flex-col items-center justify-center rounded-lg border p-6 text-center shadow-sm", alerta ? "border-amber-200 bg-amber-50/75" : "border-emerald-200 bg-emerald-50/75")}>
      <span className="flex h-12 w-12 items-center justify-center rounded-md border bg-white">
        {alerta ? <AlertTriangle className="h-6 w-6 text-amber-700" /> : <Apple className="h-6 w-6 text-emerald-800" />}
      </span>
      <p className={cn("mt-4 text-xs font-semibold uppercase tracking-[0.18em]", alerta ? "text-amber-800" : "text-emerald-800")}>
        {alerta ? "Atenção necessária" : "Próximo passo"}
      </p>
      <h4 className="mt-2 text-base font-semibold text-card-foreground">{titulo}</h4>
      <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">{descricao}</p>
    </section>
  );
}

function resolverSecaoAtalhoNutri(codigo: string): FocoWorkspaceNutriPro {
  const atalhos: Record<string, FocoWorkspaceNutriPro> = {
    agenda: "nutri-agenda",
    pacientes: "nutri-pacientes",
    prontuario: "nutri-prontuario",
    anamnese: "nutri-prontuario",
    metas: "nutri-prontuario",
    "gasto-energetico": "nutri-avaliacoes",
    avaliacao: "nutri-avaliacoes",
    "avaliacao-antropometrica": "nutri-avaliacoes",
    "exames-laboratoriais": "nutri-documentos",
    documentos: "nutri-documentos",
    prescricoes: "nutri-documentos",
    "plano-alimentar": "nutri-plano"
  };

  return atalhos[codigo] ?? "nutri-prontuario";
}

function montarMetricasExecutivasNutri(indicadores: IndicadorNutriPro[], comercial?: VisaoComercialNutriPro): MetricaExecutivaNutri[] {
  const pacientes = obterIndicadorNutri(indicadores, "pacientes");
  const agendaHoje = obterIndicadorNutri(indicadores, "agendaHoje");
  const agenda7Dias = obterIndicadorNutri(indicadores, "agenda7Dias");
  const planos = obterIndicadorNutri(indicadores, "planos");
  const alertas = obterIndicadorNutri(indicadores, "alertas");
  const semRetorno = obterIndicadorComercialNutri(comercial, "semRetorno");
  const receitaPrevista = obterIndicadorComercialNutri(comercial, "receitaPrevista");
  const comPlanoAtivo = obterIndicadorComercialNutri(comercial, "comPlanoAtivo");

  return [
    criarMetricaIndicadorNutri("carteira", "Carteira ativa", pacientes, Users, "Pacientes ativos sob acompanhamento da clínica Nutri."),
    criarMetricaIndicadorNutri("agenda-hoje", "Agenda de hoje", agendaHoje, CalendarDays, "Volume do dia para preparar consultas, retornos e registros."),
    criarMetricaIndicadorNutri("agenda-semana", "Semana à frente", agenda7Dias, CalendarDays, "Compromissos dos próximos dias para organizar capacidade e follow-up."),
    criarMetricaIndicadorNutri("planos-ativos", "Planos em acompanhamento", planos, Apple, "Planos alimentares ativos que sustentam continuidade e valor percebido."),
    criarMetricaComercialNutri("sem-retorno", "Retornos a recuperar", semRetorno, Target, "Pacientes sem retorno futuro que podem esfriar na jornada."),
    criarMetricaComercialNutri("receita-prevista", "Receita em oportunidade", receitaPrevista, BadgeDollarSign, "Potencial administrativo ligado a retornos e renovações em aberto."),
    criarMetricaComercialNutri("com-plano-ativo", "Pacientes com plano", comPlanoAtivo, ClipboardList, "Cobertura da carteira com plano alimentar ativo."),
    criarMetricaIndicadorNutri("alertas-preco", "Preços em atenção", alertas, AlertTriangle, "Simulações que merecem revisão antes de virar proposta.")
  ];
}

function criarMetricaIndicadorNutri(codigo: string, titulo: string, indicador: IndicadorNutriPro | undefined, icon: Icone, descricao: string): MetricaExecutivaNutri {
  return {
    codigo,
    titulo,
    valor: formatarNumero(indicador?.valor ?? 0),
    descricao,
    status: indicador?.status ?? "PLANEJADO",
    icon
  };
}

function criarMetricaComercialNutri(codigo: string, titulo: string, indicador: IndicadorComercialNutriPro | undefined, icon: Icone, descricao: string): MetricaExecutivaNutri {
  return {
    codigo,
    titulo,
    valor: indicador ? formatarValorComercialNutri(indicador.valor, indicador.unidade) : "0",
    descricao,
    status: indicador?.status ?? "PLANEJADO",
    icon
  };
}

function montarDadosAgendaSemanaNutri(agenda: CompromissoAgendaNutriPro[]): DadoAgendaDashboardNutri[] {
  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  return Array.from({ length: 7 }, (_, indice) => {
    const data = new Date(hoje);
    data.setDate(hoje.getDate() + indice);
    const compromissosDia = agenda.filter((compromisso) => ehMesmoDia(new Date(compromisso.inicio), data));
    return {
      dia: new Intl.DateTimeFormat("pt-BR", { weekday: "short" }).format(data).replace(".", ""),
      data: formatarDataCurta(data),
      atendimentos: compromissosDia.length,
      retornos: compromissosDia.filter((compromisso) => compromisso.tipo === "RETORNO").length
    };
  });
}

function montarDadosProducaoNutri(indicadores: IndicadorNutriPro[]): DadoGraficoDashboardNutri[] {
  const codigos = ["planos", "avaliacoes", "exames", "documentos", "precificacao", "alertas"];
  return codigos
    .map((codigo) => obterIndicadorNutri(indicadores, codigo))
    .filter((indicador): indicador is IndicadorNutriPro => Boolean(indicador))
    .map((indicador) => ({
      nome: abreviarRotuloGraficoNutri(indicador.titulo),
      valor: indicador.valor
    }));
}

function montarDadosCarteiraNutri(relatorio: RelatorioGerencialNutriPro | undefined, comercial: VisaoComercialNutriPro | undefined, indicadores: IndicadorNutriPro[]): DadoGraficoDashboardNutri[] {
  if (relatorio?.perfilCarteira.length) {
    return relatorio.perfilCarteira.slice(0, 4).map((item) => ({
      nome: abreviarRotuloGraficoNutri(item.segmento),
      valor: item.total
    }));
  }

  const pacientes = obterIndicadorNutri(indicadores, "pacientes")?.valor ?? 0;
  const comPlano = obterIndicadorComercialNutri(comercial, "comPlanoAtivo")?.valor ?? 0;
  const semRetorno = obterIndicadorComercialNutri(comercial, "semRetorno")?.valor ?? 0;

  return [
    { nome: "Ativos", valor: pacientes },
    { nome: "Com plano", valor: comPlano },
    { nome: "Sem retorno", valor: semRetorno }
  ].filter((item) => item.valor > 0);
}

function montarAcoesExecutivasNutri(indicadores: IndicadorNutriPro[], comercial?: VisaoComercialNutriPro): AcaoExecutivaNutri[] {
  const semRetorno = obterIndicadorComercialNutri(comercial, "semRetorno")?.valor ?? 0;
  const alertas = obterIndicadorNutri(indicadores, "alertas")?.valor ?? 0;
  const agendaHoje = obterIndicadorNutri(indicadores, "agendaHoje")?.valor ?? 0;

  const acoes: AcaoExecutivaNutri[] = [];

  if (semRetorno > 0) {
    acoes.push({
      titulo: "Agendar retornos antes que esfriem",
      descricao: `${formatarNumero(semRetorno)} paciente(s) sem retorno futuro para recuperar vínculo.`,
      secao: "nutri-comercial"
    });
  }

  if (alertas > 0) {
    acoes.push({
      titulo: "Proteger margem antes da proposta",
      descricao: `${formatarNumero(alertas)} simulação(ões) pedem revisão de preço ou custo.`,
      secao: "nutri-comercial"
    });
  }

  if (agendaHoje > 0) {
    acoes.push({
      titulo: "Preparar os atendimentos do dia",
      descricao: `${formatarNumero(agendaHoje)} compromisso(s) para revisar antes da consulta.`,
      secao: "nutri-agenda"
    });
  }

  acoes.push({
    titulo: "Avançar o plano do paciente",
    descricao: "Use o paciente selecionado para atualizar plano, registros e próximos passos.",
    secao: "nutri-plano"
  });

  return acoes.slice(0, 3);
}

function obterIndicadorNutri(indicadores: IndicadorNutriPro[], codigo: string) {
  return indicadores.find((indicador) => indicador.codigo === codigo);
}

function obterIndicadorComercialNutri(comercial: VisaoComercialNutriPro | undefined, codigo: string) {
  return comercial?.indicadores.find((indicador) => indicador.codigo === codigo);
}

function abreviarRotuloGraficoNutri(rotulo: string) {
  const rotulos: Record<string, string> = {
    "Planos alimentares": "Planos",
    "Avaliações": "Avaliações",
    "Exames solicitados": "Exames",
    "Documentos": "Docs",
    "Precificação": "Preços",
    "Alertas de preço": "Alertas",
    "Com plano ativo": "Com plano",
    "Com diário nos últimos 30 dias": "Diário 30d",
    "Com retorno agendado": "Retorno",
    "Sem plano ativo": "Sem plano"
  };
  return rotulos[rotulo] ?? (rotulo.length > 14 ? `${rotulo.slice(0, 14)}...` : rotulo);
}

function rotuloGraficoAgendaNutri(nome: string) {
  const rotulos: Record<string, string> = {
    atendimentos: "Atendimentos",
    retornos: "Retornos"
  };
  return rotulos[nome] ?? nome;
}

function textoAtalhoDashboardNutri(atalho: AtalhoNutriPro) {
  const textos: Record<string, { titulo: string; descricao: string }> = {
    "gasto-energetico": {
      titulo: "Calcular gasto energético",
      descricao: "Registre avaliação e estime TMB, GEB e GET com clareza para orientar o plano."
    },
    "exames-laboratoriais": {
      titulo: "Solicitar exames com contexto",
      descricao: "Organize exames e histórico em documento profissional para acompanhar evolução."
    },
    "plano-alimentar": {
      titulo: "Criar plano alimentar",
      descricao: "Monte refeições, alimentos, suplementos e macros iniciais com registro estruturado."
    },
    prescricoes: {
      titulo: "Registrar orientação profissional",
      descricao: "Documente orientações e prescrições administrativas com rastreabilidade."
    },
    prontuario: {
      titulo: "Abrir prontuário nutricional",
      descricao: "Veja dados essenciais, histórico e próximos passos do paciente selecionado."
    },
    avaliacao: {
      titulo: "Atualizar avaliação",
      descricao: "Inclua novas medidas e mantenha a evolução do paciente sempre comparável."
    },
    documentos: {
      titulo: "Emitir documento Nutri",
      descricao: "Crie solicitações, relatórios e documentos profissionais com padrão da clínica."
    }
  };

  return textos[atalho.codigo] ?? { titulo: atalho.titulo, descricao: atalho.descricao };
}

function classeStatusDashboardNutri(status: string) {
  if (status === "ALERTA") {
    return "border-amber-300 bg-amber-50";
  }
  if (status === "SAUDAVEL" || status === "OPERACIONAL") {
    return "border-emerald-200 bg-emerald-50";
  }
  return "border-sky-200 bg-sky-50";
}

function criarFormularioPacienteNutri(): FormularioPacienteNutri {
  return {
    nome: "",
    telefone: "",
    email: "",
    dataNascimento: "",
    observacoes: ""
  };
}

function criarFormularioAgendaNutri(pacienteId: string, profissionalNome: string): FormularioAgendaNutri {
  const dataPadrao = new Date();
  dataPadrao.setDate(dataPadrao.getDate() + 1);
  dataPadrao.setHours(9, 0, 0, 0);

  return {
    pacienteId,
    data: formatarDataParaInput(dataPadrao),
    horario: "09:00",
    duracaoMinutos: "50",
    tipo: "RETORNO",
    sala: "Consultório Nutri 1",
    profissionalNome,
    observacoes: ""
  };
}

function calcularIntervaloAgendaNutri(data: string, horario: string, duracaoMinutos: string) {
  const [ano, mes, dia] = data.split("-").map(Number);
  const [hora, minuto] = horario.split(":").map(Number);
  const duracao = Math.max(15, Number(duracaoMinutos) || 50);
  const inicio = new Date(ano, (mes ?? 1) - 1, dia ?? 1, hora ?? 9, minuto ?? 0, 0, 0);
  const fim = new Date(inicio.getTime() + duracao * 60 * 1000);

  return {
    inicio: inicio.toISOString(),
    fim: fim.toISOString()
  };
}

function formatarDataParaInput(data: Date) {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

function formatarDataCurta(valor: Date | string) {
  const data = typeof valor === "string" ? new Date(valor) : valor;
  if (Number.isNaN(data.getTime())) {
    return "Data inválida";
  }
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  }).format(data);
}

function classeStatusIndicador(status: string) {
  if (status === "ALERTA") {
    return "border-amber-300 bg-amber-50";
  }
  if (status === "SAUDAVEL" || status === "OPERACIONAL") {
    return "border-emerald-200 bg-emerald-50";
  }
  return "border bg-background";
}

function rotuloStatus(status: string) {
  const rotulos: Record<string, string> = {
    OPERACIONAL: "Operacional",
    PREPARADO: "Preparado",
    ALERTA: "Alerta",
    SAUDAVEL: "Saudável",
    PLANEJADO: "Planejado"
  };
  return rotulos[status] ?? status;
}

function classeStatusComercialNutri(status: string) {
  if (status === "ALERTA") {
    return "border-amber-200 bg-amber-50";
  }
  if (status === "SAUDAVEL") {
    return "border-emerald-200 bg-emerald-50";
  }
  return "border-sky-200 bg-sky-50";
}

function rotuloStatusComercialNutri(status: string) {
  const rotulos: Record<string, string> = {
    ALERTA: "Atencao",
    SAUDAVEL: "Saudavel",
    PLANEJADO: "Planejado"
  };
  return rotulos[status] ?? status;
}

function classeRenovacaoComercialNutri(status: string) {
  if (status === "A_RENOVAR") {
    return "border-amber-200 bg-amber-50 text-amber-900";
  }
  if (status === "REVISAR") {
    return "border-sky-200 bg-sky-50 text-sky-900";
  }
  return "border-emerald-200 bg-emerald-50 text-emerald-900";
}

function rotuloRenovacaoComercialNutri(status: string) {
  const rotulos: Record<string, string> = {
    A_RENOVAR: "Renovar",
    REVISAR: "Revisar",
    OK: "OK"
  };
  return rotulos[status] ?? status;
}

function rotuloStatusAtalho(status: string) {
  const rotulos: Record<string, string> = {
    DISPONIVEL: "Disponível",
    PLANEJADO_R10: "Planejado na R10",
    PROXIMA_TASK: "Próxima task"
  };
  return rotulos[status] ?? status;
}

function rotuloStatusAgenda(status: StatusAgendaNutriPro) {
  const rotulos: Record<StatusAgendaNutriPro, string> = {
    AGENDADO: "Agendado",
    CONFIRMADO: "Confirmado",
    REALIZADO: "Realizado",
    CANCELADO: "Cancelado",
    FALTOU: "Faltou",
    REMARCADO: "Remarcado"
  };
  return rotulos[status];
}

function rotuloTipoAgenda(tipo: string) {
  const rotulos: Record<string, string> = {
    ATENDIMENTO: "Atendimento",
    RETORNO: "Retorno",
    AVALIACAO: "Avaliação",
    BLOQUEIO: "Bloqueio",
    OUTRO: "Outro"
  };
  return rotulos[tipo] ?? tipo;
}

function classeStatusAgenda(status: StatusAgendaNutriPro) {
  if (status === "CANCELADO" || status === "FALTOU") {
    return "border-rose-200 bg-rose-50 text-rose-800";
  }
  if (status === "REALIZADO" || status === "CONFIRMADO") {
    return "border-emerald-200 bg-emerald-50 text-emerald-800";
  }
  if (status === "REMARCADO") {
    return "border-amber-200 bg-amber-50 text-amber-800";
  }
  return "border-sky-200 bg-sky-50 text-sky-800";
}

function filtrarAgendaNutri(agenda: CompromissoAgendaNutriPro[], termo: string, status: StatusAgendaNutriPro | "TODOS") {
  const termoNormalizado = termo.trim().toLowerCase();
  return agenda.filter((compromisso) => {
    const combinaStatus = status === "TODOS" || compromisso.status === status;
    if (!termoNormalizado) {
      return combinaStatus;
    }
    const texto = [compromisso.profissionalNome, compromisso.sala, compromisso.observacoes, compromisso.tipo, compromisso.status].filter(Boolean).join(" ").toLowerCase();
    return combinaStatus && texto.includes(termoNormalizado);
  });
}

function criarFormularioConfiguracaoComercialNutri(configuracao?: ConfiguracaoComercialNutriPro): FormularioConfiguracaoComercialNutri {
  return {
    diasSemRetornoAlerta: String(configuracao?.diasSemRetornoAlerta ?? 30),
    diasPlanoAntigoAlerta: String(configuracao?.diasPlanoAntigoAlerta ?? 30),
    ticketRetornoPrevisto: String(configuracao?.ticketRetornoPrevisto ?? 160),
    ticketPacotePrevisto: String(configuracao?.ticketPacotePrevisto ?? 480),
    precificacoes: (configuracao?.precificacoes ?? []).map((precificacao) => ({
      codigo: precificacao.codigo,
      titulo: precificacao.titulo,
      precoMinimo: String(precificacao.precoMinimo),
      precoRecomendado: String(precificacao.precoRecomendado),
      margemAlvoPercentual: String(precificacao.margemAlvoPercentual),
      descricao: precificacao.descricao
    })),
    templates: (configuracao?.templates ?? []).map((template) => ({
      codigo: template.codigo,
      titulo: template.titulo,
      contexto: template.contexto,
      texto: template.texto,
      exigeAprovacaoHumana: true,
      envioAutomatico: false
    }))
  };
}

function montarConfiguracaoComercialNutri(formulario: FormularioConfiguracaoComercialNutri): AtualizarConfiguracaoComercialNutriProInput {
  const diasSemRetornoAlerta = numeroInteiroComercialNutri(formulario.diasSemRetornoAlerta, "Dias sem retorno", 1, 365);
  const diasPlanoAntigoAlerta = numeroInteiroComercialNutri(formulario.diasPlanoAntigoAlerta, "Dias plano antigo", 1, 365);
  const ticketRetornoPrevisto = numeroPositivoComercialNutri(formulario.ticketRetornoPrevisto, "Ticket retorno");
  const ticketPacotePrevisto = numeroPositivoComercialNutri(formulario.ticketPacotePrevisto, "Ticket pacote");

  if (!formulario.precificacoes.length) {
    throw new Error("Inclua pelo menos uma precificacao comercial.");
  }

  if (!formulario.templates.length) {
    throw new Error("Inclua pelo menos um template comercial.");
  }

  return {
    diasSemRetornoAlerta,
    diasPlanoAntigoAlerta,
    ticketRetornoPrevisto,
    ticketPacotePrevisto,
    precificacoes: formulario.precificacoes.map((precificacao) => {
      const precoMinimo = numeroPositivoComercialNutri(precificacao.precoMinimo, `Preco minimo de ${precificacao.titulo || precificacao.codigo}`);
      const precoRecomendado = numeroPositivoComercialNutri(precificacao.precoRecomendado, `Preco recomendado de ${precificacao.titulo || precificacao.codigo}`);
      const margemAlvoPercentual = numeroPositivoComercialNutri(precificacao.margemAlvoPercentual, `Margem de ${precificacao.titulo || precificacao.codigo}`);

      if (precoRecomendado < precoMinimo) {
        throw new Error(`Preco recomendado de ${precificacao.titulo || precificacao.codigo} deve ser maior ou igual ao minimo.`);
      }
      if (margemAlvoPercentual >= 100) {
        throw new Error(`Margem de ${precificacao.titulo || precificacao.codigo} deve ser menor que 100%.`);
      }

      return {
        codigo: textoObrigatorioComercialNutri(precificacao.codigo, "Codigo da precificacao"),
        titulo: textoObrigatorioComercialNutri(precificacao.titulo, "Titulo da precificacao"),
        precoMinimo,
        precoRecomendado,
        margemAlvoPercentual,
        descricao: textoObrigatorioComercialNutri(precificacao.descricao, "Descricao da precificacao")
      };
    }),
    templates: formulario.templates.map((template) => ({
      codigo: textoObrigatorioComercialNutri(template.codigo, "Codigo do template"),
      titulo: textoObrigatorioComercialNutri(template.titulo, "Titulo do template"),
      contexto: textoObrigatorioComercialNutri(template.contexto, "Contexto do template"),
      texto: textoObrigatorioComercialNutri(template.texto, "Texto do template"),
      exigeAprovacaoHumana: true,
      envioAutomatico: false
    }))
  };
}

function numeroInteiroComercialNutri(valor: string, campo: string, minimo: number, maximo: number) {
  const numero = Number(valor.replace(",", "."));
  if (!Number.isInteger(numero) || numero < minimo || numero > maximo) {
    throw new Error(`${campo} deve ser um numero inteiro entre ${minimo} e ${maximo}.`);
  }
  return numero;
}

function numeroPositivoComercialNutri(valor: string, campo: string) {
  const numero = Number(valor.replace(",", "."));
  if (!Number.isFinite(numero) || numero <= 0) {
    throw new Error(`${campo} deve ser maior que zero.`);
  }
  return Number(numero.toFixed(2));
}

function textoObrigatorioComercialNutri(valor: string, campo: string) {
  const texto = valor.trim();
  if (!texto) {
    throw new Error(`${campo} e obrigatorio.`);
  }
  return texto;
}

function criarIntervaloAgendaNutri() {
  const inicio = new Date();
  inicio.setHours(0, 0, 0, 0);
  const fim = new Date(inicio);
  fim.setDate(fim.getDate() + 7);
  fim.setHours(23, 59, 59, 999);

  return {
    inicio: inicio.toISOString(),
    fim: fim.toISOString()
  };
}

function ehMesmoDia(dataA: Date, dataB: Date) {
  return dataA.getFullYear() === dataB.getFullYear() && dataA.getMonth() === dataB.getMonth() && dataA.getDate() === dataB.getDate();
}

function formatarAgendaPeriodo(inicio: string, fim: string) {
  const inicioData = new Date(inicio);
  const fimData = new Date(fim);
  const data = new Intl.DateTimeFormat("pt-BR", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit"
  }).format(inicioData);
  const horaInicio = new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit"
  }).format(inicioData);
  const horaFim = new Intl.DateTimeFormat("pt-BR", {
    hour: "2-digit",
    minute: "2-digit"
  }).format(fimData);

  return `${data} · ${horaInicio} às ${horaFim}`;
}

function formatarNumero(valor: number) {
  return new Intl.NumberFormat("pt-BR").format(valor);
}

function formatarValorComercialNutri(valor: number, unidade: string) {
  if (unidade === "BRL") {
    return formatarMoedaNutri(valor);
  }
  if (unidade === "%") {
    return formatarPercentualNutri(valor);
  }
  if (unidade === "pacientes") {
    return `${formatarNumero(valor)} ${valor === 1 ? "paciente" : "pacientes"}`;
  }
  if (unidade === "pacotes") {
    return `${formatarNumero(valor)} ${valor === 1 ? "pacote" : "pacotes"}`;
  }
  return `${formatarNumero(valor)} ${unidade}`;
}

function formatarMoedaNutri(valor: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(valor);
}

function formatarPercentualNutri(valor: number) {
  return `${formatarDecimal(valor)}%`;
}

function formatarDecimal(valor: number) {
  return new Intl.NumberFormat("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(valor);
}

function formatarKcal(valor: number) {
  return `${formatarDecimal(valor)} kcal`;
}

function formatarMacro(valor: number) {
  return `${formatarDecimal(valor)} g`;
}

function formatarDataHora(valor: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(valor));
}

function textoPaciente(prontuario: ProntuarioNutriPro) {
  const partes = [
    prontuario.paciente.idade ? `${prontuario.paciente.idade} anos` : null,
    prontuario.paciente.telefone,
    prontuario.paciente.email
  ].filter(Boolean);

  return partes.length ? partes.join(" · ") : "Dados básicos do paciente nutricional.";
}
