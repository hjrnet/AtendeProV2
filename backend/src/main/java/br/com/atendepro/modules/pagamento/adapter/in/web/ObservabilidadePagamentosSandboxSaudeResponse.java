package br.com.atendepro.modules.pagamento.adapter.in.web;

public record ObservabilidadePagamentosSandboxSaudeResponse(
        String status,
        long totalDivergencias,
        long totalDivergenciasAltas,
        long totalDivergenciasMedias,
        long totalDivergenciasBaixas,
        String resumo
) {

    public static ObservabilidadePagamentosSandboxSaudeResponse de(
            br.com.atendepro.modules.pagamento.application.result.ObservabilidadePagamentosSandboxSaudeResult result
    ) {
        return new ObservabilidadePagamentosSandboxSaudeResponse(
                result.status(),
                result.totalDivergencias(),
                result.totalDivergenciasAltas(),
                result.totalDivergenciasMedias(),
                result.totalDivergenciasBaixas(),
                result.resumo()
        );
    }
}

