package br.com.atendepro.modules.pagamento.application.result;

public record ObservabilidadePagamentosSandboxSaudeResult(
        String status,
        long totalDivergencias,
        long totalDivergenciasAltas,
        long totalDivergenciasMedias,
        long totalDivergenciasBaixas,
        String resumo
) {
}

