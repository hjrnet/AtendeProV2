package br.com.atendepro.modules.lgpd.application.port.out;

import java.util.UUID;

import br.com.atendepro.modules.lgpd.domain.model.PacoteDadosTitularLgpd;

public interface CarregarDadosTitularLgpdPort {
    PacoteDadosTitularLgpd carregarDadosTitular(UUID empresaId, UUID clientePacienteId);
}
