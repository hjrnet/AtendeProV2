package br.com.atendepro.modules.pagamento.application.service;

import java.math.BigDecimal;
import java.time.Clock;
import java.time.Instant;
import java.time.LocalDate;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Map;
import java.util.List;
import java.util.UUID;
import java.time.format.DateTimeParseException;

import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;

import br.com.atendepro.modules.adminsaas.application.command.RegistrarEventoAuditoriaAdminSaasCommand;
import br.com.atendepro.modules.adminsaas.application.port.out.CarregarEmpresaAdminSaasPort;
import br.com.atendepro.modules.adminsaas.application.port.out.RegistrarEventoAuditoriaAdminSaasPort;
import br.com.atendepro.modules.assinatura.application.port.out.CarregarAssinaturaAtivaPorEmpresaPort;
import br.com.atendepro.modules.auth.application.permission.PermissaoAcessoService;
import br.com.atendepro.modules.auth.domain.model.PermissaoAcesso;
import br.com.atendepro.modules.pagamento.application.command.PrepararCheckoutPagamentoCommand;
import br.com.atendepro.modules.pagamento.application.command.RegistrarWebhookAsaasCommand;
import br.com.atendepro.modules.pagamento.application.command.ReconciliarDivergenciasPagamentosSandboxCommand;
import br.com.atendepro.modules.pagamento.application.port.in.PrepararCheckoutPagamentoUseCase;
import br.com.atendepro.modules.pagamento.application.port.in.ListarPagamentosSandboxUseCase;
import br.com.atendepro.modules.pagamento.application.port.in.ReconciliarDivergenciasPagamentosSandboxUseCase;
import br.com.atendepro.modules.pagamento.application.port.in.RegistrarWebhookAsaasUseCase;
import br.com.atendepro.modules.pagamento.application.port.in.ExportarObservabilidadePagamentosSandboxUseCase;
import br.com.atendepro.modules.pagamento.application.port.in.ObterSaudeObservabilidadePagamentosSandboxUseCase;
import br.com.atendepro.modules.pagamento.application.port.out.AtualizarCobrancaPagamentoPort;
import br.com.atendepro.modules.pagamento.application.port.out.AtualizarPagamentoAssinaturaPort;
import br.com.atendepro.modules.pagamento.application.port.out.CarregarCobrancaPagamentoPorReferenciaExternaPort;
import br.com.atendepro.modules.pagamento.application.port.out.CarregarEventoPagamentoGatewayPort;
import br.com.atendepro.modules.pagamento.application.port.out.CarregarPagamentoAssinaturaPorAssinaturaExternaPort;
import br.com.atendepro.modules.pagamento.application.port.in.ObterObservabilidadePagamentosSandboxUseCase;
import br.com.atendepro.modules.pagamento.application.port.out.SalvarCobrancaPagamentoPort;
import br.com.atendepro.modules.pagamento.application.port.out.SalvarEventoPagamentoGatewayPort;
import br.com.atendepro.modules.pagamento.application.port.out.SalvarPagamentoAssinaturaPort;
import br.com.atendepro.modules.pagamento.application.result.CheckoutPagamentoResult;
import br.com.atendepro.modules.pagamento.application.result.ObservabilidadePagamentosSandboxSaudeResult;
import br.com.atendepro.modules.pagamento.application.port.out.ListarPagamentosSandboxPort;
import br.com.atendepro.modules.pagamento.application.port.out.ObterObservabilidadePagamentosSandboxPort;
import br.com.atendepro.modules.pagamento.application.result.ReconciliacaoDivergenciaPagamentosSandboxItemResult;
import br.com.atendepro.modules.pagamento.application.result.ReconciliacaoDivergenciasPagamentosSandboxResult;
import br.com.atendepro.modules.pagamento.application.result.PagamentoSandboxResumoResult;
import br.com.atendepro.modules.pagamento.application.result.PagamentosSandboxObservabilidadeResult;
import br.com.atendepro.modules.pagamento.application.result.WebhookPagamentoResult;
import br.com.atendepro.modules.pagamento.domain.model.AmbientePagamento;
import br.com.atendepro.modules.pagamento.domain.model.CobrancaPagamento;
import br.com.atendepro.modules.pagamento.domain.model.EventoPagamentoGateway;
import br.com.atendepro.modules.pagamento.domain.model.PagamentoAssinatura;
import br.com.atendepro.modules.pagamento.domain.model.ProvedorPagamento;
import br.com.atendepro.modules.pagamento.domain.model.StatusCobrancaPagamento;
import br.com.atendepro.modules.pagamento.domain.model.TipoEventoPagamentoGateway;
import br.com.atendepro.modules.plano.application.port.out.CarregarPlanoPorIdPort;
import br.com.atendepro.shared.application.pagination.Paginacao;
import br.com.atendepro.shared.application.pagination.ResultadoPaginado;
import br.com.atendepro.shared.domain.exception.BusinessException;

@Service
@Profile("!test")
@EnableConfigurationProperties(PagamentosProperties.class)
public class PagamentoService implements
        PrepararCheckoutPagamentoUseCase,
        RegistrarWebhookAsaasUseCase,
        ListarPagamentosSandboxUseCase,
        ObterObservabilidadePagamentosSandboxUseCase,
        ObterSaudeObservabilidadePagamentosSandboxUseCase,
        ExportarObservabilidadePagamentosSandboxUseCase,
        ReconciliarDivergenciasPagamentosSandboxUseCase {

    private final PermissaoAcessoService permissaoAcessoService;
    private final CarregarEmpresaAdminSaasPort carregarEmpresaAdminSaasPort;
    private final CarregarPlanoPorIdPort carregarPlanoPorIdPort;
    private final CarregarAssinaturaAtivaPorEmpresaPort carregarAssinaturaAtivaPorEmpresaPort;
    private final SalvarPagamentoAssinaturaPort salvarPagamentoAssinaturaPort;
    private final AtualizarPagamentoAssinaturaPort atualizarPagamentoAssinaturaPort;
    private final SalvarCobrancaPagamentoPort salvarCobrancaPagamentoPort;
    private final AtualizarCobrancaPagamentoPort atualizarCobrancaPagamentoPort;
    private final SalvarEventoPagamentoGatewayPort salvarEventoPagamentoGatewayPort;
    private final CarregarEventoPagamentoGatewayPort carregarEventoPagamentoGatewayPort;
    private final CarregarPagamentoAssinaturaPorAssinaturaExternaPort carregarPagamentoPorAssinaturaExternaPort;
    private final CarregarCobrancaPagamentoPorReferenciaExternaPort carregarCobrancaPorReferenciaExternaPort;
    private final ListarPagamentosSandboxPort listarPagamentosSandboxPort;
    private final ObterObservabilidadePagamentosSandboxPort obterObservabilidadePagamentosSandboxPort;
    private final RegistrarEventoAuditoriaAdminSaasPort registrarEventoAuditoriaAdminSaasPort;
    private final PagamentosProperties properties;
    private final Clock clock;

    public PagamentoService(
            PermissaoAcessoService permissaoAcessoService,
            CarregarEmpresaAdminSaasPort carregarEmpresaAdminSaasPort,
            CarregarPlanoPorIdPort carregarPlanoPorIdPort,
            CarregarAssinaturaAtivaPorEmpresaPort carregarAssinaturaAtivaPorEmpresaPort,
            SalvarPagamentoAssinaturaPort salvarPagamentoAssinaturaPort,
            AtualizarPagamentoAssinaturaPort atualizarPagamentoAssinaturaPort,
            SalvarCobrancaPagamentoPort salvarCobrancaPagamentoPort,
            AtualizarCobrancaPagamentoPort atualizarCobrancaPagamentoPort,
            SalvarEventoPagamentoGatewayPort salvarEventoPagamentoGatewayPort,
            CarregarEventoPagamentoGatewayPort carregarEventoPagamentoGatewayPort,
            CarregarPagamentoAssinaturaPorAssinaturaExternaPort carregarPagamentoPorAssinaturaExternaPort,
            CarregarCobrancaPagamentoPorReferenciaExternaPort carregarCobrancaPorReferenciaExternaPort,
            ListarPagamentosSandboxPort listarPagamentosSandboxPort,
            ObterObservabilidadePagamentosSandboxPort obterObservabilidadePagamentosSandboxPort,
            RegistrarEventoAuditoriaAdminSaasPort registrarEventoAuditoriaAdminSaasPort,
            PagamentosProperties properties,
            Clock clock
    ) {
        this.permissaoAcessoService = permissaoAcessoService;
        this.carregarEmpresaAdminSaasPort = carregarEmpresaAdminSaasPort;
        this.carregarPlanoPorIdPort = carregarPlanoPorIdPort;
        this.carregarAssinaturaAtivaPorEmpresaPort = carregarAssinaturaAtivaPorEmpresaPort;
        this.salvarPagamentoAssinaturaPort = salvarPagamentoAssinaturaPort;
        this.atualizarPagamentoAssinaturaPort = atualizarPagamentoAssinaturaPort;
        this.salvarCobrancaPagamentoPort = salvarCobrancaPagamentoPort;
        this.atualizarCobrancaPagamentoPort = atualizarCobrancaPagamentoPort;
        this.salvarEventoPagamentoGatewayPort = salvarEventoPagamentoGatewayPort;
        this.carregarEventoPagamentoGatewayPort = carregarEventoPagamentoGatewayPort;
        this.carregarPagamentoPorAssinaturaExternaPort = carregarPagamentoPorAssinaturaExternaPort;
        this.carregarCobrancaPorReferenciaExternaPort = carregarCobrancaPorReferenciaExternaPort;
        this.listarPagamentosSandboxPort = listarPagamentosSandboxPort;
        this.obterObservabilidadePagamentosSandboxPort = obterObservabilidadePagamentosSandboxPort;
        this.registrarEventoAuditoriaAdminSaasPort = registrarEventoAuditoriaAdminSaasPort;
        this.properties = properties;
        this.clock = clock;
    }

    @Override
    public ResultadoPaginado<PagamentoSandboxResumoResult> listarPagamentosSandbox(
            Paginacao paginacao,
            UUID empresaId,
            String status
    ) {
        validarAcessoAdminSaas();
        validarAmbienteSeguro();
        return listarPagamentosSandboxPort.listarPagamentosSandbox(paginacao, empresaId, status);
    }

    @Override
    public PagamentosSandboxObservabilidadeResult consultarObservabilidadePagamentosSandbox(
            UUID empresaId,
            String statusAssinatura,
            String eventoTipo,
            String tipoDivergencia,
            String severidade,
            String dataInicio,
            String dataFim
    ) {
        validarAcessoAdminSaas();
        validarAmbienteSeguro();
        LocalDate[] intervalo = resolverIntervaloDatasObservabilidade(dataInicio, dataFim);
        return obterObservabilidadePagamentosSandboxPort.consultarObservabilidadePagamentosSandbox(
                empresaId,
                statusAssinatura,
                eventoTipo,
                tipoDivergencia,
                severidade,
                intervalo[0],
                intervalo[1]
        );
    }

    @Override
    public ObservabilidadePagamentosSandboxSaudeResult consultarSaudeObservabilidadePagamentosSandbox(
            UUID empresaId,
            String statusAssinatura,
            String eventoTipo,
            String tipoDivergencia,
            String severidade,
            String dataInicio,
            String dataFim
    ) {
        PagamentosSandboxObservabilidadeResult observabilidade = consultarObservabilidadePagamentosSandbox(
                empresaId,
                statusAssinatura,
                eventoTipo,
                tipoDivergencia,
                severidade,
                dataInicio,
                dataFim
        );

        long totalAltas = observabilidade.divergencias().stream()
                .filter(divergencia -> "ALTA".equals(divergencia.severidade()))
                .count();
        long totalMedias = observabilidade.divergencias().stream()
                .filter(divergencia -> "MEDIA".equals(divergencia.severidade()))
                .count();
        long totalBaixas = observabilidade.divergencias().stream()
                .filter(divergencia -> "BAIXA".equals(divergencia.severidade()))
                .count();

        var totalDivergencias = observabilidade.divergencias().size();
        var status = calcularStatusSaude(totalAltas, totalMedias, totalDivergencias);
        var resumo = gerarResumoSaude(totalDivergencias, totalAltas, totalMedias, totalBaixas);

        return new ObservabilidadePagamentosSandboxSaudeResult(
                status,
                totalDivergencias,
                totalAltas,
                totalMedias,
                totalBaixas,
                resumo
        );
    }

    @Override
    public byte[] exportarObservabilidadePagamentosSandboxCsv(
            UUID empresaId,
            String statusAssinatura,
            String eventoTipo,
            String tipoDivergencia,
            String severidade,
            String dataInicio,
            String dataFim
    ) {
        PagamentosSandboxObservabilidadeResult observabilidade = consultarObservabilidadePagamentosSandbox(
                empresaId,
                statusAssinatura,
                eventoTipo,
                tipoDivergencia,
                severidade,
                dataInicio,
                dataFim
        );

        var csv = new StringBuilder();
        csv.append("metrica,valor\n");
        csv.append("total_checkouts_preparados,").append(observabilidade.indicadores().totalCheckoutsPreparados()).append('\n');
        csv.append("total_cobrancas_pendentes,").append(observabilidade.indicadores().totalCobrancasPendentes()).append('\n');
        csv.append("total_cobrancas_recebidas,").append(observabilidade.indicadores().totalCobrancasRecebidas()).append('\n');
        csv.append("total_cobrancas_vencidas,").append(observabilidade.indicadores().totalCobrancasVencidas()).append('\n');
        csv.append("total_cobrancas_canceladas,").append(observabilidade.indicadores().totalCobrancasCanceladas()).append('\n');
        csv.append("total_webhooks_processados,").append(observabilidade.indicadores().totalWebhooksProcessados()).append('\n');
        csv.append("total_webhooks_nao_processados,").append(observabilidade.indicadores().totalWebhooksNaoProcessados()).append('\n');
        csv.append("total_webhooks_duplicados,").append(observabilidade.indicadores().totalWebhooksDuplicados()).append('\n');
        csv.append("total_divergencias,").append(observabilidade.indicadores().totalDivergencias()).append('\n');
        csv.append('\n');

        csv.append("pagamento_assinatura_id,empresa_id,plano_id,assinatura_interna_id,tipo_divergencia,severidade,descricao,");
        csv.append("status_assinatura,status_cobranca,assinatura_externa_id,cobranca_externa_id,evento_tipo,evento_processado,criado_em,atualizado_em\n");

        for (var divergencia : observabilidade.divergencias()) {
            csv.append(escapeCsv(divergencia.pagamentoAssinaturaId().toString())).append(',');
            csv.append(escapeCsv(divergencia.empresaId().toString())).append(',');
            csv.append(escapeCsv(divergencia.planoId() == null ? "" : divergencia.planoId().toString())).append(',');
            csv.append(escapeCsv(divergencia.assinaturaInternaId() == null ? "" : divergencia.assinaturaInternaId().toString())).append(',');
            csv.append(escapeCsv(divergencia.tipoDivergencia())).append(',');
            csv.append(escapeCsv(divergencia.severidade())).append(',');
            csv.append(escapeCsv(divergencia.descricao())).append(',');
            csv.append(escapeCsv(divergencia.statusAssinatura())).append(',');
            csv.append(escapeCsv(divergencia.statusCobranca())).append(',');
            csv.append(escapeCsv(divergencia.assinaturaExternaId() == null ? "" : divergencia.assinaturaExternaId())).append(',');
            csv.append(escapeCsv(divergencia.cobrancaExternaId() == null ? "" : divergencia.cobrancaExternaId())).append(',');
            csv.append(escapeCsv(divergencia.eventoTipo() == null ? "" : divergencia.eventoTipo())).append(',');
            csv.append(escapeCsv(divergencia.eventoProcessado() == null ? "" : divergencia.eventoProcessado().toString())).append(',');
            csv.append(escapeCsv(divergencia.criadoEm().toString())).append(',');
            csv.append(escapeCsv(divergencia.atualizadoEm().toString())).append('\n');
        }

        return csv.toString().getBytes(StandardCharsets.UTF_8);
    }

    @Override
    public ReconciliacaoDivergenciasPagamentosSandboxResult reconciliarDivergenciasPagamentosSandbox(
            ReconciliarDivergenciasPagamentosSandboxCommand command
    ) {
        validarAcessoAdminSaas();
        validarAmbienteSeguro();
        resolverIntervaloDatasObservabilidade(command.dataInicio(), command.dataFim());

        PagamentosSandboxObservabilidadeResult observabilidade = consultarObservabilidadePagamentosSandbox(
                command.empresaId(),
                command.statusAssinatura(),
                command.eventoTipo(),
                command.tipoDivergencia(),
                command.severidade(),
                command.dataInicio(),
                command.dataFim()
        );

        List<ReconciliacaoDivergenciaPagamentosSandboxItemResult> itens = new ArrayList<>();
        int totalProcessadas = 0;
        int totalIgnoradas = 0;
        int totalDuplicadas = 0;
        int totalFalhas = 0;

        for (var divergencia : observabilidade.divergencias()) {
            TipoEventoPagamentoGateway eventoReconciliacao = eventoReconciliacao(divergencia.tipoDivergencia());
            if (eventoReconciliacao == null) {
                totalIgnoradas++;
                itens.add(new ReconciliacaoDivergenciaPagamentosSandboxItemResult(
                        divergencia.pagamentoAssinaturaId(),
                        divergencia.tipoDivergencia(),
                        null,
                        false,
                        false,
                        true,
                        "IGNORADO",
                        "Sem regra de reconciliacao para este tipo de divergencia."
                ));
                continue;
            }

            if (divergencia.assinaturaExternaId() == null || divergencia.cobrancaExternaId() == null) {
                totalIgnoradas++;
                itens.add(new ReconciliacaoDivergenciaPagamentosSandboxItemResult(
                        divergencia.pagamentoAssinaturaId(),
                        divergencia.tipoDivergencia(),
                        eventoReconciliacao.name(),
                        false,
                        false,
                        true,
                        "IGNORADO",
                        "Divergencia sem identificadores externos para o webhook."
                ));
                continue;
            }

            try {
                WebhookPagamentoResult reconciliacao = registrarWebhook(new RegistrarWebhookAsaasCommand(
                        command.token(),
                        eventoReconciliacao.name(),
                        divergencia.cobrancaExternaId(),
                        divergencia.assinaturaExternaId(),
                        "{\"source\":\"admin-saas-r33\",\"tipoDivergencia\":\"" + divergencia.tipoDivergencia() + "\"}"
                ));

                if (reconciliacao.duplicado()) {
                    totalDuplicadas++;
                } else if (reconciliacao.processado()) {
                    totalProcessadas++;
                } else {
                    totalFalhas++;
                }

                itens.add(new ReconciliacaoDivergenciaPagamentosSandboxItemResult(
                        divergencia.pagamentoAssinaturaId(),
                        divergencia.tipoDivergencia(),
                        eventoReconciliacao.name(),
                        reconciliacao.processado(),
                        reconciliacao.duplicado(),
                        false,
                        reconciliacao.processado() ? "PROCESSADO" : reconciliacao.duplicado() ? "DUPLICADO" : "FALHA",
                        reconciliacao.mensagem()
                ));
            } catch (BusinessException exception) {
                totalFalhas++;
                itens.add(new ReconciliacaoDivergenciaPagamentosSandboxItemResult(
                        divergencia.pagamentoAssinaturaId(),
                        divergencia.tipoDivergencia(),
                        eventoReconciliacao.name(),
                        false,
                        false,
                        false,
                        "FALHA",
                        exception.getMessage()
                ));
            }
        }

        return new ReconciliacaoDivergenciasPagamentosSandboxResult(
                observabilidade.divergencias().size(),
                totalProcessadas,
                totalIgnoradas,
                totalDuplicadas,
                totalFalhas,
                itens
        );
    }

    @Override
    public CheckoutPagamentoResult prepararCheckout(PrepararCheckoutPagamentoCommand command) {
        validarAcessoAdminSaas();
        validarAmbienteSeguro();
        validarEmpresaPlano(command.empresaId(), command.planoId());

        var assinatura = carregarAssinaturaAtivaPorEmpresaPort.carregarAssinaturaAtivaPorEmpresa(command.empresaId())
                .orElseThrow(() -> new BusinessException(
                        "ASSINATURA_INTERNA_NAO_ENCONTRADA",
                        "Empresa precisa de assinatura interna antes de preparar pagamento sandbox."
                ));
        Instant agora = Instant.now(clock);
        String sufixo = UUID.randomUUID().toString();
        var pagamento = PagamentoAssinatura.prepararSandbox(
                command.empresaId(),
                command.planoId(),
                assinatura.id(),
                "cus_sandbox_" + sufixo,
                "sub_sandbox_" + sufixo,
                "chk_sandbox_" + sufixo,
                agora
        );
        var cobranca = CobrancaPagamento.pendente(
                pagamento.id(),
                "pay_sandbox_" + sufixo,
                BigDecimal.ZERO,
                LocalDate.now(clock).plusDays(7),
                normalizarFormaPagamento(command.formaPagamentoPreferida()),
                agora
        );
        var evento = EventoPagamentoGateway.recebido(
                pagamento.id(),
                AmbientePagamento.SANDBOX,
                TipoEventoPagamentoGateway.CHECKOUT_PREPARADO,
                pagamento.checkoutExternoId(),
                pagamento.assinaturaExternaId(),
                "{\"sandbox\":true}",
                true,
                agora
        );

        salvarPagamentoAssinaturaPort.salvarPagamentoAssinatura(pagamento);
        salvarCobrancaPagamentoPort.salvarCobrancaPagamento(cobranca);
        salvarEventoPagamentoGatewayPort.salvarEventoPagamentoGateway(evento);
        registrarAuditoria(
                "PAGAMENTO_CHECKOUT_PREPARADO",
                "INFO",
                "Checkout de pagamento sandbox preparado.",
                pagamento,
                evento.tipo().name()
        );

        return CheckoutPagamentoResult.de(pagamento, assinatura.id());
    }

    @Override
    public WebhookPagamentoResult registrarWebhook(RegistrarWebhookAsaasCommand command) {
        validarAmbienteSeguro();
        validarWebhookToken(command.token());
        TipoEventoPagamentoGateway tipo = mapearTipo(command.event());
        String eventoExternoId = eventoExternoId(command);

        var eventoExistente = carregarEventoPagamentoGatewayPort.carregarEvento(
                ProvedorPagamento.ASAAS,
                tipo,
                eventoExternoId
        );
        if (eventoExistente.isPresent()) {
            return new WebhookPagamentoResult(eventoExistente.get().id(), tipo, eventoExistente.get().processado(), true, "Evento ja registrado.");
        }

        Instant agora = Instant.now(clock);
        var pagamento = carregarPagamentoPorAssinaturaExternaPort.carregarPorAssinaturaExterna(command.subscriptionId());
        boolean processado = pagamento.isPresent();
        var evento = EventoPagamentoGateway.recebido(
                pagamento.map(PagamentoAssinatura::id).orElse(null),
                AmbientePagamento.SANDBOX,
                tipo,
                eventoExternoId,
                command.paymentId(),
                sanitizarPayload(command.payload()),
                processado,
                agora
        );
        salvarEventoPagamentoGatewayPort.salvarEventoPagamentoGateway(evento);

        pagamento.ifPresent(pagamentoAssinatura -> reconciliarPagamento(tipo, command.paymentId(), pagamentoAssinatura, agora));
        registrarAuditoria(
                processado ? "PAGAMENTO_WEBHOOK_PROCESSADO" : "PAGAMENTO_WEBHOOK_SEM_ASSINATURA",
                processado ? "INFO" : "WARN",
                processado ? "Webhook Asaas sandbox processado." : "Webhook Asaas sandbox registrado sem assinatura interna correspondente.",
                pagamento.orElse(null),
                tipo.name()
        );

        return new WebhookPagamentoResult(evento.id(), tipo, processado, false, processado ? "Webhook processado." : "Webhook registrado sem reconciliacao.");
    }

    private void reconciliarPagamento(
            TipoEventoPagamentoGateway tipo,
            String cobrancaExternaId,
            PagamentoAssinatura pagamento,
            Instant agora
    ) {
        carregarCobrancaPorReferenciaExternaPort.carregarPorCobrancaExterna(cobrancaExternaId)
                .ifPresent(cobranca -> atualizarCobrancaPagamentoPort.atualizarCobrancaPagamento(
                        cobranca.alterarStatus(mapearStatusCobranca(tipo), agora)
                ));

        if (tipo == TipoEventoPagamentoGateway.PAYMENT_RECEIVED) {
            atualizarPagamentoAssinaturaPort.atualizarPagamentoAssinatura(pagamento.ativar(agora));
        } else if (tipo == TipoEventoPagamentoGateway.PAYMENT_OVERDUE) {
            atualizarPagamentoAssinaturaPort.atualizarPagamentoAssinatura(pagamento.marcarFalhaPagamento(agora));
        } else if (tipo == TipoEventoPagamentoGateway.PAYMENT_DELETED || tipo == TipoEventoPagamentoGateway.PAYMENT_REFUNDED) {
            atualizarPagamentoAssinaturaPort.atualizarPagamentoAssinatura(pagamento.cancelar(agora));
        }
    }

    private StatusCobrancaPagamento mapearStatusCobranca(TipoEventoPagamentoGateway tipo) {
        return switch (tipo) {
            case PAYMENT_RECEIVED -> StatusCobrancaPagamento.RECEBIDO;
            case PAYMENT_OVERDUE -> StatusCobrancaPagamento.ATRASADO;
            case PAYMENT_DELETED -> StatusCobrancaPagamento.CANCELADO;
            case PAYMENT_REFUNDED -> StatusCobrancaPagamento.ESTORNADO;
            default -> StatusCobrancaPagamento.PENDENTE;
        };
    }

    private TipoEventoPagamentoGateway eventoReconciliacao(String tipoDivergencia) {
        return switch (tipoDivergencia) {
            case "COBRANCA_RECEBIDA_SEM_WEBHOOK", "ASSINATURA_ATIVA_SEM_CONFIRMACAO_PAGAMENTO" ->
                    TipoEventoPagamentoGateway.PAYMENT_RECEIVED;
            case "ASSINATURA_CANCELADA_COM_EVENTO_ATIVO" -> TipoEventoPagamentoGateway.PAYMENT_DELETED;
            default -> null;
        };
    }

    private TipoEventoPagamentoGateway mapearTipo(String evento) {
        try {
            return TipoEventoPagamentoGateway.valueOf(evento);
        } catch (IllegalArgumentException | NullPointerException exception) {
            throw new BusinessException("PAGAMENTO_WEBHOOK_EVENTO_INVALIDO", "Evento de pagamento nao suportado nesta release.");
        }
    }

    private void validarEmpresaPlano(UUID empresaId, UUID planoId) {
        if (carregarEmpresaAdminSaasPort.carregarEmpresa(empresaId).isEmpty()) {
            throw new BusinessException("EMPRESA_NAO_ENCONTRADA", "Empresa nao encontrada para pagamento.");
        }
        if (carregarPlanoPorIdPort.carregarPlanoPorId(planoId).isEmpty()) {
            throw new BusinessException("PLANO_NAO_ENCONTRADO", "Plano nao encontrado para pagamento.");
        }
    }

    private void validarAmbienteSeguro() {
        if (properties.producaoSolicitada()) {
            throw new BusinessException("PAGAMENTOS_PRODUCAO_BLOQUEADA", "Pagamentos em producao estao bloqueados na R30.");
        }
    }

    private void validarWebhookToken(String token) {
        String esperado = properties.asaasWebhookToken();
        if (esperado != null && !esperado.isBlank() && !esperado.equals(token)) {
            throw new BusinessException("PAGAMENTO_WEBHOOK_TOKEN_INVALIDO", "Token de webhook invalido.");
        }
    }

    private String calcularStatusSaude(long totalAltas, long totalMedias, long totalDivergencias) {
        if (totalAltas >= 3) {
            return "CRITICO";
        }
        if (totalAltas >= 1 || totalMedias >= 4) {
            return "ATENCAO";
        }
        if (totalDivergencias >= 1) {
            return "ATENCAO";
        }
        return "SAUDAVEL";
    }

    private String gerarResumoSaude(long totalDivergencias, long totalAltas, long totalMedias, long totalBaixas) {
        if (totalDivergencias == 0) {
            return "Nenhuma divergencia ativa no periodo filtrado.";
        }

        return String.format(
                "%d divergencia(s) ativas: %d alta, %d media, %d baixa.",
                totalDivergencias,
                totalAltas,
                totalMedias,
                totalBaixas
        );
    }

    private LocalDate[] resolverIntervaloDatasObservabilidade(String dataInicio, String dataFim) {
        LocalDate inicio = normalizarDataFiltro(dataInicio, "dataInicio");
        LocalDate fim = normalizarDataFiltro(dataFim, "dataFim");

        if (inicio != null && fim != null && inicio.isAfter(fim)) {
            throw new BusinessException(
                    "PAGAMENTOS_DATA_INVALIDA",
                    "A data de inicio nao pode ser posterior a data fim."
            );
        }

        return new LocalDate[]{inicio, fim};
    }

    private LocalDate normalizarDataFiltro(String valor, String parametro) {
        if (valor == null || valor.isBlank()) {
            return null;
        }
        try {
            return LocalDate.parse(valor);
        } catch (DateTimeParseException exception) {
            throw new BusinessException(
                    "PAGAMENTOS_DATA_FORMATO_INVALIDO",
                    String.format("Parametro %s deve ser informado no formato yyyy-MM-dd.", parametro)
            );
        }
    }

    private String normalizarFormaPagamento(String formaPagamento) {
        return formaPagamento == null || formaPagamento.isBlank() ? "PIX" : formaPagamento.trim().toUpperCase();
    }

    private String eventoExternoId(RegistrarWebhookAsaasCommand command) {
        return command.event() + ":" + command.paymentId();
    }

    private String escapeCsv(String valor) {
        if (valor == null) {
            return "";
        }
        String texto = valor.replace("\"", "\"\"");
        return "\"" + texto + "\"";
    }

    private String sanitizarPayload(String payload) {
        if (payload == null || payload.isBlank()) {
            return "{}";
        }
        return payload
                .replaceAll("(?i)\"apiKey\"\\s*:\\s*\"[^\"]+\"", "\"apiKey\":\"***\"")
                .replaceAll("(?i)\"access_token\"\\s*:\\s*\"[^\"]+\"", "\"access_token\":\"***\"");
    }

    private void registrarAuditoria(
            String tipo,
            String severidade,
            String descricao,
            PagamentoAssinatura pagamento,
            String evento
    ) {
        registrarEventoAuditoriaAdminSaasPort.registrarEvento(new RegistrarEventoAuditoriaAdminSaasCommand(
                tipo,
                severidade,
                descricao,
                pagamento == null ? null : pagamento.empresaId(),
                null,
                "PAGAMENTO",
                pagamento == null ? null : pagamento.id(),
                Map.of("evento", evento, "provedor", ProvedorPagamento.ASAAS.name(), "ambiente", AmbientePagamento.SANDBOX.name())
        ));
    }

    private void validarAcessoAdminSaas() {
        permissaoAcessoService.validarPermissao(PermissaoAcesso.ACESSAR_ADMIN_SAAS);
    }
}
