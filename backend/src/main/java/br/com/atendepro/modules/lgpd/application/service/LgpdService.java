package br.com.atendepro.modules.lgpd.application.service;

import java.time.Clock;
import java.time.Instant;
import java.util.List;

import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;

import br.com.atendepro.modules.lgpd.application.command.RegistrarAceiteLgpdCommand;
import br.com.atendepro.modules.lgpd.application.port.in.ConsultarDocumentosLgpdUseCase;
import br.com.atendepro.modules.lgpd.application.port.in.RegistrarAceiteLgpdUseCase;
import br.com.atendepro.modules.lgpd.application.port.out.SalvarAceiteLgpdPort;
import br.com.atendepro.modules.lgpd.application.result.AceiteLgpdResult;
import br.com.atendepro.modules.lgpd.application.result.DocumentoLgpdResult;
import br.com.atendepro.modules.lgpd.domain.model.AceiteLgpd;
import br.com.atendepro.modules.lgpd.domain.model.DocumentoLgpd;
import br.com.atendepro.shared.domain.exception.BusinessException;

@Service
@Profile("!test")
public class LgpdService implements ConsultarDocumentosLgpdUseCase, RegistrarAceiteLgpdUseCase {

    private final SalvarAceiteLgpdPort salvarAceiteLgpdPort;
    private final Clock clock;

    public LgpdService(SalvarAceiteLgpdPort salvarAceiteLgpdPort, Clock clock) {
        this.salvarAceiteLgpdPort = salvarAceiteLgpdPort;
        this.clock = clock;
    }

    @Override
    public List<DocumentoLgpdResult> consultarDocumentosObrigatorios() {
        return DocumentoLgpd.catalogoR40().stream()
                .map(DocumentoLgpdResult::de)
                .toList();
    }

    @Override
    public AceiteLgpdResult registrarAceite(RegistrarAceiteLgpdCommand command) {
        DocumentoLgpd documento = DocumentoLgpd.buscarObrigatorio(command.tipoDocumento());
        if (!documento.versao().equals(command.documentoVersao())) {
            throw new BusinessException(
                    "LGPD_DOCUMENTO_VERSAO_DESATUALIZADA",
                    "Versao do documento LGPD nao corresponde a versao vigente."
            );
        }

        AceiteLgpd aceite = AceiteLgpd.registrar(
                command.empresaId(),
                command.usuarioId(),
                command.tipoDocumento(),
                command.documentoVersao(),
                command.tipoTitular(),
                command.titularReferenciaId(),
                command.origem(),
                Instant.now(clock)
        );
        salvarAceiteLgpdPort.salvarAceite(aceite);
        return AceiteLgpdResult.de(aceite);
    }
}
