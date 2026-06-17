package br.com.atendepro.modules.precificacao.application.result;

public record SugestaoPrecificacaoAssistidaResult(
        String tipo,
        String titulo,
        String descricao,
        boolean requerAprovacaoHumana
) {
}
