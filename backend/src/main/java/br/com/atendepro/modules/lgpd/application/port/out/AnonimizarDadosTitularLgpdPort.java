package br.com.atendepro.modules.lgpd.application.port.out;

import java.time.Instant;
import java.util.UUID;

import br.com.atendepro.modules.lgpd.domain.model.AnonimizacaoDadosTitularLgpd;

public interface AnonimizarDadosTitularLgpdPort {
    AnonimizacaoDadosTitularLgpd anonimizarDadosTitular(UUID empresaId, UUID clientePacienteId, Instant anonimizadoEm);
}
