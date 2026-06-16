package br.com.atendepro.modules.lgpd.application.port.in;

import java.util.List;

import br.com.atendepro.modules.lgpd.application.result.DocumentoLgpdResult;

public interface ConsultarDocumentosLgpdUseCase {
    List<DocumentoLgpdResult> consultarDocumentosObrigatorios();
}
