package br.com.atendepro.modules.lgpd.adapter.in.web;

import java.util.UUID;

import br.com.atendepro.modules.lgpd.application.command.AnonimizarDadosTitularLgpdCommand;
import jakarta.validation.constraints.NotBlank;

public record AnonimizarDadosTitularLgpdRequest(
        UUID empresaId,
        UUID usuarioId,
        @NotBlank(message = "motivo e obrigatorio")
        String motivo,
        @NotBlank(message = "confirmacao e obrigatoria")
        String confirmacao
) {

    public AnonimizarDadosTitularLgpdCommand paraCommand(
            UUID empresaContextoId,
            UUID usuarioContextoId,
            UUID clientePacienteId
    ) {
        return new AnonimizarDadosTitularLgpdCommand(
                empresaContextoId == null ? empresaId : empresaContextoId,
                usuarioContextoId == null ? usuarioId : usuarioContextoId,
                clientePacienteId,
                motivo,
                confirmacao
        );
    }
}
