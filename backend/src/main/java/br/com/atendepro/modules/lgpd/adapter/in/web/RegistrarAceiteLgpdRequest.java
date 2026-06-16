package br.com.atendepro.modules.lgpd.adapter.in.web;

import java.util.UUID;

import br.com.atendepro.modules.lgpd.application.command.RegistrarAceiteLgpdCommand;
import br.com.atendepro.modules.lgpd.domain.model.TipoDocumentoLgpd;
import br.com.atendepro.modules.lgpd.domain.model.TipoTitularLgpd;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record RegistrarAceiteLgpdRequest(
        UUID empresaId,
        UUID usuarioId,
        @NotNull(message = "tipoDocumento e obrigatorio")
        TipoDocumentoLgpd tipoDocumento,
        @NotBlank(message = "documentoVersao e obrigatoria")
        String documentoVersao,
        @NotNull(message = "tipoTitular e obrigatorio")
        TipoTitularLgpd tipoTitular,
        UUID titularReferenciaId,
        String origem
) {

    public RegistrarAceiteLgpdCommand paraCommand(UUID empresaContextoId, UUID usuarioContextoId) {
        return new RegistrarAceiteLgpdCommand(
                empresaContextoId == null ? empresaId : empresaContextoId,
                usuarioContextoId == null ? usuarioId : usuarioContextoId,
                tipoDocumento,
                documentoVersao,
                tipoTitular,
                titularReferenciaId,
                origem
        );
    }
}
