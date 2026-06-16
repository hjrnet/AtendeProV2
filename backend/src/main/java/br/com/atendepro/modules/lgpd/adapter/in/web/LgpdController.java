package br.com.atendepro.modules.lgpd.adapter.in.web;

import java.net.URI;
import java.util.List;
import java.util.UUID;

import org.springframework.context.annotation.Profile;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import br.com.atendepro.modules.empresa.application.context.TenantContext;
import br.com.atendepro.modules.empresa.application.context.TenantContextHolder;
import br.com.atendepro.modules.lgpd.application.port.in.ConsultarDocumentosLgpdUseCase;
import br.com.atendepro.modules.lgpd.application.command.ExportarDadosTitularLgpdCommand;
import br.com.atendepro.modules.lgpd.application.port.in.AnonimizarDadosTitularLgpdUseCase;
import br.com.atendepro.modules.lgpd.application.port.in.ExportarDadosTitularLgpdUseCase;
import br.com.atendepro.modules.lgpd.application.port.in.RegistrarAceiteLgpdUseCase;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/lgpd")
@Profile("!test")
public class LgpdController {

    private final ConsultarDocumentosLgpdUseCase consultarDocumentosLgpdUseCase;
    private final RegistrarAceiteLgpdUseCase registrarAceiteLgpdUseCase;
    private final ExportarDadosTitularLgpdUseCase exportarDadosTitularLgpdUseCase;
    private final AnonimizarDadosTitularLgpdUseCase anonimizarDadosTitularLgpdUseCase;

    public LgpdController(
            ConsultarDocumentosLgpdUseCase consultarDocumentosLgpdUseCase,
            RegistrarAceiteLgpdUseCase registrarAceiteLgpdUseCase,
            ExportarDadosTitularLgpdUseCase exportarDadosTitularLgpdUseCase,
            AnonimizarDadosTitularLgpdUseCase anonimizarDadosTitularLgpdUseCase
    ) {
        this.consultarDocumentosLgpdUseCase = consultarDocumentosLgpdUseCase;
        this.registrarAceiteLgpdUseCase = registrarAceiteLgpdUseCase;
        this.exportarDadosTitularLgpdUseCase = exportarDadosTitularLgpdUseCase;
        this.anonimizarDadosTitularLgpdUseCase = anonimizarDadosTitularLgpdUseCase;
    }

    @GetMapping("/documentos")
    public ResponseEntity<List<DocumentoLgpdResponse>> consultarDocumentos() {
        return ResponseEntity.ok(consultarDocumentosLgpdUseCase.consultarDocumentosObrigatorios()
                .stream()
                .map(DocumentoLgpdResponse::de)
                .toList());
    }

    @PostMapping("/aceites")
    public ResponseEntity<AceiteLgpdResponse> registrarAceite(
            @Valid @RequestBody RegistrarAceiteLgpdRequest request
    ) {
        AceiteLgpdResponse response = AceiteLgpdResponse.de(registrarAceiteLgpdUseCase.registrarAceite(
                request.paraCommand(empresaContextoId(), usuarioContextoId())
        ));
        return ResponseEntity.created(URI.create("/api/lgpd/aceites/" + response.id())).body(response);
    }

    @GetMapping("/titulares/{clientePacienteId}/exportacao")
    public ResponseEntity<DadosTitularLgpdResponse> exportarDadosTitular(
            @PathVariable UUID clientePacienteId,
            @RequestParam(required = false) UUID empresaId
    ) {
        UUID empresaContextoId = empresaContextoId();
        return ResponseEntity.ok(DadosTitularLgpdResponse.de(
                exportarDadosTitularLgpdUseCase.exportarDadosTitular(new ExportarDadosTitularLgpdCommand(
                        empresaContextoId == null ? empresaId : empresaContextoId,
                        usuarioContextoId(),
                        clientePacienteId
                ))
        ));
    }

    @PostMapping("/titulares/{clientePacienteId}/anonimizacao")
    public ResponseEntity<AnonimizacaoDadosTitularLgpdResponse> anonimizarDadosTitular(
            @PathVariable UUID clientePacienteId,
            @Valid @RequestBody AnonimizarDadosTitularLgpdRequest request
    ) {
        return ResponseEntity.ok(AnonimizacaoDadosTitularLgpdResponse.de(
                anonimizarDadosTitularLgpdUseCase.anonimizarDadosTitular(
                        request.paraCommand(empresaContextoId(), usuarioContextoId(), clientePacienteId)
                )
        ));
    }

    private UUID empresaContextoId() {
        return TenantContextHolder.contextoAtual()
                .map(TenantContext::empresaId)
                .orElse(null);
    }

    private UUID usuarioContextoId() {
        return TenantContextHolder.contextoAtual()
                .map(TenantContext::usuarioId)
                .orElse(null);
    }
}
