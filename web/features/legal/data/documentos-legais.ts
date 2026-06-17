import type { LucideIcon } from "lucide-react";
import { FileCheck2, Scale, ShieldCheck, Sparkles } from "lucide-react";

export type DocumentoLegalSlug = "termos" | "privacidade" | "consentimento" | "politica-ia";

export type DocumentoLegal = {
  slug: DocumentoLegalSlug;
  titulo: string;
  subtitulo: string;
  versao: string;
  status: string;
  icone: LucideIcon;
  secoes: Array<{
    titulo: string;
    itens: string[];
  }>;
};

export const documentosLegais: Record<DocumentoLegalSlug, DocumentoLegal> = {
  termos: {
    slug: "termos",
    titulo: "Termos de uso do piloto Beauty IA",
    subtitulo: "Regras minimas para uso controlado com dados reais.",
    versao: "R40-2026-06-16",
    status: "Base operacional para piloto controlado",
    icone: Scale,
    secoes: [
      {
        titulo: "Escopo",
        itens: [
          "Uso restrito a empresas aprovadas para piloto controlado.",
          "Sem checkout, cobranca real ou producao aberta nesta release.",
          "Copiloto limitado a explicacao financeira e operacional, sem IA clinica."
        ]
      },
      {
        titulo: "Responsabilidades",
        itens: [
          "Empresa piloto deve manter dados corretos e autorizados.",
          "AtendePro deve manter trilha de auditoria, rollback e controles proporcionais.",
          "Uso fora do escopo pode bloquear empresa ou funcionalidade."
        ]
      }
    ]
  },
  privacidade: {
    slug: "privacidade",
    titulo: "Politica de privacidade do piloto Beauty IA",
    subtitulo: "Transparencia sobre dados, finalidade, seguranca e direitos.",
    versao: "R40-2026-06-16",
    status: "Base operacional para piloto controlado",
    icone: ShieldCheck,
    secoes: [
      {
        titulo: "Dados e finalidades",
        itens: [
          "Dados de empresa, usuarios, clientes, procedimentos, produtos e custos podem ser tratados.",
          "Finalidades: operar Beauty IA, prestar suporte, auditar seguranca e atender solicitacoes.",
          "Dados sensiveis devem ser minimizados e tratados apenas quando necessarios."
        ]
      },
      {
        titulo: "Direitos e seguranca",
        itens: [
          "Titulares podem solicitar acesso, correcao, exportacao, exclusao ou anonimizacao conforme aplicavel.",
          "Dados demo e dados reais devem permanecer separados.",
          "Fotos reais seguem bloqueadas ate storage seguro e consentimento especifico."
        ]
      }
    ]
  },
  consentimento: {
    slug: "consentimento",
    titulo: "Consentimento para dados sensiveis Beauty IA",
    subtitulo: "Base para registrar aceite de cliente/paciente em procedimento estetico.",
    versao: "R40-2026-06-16",
    status: "Base operacional para piloto controlado",
    icone: FileCheck2,
    secoes: [
      {
        titulo: "Finalidade",
        itens: [
          "Autorizar uso controlado de dados para atendimento estetico e calculo financeiro.",
          "Registrar empresa, cliente/paciente, versao, data/hora, origem e usuario responsavel quando disponivel.",
          "IA nao realiza diagnostico, prescricao ou recomendacao clinica."
        ]
      },
      {
        titulo: "Limites",
        itens: [
          "Nao armazenar fotos reais sem storage seguro, consentimento especifico e auditoria.",
          "Titular pode pedir revisao, exportacao, exclusao ou anonimizacao conforme aplicavel.",
          "Consentimento deve estar vinculado ao cliente/paciente quando houver dado sensivel."
        ]
      }
    ]
  },
  "politica-ia": {
    slug: "politica-ia",
    titulo: "Politica de IA e minimizacao Beauty IA",
    subtitulo: "Guardrails para recomendacoes financeiras e operacionais com aprovacao humana.",
    versao: "R40-2026-06-16",
    status: "Obrigatoria para piloto controlado",
    icone: Sparkles,
    secoes: [
      {
        titulo: "Uso permitido",
        itens: [
          "IA limitada a explicar calculos financeiros e operacionais ja calculados pelo backend.",
          "Sugestoes de preco, pacote, estoque ou mensagem exigem aprovacao humana antes de qualquer acao.",
          "Versoes de politica e prompt devem acompanhar as respostas do Copiloto de Lucro."
        ]
      },
      {
        titulo: "Minimizacao e proibicoes",
        itens: [
          "Nao enviar nomes completos, fotos, anamnese, documentos, telefones, emails ou historico clinico quando um resumo operacional bastar.",
          "Nao realizar diagnostico, prescricao, triagem, prognostico ou recomendacao clinica.",
          "Logs devem registrar apenas metadados minimos: empresa, usuario, simulacao, versoes, status e contagem de sugestoes."
        ]
      }
    ]
  }
};
