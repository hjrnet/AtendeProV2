package br.com.atendepro.modules.lgpd.application.command;

import java.util.UUID;

import br.com.atendepro.modules.lgpd.domain.model.TipoDocumentoLgpd;
import br.com.atendepro.modules.lgpd.domain.model.TipoTitularLgpd;

public record RegistrarAceiteLgpdCommand(
        UUID empresaId,
        UUID usuarioId,
        TipoDocumentoLgpd tipoDocumento,
        String documentoVersao,
        TipoTitularLgpd tipoTitular,
        UUID titularReferenciaId,
        String origem
) {
}
