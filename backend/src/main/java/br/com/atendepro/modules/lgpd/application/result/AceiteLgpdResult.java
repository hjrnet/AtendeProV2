package br.com.atendepro.modules.lgpd.application.result;

import java.time.Instant;
import java.util.UUID;

import br.com.atendepro.modules.lgpd.domain.model.AceiteLgpd;
import br.com.atendepro.modules.lgpd.domain.model.TipoDocumentoLgpd;
import br.com.atendepro.modules.lgpd.domain.model.TipoTitularLgpd;

public record AceiteLgpdResult(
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

    public static AceiteLgpdResult de(AceiteLgpd aceite) {
        return new AceiteLgpdResult(
                aceite.id(),
                aceite.empresaId(),
                aceite.usuarioId(),
                aceite.tipoDocumento(),
                aceite.versaoDocumento(),
                aceite.tipoTitular(),
                aceite.titularReferenciaId(),
                aceite.origem(),
                aceite.aceitoEm()
        );
    }
}
