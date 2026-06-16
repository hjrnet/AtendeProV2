package br.com.atendepro.modules.lgpd.adapter.in.web;

import java.time.Instant;
import java.util.Map;
import java.util.UUID;

import br.com.atendepro.modules.lgpd.application.result.DadosTitularLgpdResult;

public record DadosTitularLgpdResponse(
        UUID empresaId,
        UUID clientePacienteId,
        Map<String, Object> dados,
        Instant geradoEm
) {

    public static DadosTitularLgpdResponse de(DadosTitularLgpdResult result) {
        return new DadosTitularLgpdResponse(
                result.empresaId(),
                result.clientePacienteId(),
                result.dados(),
                result.geradoEm()
        );
    }
}
