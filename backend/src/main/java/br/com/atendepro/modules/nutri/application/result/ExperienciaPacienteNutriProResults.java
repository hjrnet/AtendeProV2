package br.com.atendepro.modules.nutri.application.result;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

public final class ExperienciaPacienteNutriProResults {

    private ExperienciaPacienteNutriProResults() {
    }

    public record ListaComprasResult(
            UUID empresaId,
            UUID pacienteId,
            UUID planoId,
            String objetivoPlano,
            List<GrupoListaComprasResult> grupos,
            Instant geradoEm
    ) {
    }

    public record GrupoListaComprasResult(String categoria, List<ItemListaComprasResult> itens) {
    }

    public record ItemListaComprasResult(
            String nome,
            String categoria,
            BigDecimal quantidade,
            String unidadeMedida,
            String refeicoes,
            String observacoes
    ) {
    }

    public record RegistroDiarioResult(
            UUID id,
            UUID empresaId,
            UUID pacienteId,
            UUID planoId,
            String refeicaoNome,
            String texto,
            String evidenciaUrl,
            String statusRevisao,
            String parecerProfissional,
            String criadoPor,
            Instant registradoEm,
            Instant atualizadoEm
    ) {
    }

    public record MetaAcompanhamentoResult(
            UUID id,
            UUID empresaId,
            UUID pacienteId,
            String tipo,
            String descricao,
            BigDecimal valorMeta,
            String unidade,
            LocalDate dataInicio,
            LocalDate dataAlvo,
            String status,
            Instant criadoEm,
            Instant atualizadoEm
    ) {
    }

    public record LembreteAcompanhamentoResult(
            UUID id,
            UUID empresaId,
            UUID pacienteId,
            String titulo,
            String descricao,
            String horario,
            String frequencia,
            String status,
            Instant criadoEm,
            Instant atualizadoEm
    ) {
    }

    public record MensagemAcompanhamentoResult(
            UUID id,
            UUID empresaId,
            UUID pacienteId,
            String remetenteTipo,
            String remetenteNome,
            String texto,
            String contexto,
            boolean lidaPeloPaciente,
            boolean lidaPeloProfissional,
            Instant enviadaEm
    ) {
    }

    public record EvolucaoPacienteResult(
            String tipo,
            String titulo,
            String descricao,
            String status,
            Instant data
    ) {
    }

    public record SubstituicaoAlimentarResult(
            UUID id,
            UUID empresaId,
            UUID pacienteId,
            UUID planoId,
            UUID refeicaoId,
            String alimentoOrigem,
            String alimentoSubstituto,
            String grupo,
            String objetivo,
            String restricaoAlimentar,
            BigDecimal quantidadeEquivalente,
            String unidadeMedida,
            String observacoes,
            Instant criadoEm,
            Instant atualizadoEm
    ) {
    }

    public record MaterialEducativoResult(
            UUID id,
            UUID empresaId,
            UUID pacienteId,
            UUID planoId,
            String tipo,
            String titulo,
            String objetivo,
            String conteudo,
            String linkAnexo,
            String observacoes,
            Instant criadoEm,
            Instant atualizadoEm
    ) {
    }

    public record ExameAvancadoResult(
            UUID id,
            UUID empresaId,
            UUID pacienteId,
            String tipo,
            String nome,
            BigDecimal valor,
            String unidadeMedida,
            LocalDate dataExame,
            String status,
            String observacoes,
            Instant criadoEm,
            Instant atualizadoEm
    ) {
    }

    public record IndicadorGerencialNutriProResult(String nome, BigDecimal valor, String unidade) {
    }

    public record PerfilCarteiraNutriProResult(String segmento, long total) {
    }

    public record RelatorioGerencialNutriProResult(
            UUID empresaId,
            Instant geradoEm,
            List<IndicadorGerencialNutriProResult> indicadores,
            List<PerfilCarteiraNutriProResult> perfilCarteira
    ) {
    }

    public record IndicadorComercialNutriProResult(
            String codigo,
            String titulo,
            BigDecimal valor,
            String unidade,
            String descricao,
            String status
    ) {
    }

    public record OportunidadeComercialNutriProResult(
            UUID pacienteId,
            String pacienteNome,
            String tipo,
            String prioridade,
            String descricao,
            String acaoRecomendada,
            String evidencia
    ) {
    }

    public record PrecificacaoComercialNutriProResult(
            String codigo,
            String titulo,
            BigDecimal precoMinimo,
            BigDecimal precoRecomendado,
            BigDecimal margemAlvoPercentual,
            String descricao
    ) {
    }

    public record RenovacaoComercialNutriProResult(
            UUID pacienteId,
            String pacienteNome,
            UUID planoId,
            String status,
            String descricao,
            String proximaAcao
    ) {
    }

    public record TemplateComunicacaoNutriProResult(
            String codigo,
            String titulo,
            String contexto,
            String texto,
            boolean exigeAprovacaoHumana,
            boolean envioAutomatico
    ) {
    }

    public record VisaoComercialNutriProResult(
            UUID empresaId,
            Instant geradoEm,
            List<IndicadorComercialNutriProResult> indicadores,
            List<OportunidadeComercialNutriProResult> oportunidades,
            List<PrecificacaoComercialNutriProResult> precificacoes,
            List<RenovacaoComercialNutriProResult> renovacoes,
            List<TemplateComunicacaoNutriProResult> templates
    ) {
    }

    public record ConfiguracaoComercialNutriProResult(
            UUID empresaId,
            int diasSemRetornoAlerta,
            int diasPlanoAntigoAlerta,
            BigDecimal ticketRetornoPrevisto,
            BigDecimal ticketPacotePrevisto,
            List<PrecificacaoComercialNutriProResult> precificacoes,
            List<TemplateComunicacaoNutriProResult> templates,
            Instant atualizadoEm
    ) {
    }
}
