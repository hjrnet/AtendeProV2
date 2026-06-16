package br.com.atendepro.modules.lgpd.application.result;

import java.time.Instant;
import java.util.Map;
import java.util.UUID;

import br.com.atendepro.modules.lgpd.domain.model.PacoteDadosTitularLgpd;

public record DadosTitularLgpdResult(
        UUID empresaId,
        UUID clientePacienteId,
        Map<String, Object> dados,
        Instant geradoEm
) {

    public static DadosTitularLgpdResult de(PacoteDadosTitularLgpd pacote, Instant geradoEm) {
        return new DadosTitularLgpdResult(
                pacote.empresaId(),
                pacote.clientePacienteId(),
                pacote.dados(),
                geradoEm
        );
    }
}
