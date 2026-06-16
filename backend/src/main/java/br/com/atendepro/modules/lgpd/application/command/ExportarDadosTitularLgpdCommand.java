package br.com.atendepro.modules.lgpd.application.command;

import java.util.UUID;

public record ExportarDadosTitularLgpdCommand(
        UUID empresaId,
        UUID usuarioId,
        UUID clientePacienteId
) {
}
