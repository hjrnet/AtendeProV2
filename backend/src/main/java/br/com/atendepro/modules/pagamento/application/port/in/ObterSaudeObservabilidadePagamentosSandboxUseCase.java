package br.com.atendepro.modules.pagamento.application.port.in;

import java.util.UUID;

import br.com.atendepro.modules.pagamento.application.result.ObservabilidadePagamentosSandboxSaudeResult;

public interface ObterSaudeObservabilidadePagamentosSandboxUseCase {

    ObservabilidadePagamentosSandboxSaudeResult consultarSaudeObservabilidadePagamentosSandbox(
            UUID empresaId,
            String statusAssinatura,
            String eventoTipo,
            String tipoDivergencia,
            String severidade,
            String dataInicio,
            String dataFim
    );
}

