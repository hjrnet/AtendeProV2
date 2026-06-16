package br.com.atendepro.modules.lgpd.application.command;

import java.util.UUID;

public record AnonimizarDadosTitularLgpdCommand(
        UUID empresaId,
        UUID usuarioId,
        UUID clientePacienteId,
        String motivo,
        String confirmacao
) {
}
