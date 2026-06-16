package br.com.atendepro.modules.lgpd.application.result;

import java.time.Instant;
import java.util.Map;
import java.util.UUID;

import br.com.atendepro.modules.lgpd.domain.model.AnonimizacaoDadosTitularLgpd;

public record AnonimizacaoDadosTitularLgpdResult(
        UUID empresaId,
        UUID clientePacienteId,
        Map<String, Integer> registrosAfetados,
        Instant anonimizadoEm
) {

    public static AnonimizacaoDadosTitularLgpdResult de(AnonimizacaoDadosTitularLgpd anonimizacao) {
        return new AnonimizacaoDadosTitularLgpdResult(
                anonimizacao.empresaId(),
                anonimizacao.clientePacienteId(),
                anonimizacao.registrosAfetados(),
                anonimizacao.anonimizadoEm()
        );
    }
}
