package br.com.atendepro.modules.beauty.adapter.in.web;

import java.net.URI;
import java.util.Map;
import java.util.UUID;

import org.springframework.context.annotation.Profile;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import br.com.atendepro.modules.beauty.application.command.ConsultarIntegracoesOperacionaisBeautyProCommand;
import br.com.atendepro.modules.beauty.application.command.AtualizarFichaEsteticaBeautyProCommand;
import br.com.atendepro.modules.beauty.application.command.ConsultarProntuarioBeautyProCommand;
import br.com.atendepro.modules.beauty.application.command.ConsultarSegurancaOperacionalBeautyProCommand;
import br.com.atendepro.modules.beauty.application.command.ConsultarVisaoBeautyProCommand;
import br.com.atendepro.modules.beauty.application.command.CriarFichaEsteticaBeautyProCommand;
import br.com.atendepro.modules.beauty.application.command.ListarProtocolosBeautyProCommand;
import br.com.atendepro.modules.beauty.application.command.ListarClientesBeautyProCommand;
import br.com.atendepro.modules.beauty.application.command.ListarFichasEsteticasBeautyProCommand;
import br.com.atendepro.modules.beauty.application.port.in.ConsultarIntegracoesOperacionaisBeautyProUseCase;
import br.com.atendepro.modules.beauty.application.port.in.AtualizarFichaEsteticaBeautyProUseCase;
import br.com.atendepro.modules.beauty.application.port.in.ConsultarProntuarioBeautyProUseCase;
import br.com.atendepro.modules.beauty.application.port.in.ConsultarSegurancaOperacionalBeautyProUseCase;
import br.com.atendepro.modules.beauty.application.port.in.ConsultarVisaoBeautyProUseCase;
import br.com.atendepro.modules.beauty.application.port.in.CriarEvidenciaEvolucaoBeautyProUseCase;
import br.com.atendepro.modules.beauty.application.port.in.CriarProtocoloBeautyProUseCase;
import br.com.atendepro.modules.beauty.application.port.in.CriarFichaEsteticaBeautyProUseCase;
import br.com.atendepro.modules.beauty.application.port.in.CriarTermoConsentimentoBeautyProUseCase;
import br.com.atendepro.modules.beauty.application.port.in.DetalharProtocoloBeautyProUseCase;
import br.com.atendepro.modules.beauty.application.port.in.ListarClientesBeautyProUseCase;
import br.com.atendepro.modules.beauty.application.port.in.ListarFichasEsteticasBeautyProUseCase;
import br.com.atendepro.modules.beauty.application.port.in.ListarProtocolosBeautyProUseCase;
import br.com.atendepro.modules.beauty.application.port.in.RegistrarSessaoProtocoloBeautyProUseCase;
import br.com.atendepro.modules.beauty.application.port.in.VincularProdutoBeautyProUseCase;
import br.com.atendepro.modules.empresa.application.context.TenantContext;
import br.com.atendepro.modules.empresa.application.context.TenantContextHolder;
import br.com.atendepro.modules.lgpd.application.command.RegistrarAcessoDadosSensiveisCommand;
import br.com.atendepro.modules.lgpd.application.port.in.RegistrarAcessoDadosSensiveisUseCase;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/beauty-pro")
@Profile("!test")
public class BeautyProController {

    private final ConsultarVisaoBeautyProUseCase consultarVisaoBeautyProUseCase;
    private final ConsultarIntegracoesOperacionaisBeautyProUseCase consultarIntegracoesOperacionaisBeautyProUseCase;
    private final ListarClientesBeautyProUseCase listarClientesBeautyProUseCase;
    private final ConsultarProntuarioBeautyProUseCase consultarProntuarioBeautyProUseCase;
    private final CriarFichaEsteticaBeautyProUseCase criarFichaEsteticaBeautyProUseCase;
    private final AtualizarFichaEsteticaBeautyProUseCase atualizarFichaEsteticaBeautyProUseCase;
    private final ListarFichasEsteticasBeautyProUseCase listarFichasEsteticasBeautyProUseCase;
    private final CriarProtocoloBeautyProUseCase criarProtocoloBeautyProUseCase;
    private final ListarProtocolosBeautyProUseCase listarProtocolosBeautyProUseCase;
    private final DetalharProtocoloBeautyProUseCase detalharProtocoloBeautyProUseCase;
    private final RegistrarSessaoProtocoloBeautyProUseCase registrarSessaoProtocoloBeautyProUseCase;
    private final ConsultarSegurancaOperacionalBeautyProUseCase consultarSegurancaOperacionalBeautyProUseCase;
    private final CriarTermoConsentimentoBeautyProUseCase criarTermoConsentimentoBeautyProUseCase;
    private final CriarEvidenciaEvolucaoBeautyProUseCase criarEvidenciaEvolucaoBeautyProUseCase;
    private final VincularProdutoBeautyProUseCase vincularProdutoBeautyProUseCase;
    private final RegistrarAcessoDadosSensiveisUseCase registrarAcessoDadosSensiveisUseCase;

    public BeautyProController(
            ConsultarVisaoBeautyProUseCase consultarVisaoBeautyProUseCase,
            ConsultarIntegracoesOperacionaisBeautyProUseCase consultarIntegracoesOperacionaisBeautyProUseCase,
            ListarClientesBeautyProUseCase listarClientesBeautyProUseCase,
            ConsultarProntuarioBeautyProUseCase consultarProntuarioBeautyProUseCase,
            CriarFichaEsteticaBeautyProUseCase criarFichaEsteticaBeautyProUseCase,
            AtualizarFichaEsteticaBeautyProUseCase atualizarFichaEsteticaBeautyProUseCase,
            ListarFichasEsteticasBeautyProUseCase listarFichasEsteticasBeautyProUseCase,
            CriarProtocoloBeautyProUseCase criarProtocoloBeautyProUseCase,
            ListarProtocolosBeautyProUseCase listarProtocolosBeautyProUseCase,
            DetalharProtocoloBeautyProUseCase detalharProtocoloBeautyProUseCase,
            RegistrarSessaoProtocoloBeautyProUseCase registrarSessaoProtocoloBeautyProUseCase,
            ConsultarSegurancaOperacionalBeautyProUseCase consultarSegurancaOperacionalBeautyProUseCase,
            CriarTermoConsentimentoBeautyProUseCase criarTermoConsentimentoBeautyProUseCase,
            CriarEvidenciaEvolucaoBeautyProUseCase criarEvidenciaEvolucaoBeautyProUseCase,
            VincularProdutoBeautyProUseCase vincularProdutoBeautyProUseCase,
            RegistrarAcessoDadosSensiveisUseCase registrarAcessoDadosSensiveisUseCase
    ) {
        this.consultarVisaoBeautyProUseCase = consultarVisaoBeautyProUseCase;
        this.consultarIntegracoesOperacionaisBeautyProUseCase = consultarIntegracoesOperacionaisBeautyProUseCase;
        this.listarClientesBeautyProUseCase = listarClientesBeautyProUseCase;
        this.consultarProntuarioBeautyProUseCase = consultarProntuarioBeautyProUseCase;
        this.criarFichaEsteticaBeautyProUseCase = criarFichaEsteticaBeautyProUseCase;
        this.atualizarFichaEsteticaBeautyProUseCase = atualizarFichaEsteticaBeautyProUseCase;
        this.listarFichasEsteticasBeautyProUseCase = listarFichasEsteticasBeautyProUseCase;
        this.criarProtocoloBeautyProUseCase = criarProtocoloBeautyProUseCase;
        this.listarProtocolosBeautyProUseCase = listarProtocolosBeautyProUseCase;
        this.detalharProtocoloBeautyProUseCase = detalharProtocoloBeautyProUseCase;
        this.registrarSessaoProtocoloBeautyProUseCase = registrarSessaoProtocoloBeautyProUseCase;
        this.consultarSegurancaOperacionalBeautyProUseCase = consultarSegurancaOperacionalBeautyProUseCase;
        this.criarTermoConsentimentoBeautyProUseCase = criarTermoConsentimentoBeautyProUseCase;
        this.criarEvidenciaEvolucaoBeautyProUseCase = criarEvidenciaEvolucaoBeautyProUseCase;
        this.vincularProdutoBeautyProUseCase = vincularProdutoBeautyProUseCase;
        this.registrarAcessoDadosSensiveisUseCase = registrarAcessoDadosSensiveisUseCase;
    }

    @GetMapping("/visao")
    public ResponseEntity<VisaoBeautyProResponse> consultarVisaoBeautyPro(
            @RequestParam(required = false) UUID empresaId
    ) {
        return ResponseEntity.ok(VisaoBeautyProResponse.de(
                consultarVisaoBeautyProUseCase.consultarVisaoBeautyPro(new ConsultarVisaoBeautyProCommand(empresaId))
        ));
    }

    @GetMapping("/integracoes-operacionais")
    public ResponseEntity<IntegracoesOperacionaisBeautyProResponse> consultarIntegracoesOperacionais(
            @RequestParam(required = false) UUID empresaId
    ) {
        return ResponseEntity.ok(IntegracoesOperacionaisBeautyProResponse.de(
                consultarIntegracoesOperacionaisBeautyProUseCase.consultarIntegracoesOperacionais(
                        new ConsultarIntegracoesOperacionaisBeautyProCommand(empresaId)
                )
        ));
    }

    @GetMapping("/clientes")
    public ResponseEntity<ClientesBeautyProResponse> listarClientesBeautyPro(
            @RequestParam(required = false) UUID empresaId,
            @RequestParam(required = false) String busca
    ) {
        return ResponseEntity.ok(ClientesBeautyProResponse.de(
                listarClientesBeautyProUseCase.listarClientesBeautyPro(new ListarClientesBeautyProCommand(empresaId, busca))
        ));
    }

    @GetMapping("/clientes/{clienteId}/prontuario")
    public ResponseEntity<ProntuarioBeautyProResponse> consultarProntuarioBeautyPro(
            @PathVariable UUID clienteId,
            @RequestParam(required = false) UUID empresaId
    ) {
        return consultarProntuarioBeautyProUseCase
                .consultarProntuarioBeautyPro(new ConsultarProntuarioBeautyProCommand(empresaId, clienteId))
                .map(result -> {
                    registrarAcessoSensivel(
                            "ACESSO_SENSIVEL_PRONTUARIO_BEAUTY",
                            "Acesso ao prontuario Beauty Pro registrado para auditoria LGPD.",
                            resolverEmpresaAuditoria(empresaId, result.cliente().empresaId()),
                            "CLIENTE_PACIENTE",
                            clienteId,
                            Map.of(
                                    "origem", "beauty-prontuario",
                                    "possuiFichaAtual", Boolean.toString(result.fichaAtual() != null),
                                    "totalFichas", Long.toString(result.resumo().fichasEsteticas())
                            )
                    );
                    return ProntuarioBeautyProResponse.de(result);
                })
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping("/clientes/{clienteId}/fichas-esteticas")
    public ResponseEntity<FichaEsteticaBeautyProResponse> criarFichaEstetica(
            @PathVariable UUID clienteId,
            @RequestParam(required = false) UUID empresaId,
            @Valid @RequestBody SalvarFichaEsteticaBeautyProRequest request
    ) {
        FichaEsteticaBeautyProResponse response = FichaEsteticaBeautyProResponse.de(
                criarFichaEsteticaBeautyProUseCase.criarFichaEstetica(request.paraCriacaoCommand(empresaId, clienteId))
        );
        return ResponseEntity.created(URI.create("/api/beauty-pro/clientes/" + clienteId + "/fichas-esteticas/" + response.id()))
                .body(response);
    }

    @PutMapping("/clientes/{clienteId}/fichas-esteticas/{fichaId}")
    public ResponseEntity<FichaEsteticaBeautyProResponse> atualizarFichaEstetica(
            @PathVariable UUID clienteId,
            @PathVariable UUID fichaId,
            @RequestParam(required = false) UUID empresaId,
            @Valid @RequestBody SalvarFichaEsteticaBeautyProRequest request
    ) {
        return atualizarFichaEsteticaBeautyProUseCase
                .atualizarFichaEstetica(request.paraAtualizacaoCommand(empresaId, clienteId, fichaId))
                .map(FichaEsteticaBeautyProResponse::de)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/clientes/{clienteId}/fichas-esteticas")
    public ResponseEntity<FichasEsteticasBeautyProResponse> listarFichasEsteticas(
            @PathVariable UUID clienteId,
            @RequestParam(required = false) UUID empresaId
    ) {
        var fichas = listarFichasEsteticasBeautyProUseCase.listarFichasEsteticas(
                new ListarFichasEsteticasBeautyProCommand(empresaId, clienteId)
        );
        UUID empresaAuditoria = fichas.isEmpty() ? null : fichas.get(0).empresaId();
        registrarAcessoSensivel(
                "ACESSO_SENSIVEL_FICHA_ESTETICA_BEAUTY",
                "Listagem de fichas esteticas Beauty Pro registrada para auditoria LGPD.",
                resolverEmpresaAuditoria(empresaId, empresaAuditoria),
                "CLIENTE_PACIENTE",
                clienteId,
                Map.of(
                        "origem", "beauty-fichas-esteticas",
                        "totalFichas", Integer.toString(fichas.size())
                )
        );
        return ResponseEntity.ok(FichasEsteticasBeautyProResponse.de(fichas));
    }

    @PostMapping("/clientes/{clienteId}/protocolos")
    public ResponseEntity<ProtocoloBeautyProResponse> criarProtocolo(
            @PathVariable UUID clienteId,
            @RequestParam(required = false) UUID empresaId,
            @Valid @RequestBody CriarProtocoloBeautyProRequest request
    ) {
        ProtocoloBeautyProResponse response = ProtocoloBeautyProResponse.de(
                criarProtocoloBeautyProUseCase.criarProtocolo(request.paraCommand(empresaId, clienteId))
        );
        return ResponseEntity.created(URI.create("/api/beauty-pro/clientes/" + clienteId + "/protocolos/" + response.id()))
                .body(response);
    }

    @GetMapping("/clientes/{clienteId}/protocolos")
    public ResponseEntity<ProtocolosBeautyProResponse> listarProtocolos(
            @PathVariable UUID clienteId,
            @RequestParam(required = false) UUID empresaId
    ) {
        return ResponseEntity.ok(ProtocolosBeautyProResponse.de(
                listarProtocolosBeautyProUseCase.listarProtocolos(new ListarProtocolosBeautyProCommand(empresaId, clienteId))
        ));
    }

    @GetMapping("/clientes/{clienteId}/protocolos/{protocoloId}")
    public ResponseEntity<ProtocoloBeautyProResponse> detalharProtocolo(
            @PathVariable UUID clienteId,
            @PathVariable UUID protocoloId,
            @RequestParam(required = false) UUID empresaId
    ) {
        return detalharProtocoloBeautyProUseCase
                .detalharProtocolo(new br.com.atendepro.modules.beauty.application.command.DetalharProtocoloBeautyProCommand(empresaId, clienteId, protocoloId))
                .map(result -> {
                    registrarAcessoSensivel(
                            "ACESSO_SENSIVEL_PROTOCOLO_BEAUTY",
                            "Detalhe de protocolo Beauty Pro registrado para auditoria LGPD.",
                            resolverEmpresaAuditoria(empresaId, result.empresaId()),
                            "PROTOCOLO_BEAUTY",
                            protocoloId,
                            Map.of(
                                    "origem", "beauty-protocolo",
                                    "clientePacienteId", clienteId.toString(),
                                    "totalSessoes", Integer.toString(result.sessoes().size())
                            )
                    );
                    return ProtocoloBeautyProResponse.de(result);
                })
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping("/clientes/{clienteId}/protocolos/{protocoloId}/sessoes")
    public ResponseEntity<SessaoProtocoloBeautyProResponse> registrarSessao(
            @PathVariable UUID clienteId,
            @PathVariable UUID protocoloId,
            @RequestParam(required = false) UUID empresaId,
            @Valid @RequestBody RegistrarSessaoProtocoloBeautyProRequest request
    ) {
        return registrarSessaoProtocoloBeautyProUseCase
                .registrarSessao(request.paraCommand(empresaId, clienteId, protocoloId))
                .map(response -> ResponseEntity.created(URI.create("/api/beauty-pro/clientes/" + clienteId + "/protocolos/" + protocoloId + "/sessoes/" + response.id()))
                        .body(SessaoProtocoloBeautyProResponse.de(response)))
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/clientes/{clienteId}/seguranca-operacional")
    public ResponseEntity<SegurancaOperacionalBeautyProResponse> consultarSegurancaOperacional(
            @PathVariable UUID clienteId,
            @RequestParam(required = false) UUID empresaId
    ) {
        return ResponseEntity.ok(SegurancaOperacionalBeautyProResponse.de(
                consultarSegurancaOperacionalBeautyProUseCase.consultarSegurancaOperacional(
                        new ConsultarSegurancaOperacionalBeautyProCommand(empresaId, clienteId)
                )
        ));
    }

    @PostMapping("/clientes/{clienteId}/termos")
    public ResponseEntity<TermoConsentimentoBeautyProResponse> criarTermoConsentimento(
            @PathVariable UUID clienteId,
            @RequestParam(required = false) UUID empresaId,
            @Valid @RequestBody CriarTermoConsentimentoBeautyProRequest request
    ) {
        TermoConsentimentoBeautyProResponse response = TermoConsentimentoBeautyProResponse.de(
                criarTermoConsentimentoBeautyProUseCase.criarTermoConsentimento(request.paraCommand(empresaId, clienteId))
        );
        return ResponseEntity.created(URI.create("/api/beauty-pro/clientes/" + clienteId + "/termos/" + response.id()))
                .body(response);
    }

    @PostMapping("/clientes/{clienteId}/evidencias")
    public ResponseEntity<EvidenciaEvolucaoBeautyProResponse> criarEvidenciaEvolucao(
            @PathVariable UUID clienteId,
            @RequestParam(required = false) UUID empresaId,
            @Valid @RequestBody CriarEvidenciaEvolucaoBeautyProRequest request
    ) {
        EvidenciaEvolucaoBeautyProResponse response = EvidenciaEvolucaoBeautyProResponse.de(
                criarEvidenciaEvolucaoBeautyProUseCase.criarEvidenciaEvolucao(request.paraCommand(empresaId, clienteId))
        );
        return ResponseEntity.created(URI.create("/api/beauty-pro/clientes/" + clienteId + "/evidencias/" + response.id()))
                .body(response);
    }

    @PostMapping("/clientes/{clienteId}/produtos")
    public ResponseEntity<ProdutoUtilizadoBeautyProResponse> vincularProduto(
            @PathVariable UUID clienteId,
            @RequestParam(required = false) UUID empresaId,
            @Valid @RequestBody VincularProdutoBeautyProRequest request
    ) {
        ProdutoUtilizadoBeautyProResponse response = ProdutoUtilizadoBeautyProResponse.de(
                vincularProdutoBeautyProUseCase.vincularProduto(request.paraCommand(empresaId, clienteId))
        );
        return ResponseEntity.created(URI.create("/api/beauty-pro/clientes/" + clienteId + "/produtos/" + response.id()))
                .body(response);
    }

    private void registrarAcessoSensivel(
            String tipo,
            String descricao,
            UUID empresaId,
            String referenciaTipo,
            UUID referenciaId,
            Map<String, String> metadados
    ) {
        registrarAcessoDadosSensiveisUseCase.registrarAcesso(new RegistrarAcessoDadosSensiveisCommand(
                tipo,
                descricao,
                empresaId,
                usuarioContextoId(),
                referenciaTipo,
                referenciaId,
                metadados
        ));
    }

    private UUID resolverEmpresaAuditoria(UUID empresaParam, UUID empresaResultado) {
        if (empresaResultado != null) {
            return empresaResultado;
        }
        return TenantContextHolder.contextoAtual()
                .map(TenantContext::empresaId)
                .orElse(empresaParam);
    }

    private UUID usuarioContextoId() {
        return TenantContextHolder.contextoAtual()
                .map(TenantContext::usuarioId)
                .orElse(null);
    }
}
