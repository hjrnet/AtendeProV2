package br.com.atendepro.modules.lgpd.application.result;

import java.time.LocalDate;
import java.util.List;

import br.com.atendepro.modules.lgpd.domain.model.DocumentoLgpd;
import br.com.atendepro.modules.lgpd.domain.model.TipoDocumentoLgpd;

public record DocumentoLgpdResult(
        TipoDocumentoLgpd tipo,
        String versao,
        String titulo,
        String resumo,
        List<String> pontosPrincipais,
        boolean obrigatorioParaPiloto,
        LocalDate vigenteDesde
) {

    public static DocumentoLgpdResult de(DocumentoLgpd documento) {
        return new DocumentoLgpdResult(
                documento.tipo(),
                documento.versao(),
                documento.titulo(),
                documento.resumo(),
                documento.pontosPrincipais(),
                documento.obrigatorioParaPiloto(),
                documento.vigenteDesde()
        );
    }
}
