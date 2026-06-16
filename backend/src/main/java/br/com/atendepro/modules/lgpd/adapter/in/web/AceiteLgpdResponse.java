package br.com.atendepro.modules.lgpd.adapter.in.web;

import java.time.Instant;
import java.util.UUID;

import br.com.atendepro.modules.lgpd.application.result.AceiteLgpdResult;
import br.com.atendepro.modules.lgpd.domain.model.TipoDocumentoLgpd;
import br.com.atendepro.modules.lgpd.domain.model.TipoTitularLgpd;

public record AceiteLgpdResponse(
        UUID id,
        UUID empresaId,
        UUID usuarioId,
        TipoDocumentoLgpd tipoDocumento,
        String versaoDocumento,
        TipoTitularLgpd tipoTitular,
        UUID titularReferenciaId,
        String origem,
        Instant aceitoEm
) {

    public static AceiteLgpdResponse de(AceiteLgpdResult result) {
        return new AceiteLgpdResponse(
                result.id(),
                result.empresaId(),
                result.usuarioId(),
                result.tipoDocumento(),
                result.versaoDocumento(),
                result.tipoTitular(),
                result.titularReferenciaId(),
                result.origem(),
                result.aceitoEm()
        );
    }
}
