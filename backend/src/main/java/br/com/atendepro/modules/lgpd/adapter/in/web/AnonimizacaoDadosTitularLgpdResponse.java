package br.com.atendepro.modules.lgpd.adapter.in.web;

import java.time.Instant;
import java.util.Map;
import java.util.UUID;

import br.com.atendepro.modules.lgpd.application.result.AnonimizacaoDadosTitularLgpdResult;

public record AnonimizacaoDadosTitularLgpdResponse(
        UUID empresaId,
        UUID clientePacienteId,
        Map<String, Integer> registrosAfetados,
        Instant anonimizadoEm
) {

    public static AnonimizacaoDadosTitularLgpdResponse de(AnonimizacaoDadosTitularLgpdResult result) {
        return new AnonimizacaoDadosTitularLgpdResponse(
                result.empresaId(),
                result.clientePacienteId(),
                result.registrosAfetados(),
                result.anonimizadoEm()
        );
    }
}
