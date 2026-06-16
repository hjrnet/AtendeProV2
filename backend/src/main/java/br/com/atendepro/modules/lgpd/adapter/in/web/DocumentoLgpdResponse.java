package br.com.atendepro.modules.lgpd.adapter.in.web;

import java.time.LocalDate;
import java.util.List;

import br.com.atendepro.modules.lgpd.application.result.DocumentoLgpdResult;
import br.com.atendepro.modules.lgpd.domain.model.TipoDocumentoLgpd;

public record DocumentoLgpdResponse(
        TipoDocumentoLgpd tipo,
        String versao,
        String titulo,
        String resumo,
        List<String> pontosPrincipais,
        boolean obrigatorioParaPiloto,
        LocalDate vigenteDesde
) {

    public static DocumentoLgpdResponse de(DocumentoLgpdResult result) {
        return new DocumentoLgpdResponse(
                result.tipo(),
                result.versao(),
                result.titulo(),
                result.resumo(),
                result.pontosPrincipais(),
                result.obrigatorioParaPiloto(),
                result.vigenteDesde()
        );
    }
}
