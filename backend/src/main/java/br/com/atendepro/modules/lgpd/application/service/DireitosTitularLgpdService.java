package br.com.atendepro.modules.lgpd.application.service;

import java.time.Clock;
import java.time.Instant;
import java.util.Map;

import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import br.com.atendepro.modules.adminsaas.application.command.RegistrarEventoAuditoriaAdminSaasCommand;
import br.com.atendepro.modules.adminsaas.application.port.out.RegistrarEventoAuditoriaAdminSaasPort;
import br.com.atendepro.modules.lgpd.application.command.AnonimizarDadosTitularLgpdCommand;
import br.com.atendepro.modules.lgpd.application.command.ExportarDadosTitularLgpdCommand;
import br.com.atendepro.modules.lgpd.application.port.in.AnonimizarDadosTitularLgpdUseCase;
import br.com.atendepro.modules.lgpd.application.port.in.ExportarDadosTitularLgpdUseCase;
import br.com.atendepro.modules.lgpd.application.port.out.AnonimizarDadosTitularLgpdPort;
import br.com.atendepro.modules.lgpd.application.port.out.CarregarDadosTitularLgpdPort;
import br.com.atendepro.modules.lgpd.application.result.AnonimizacaoDadosTitularLgpdResult;
import br.com.atendepro.modules.lgpd.application.result.DadosTitularLgpdResult;
import br.com.atendepro.modules.lgpd.domain.model.AnonimizacaoDadosTitularLgpd;
import br.com.atendepro.modules.lgpd.domain.model.PacoteDadosTitularLgpd;
import br.com.atendepro.shared.domain.exception.BusinessException;

@Service
@Profile("!test")
public class DireitosTitularLgpdService implements ExportarDadosTitularLgpdUseCase, AnonimizarDadosTitularLgpdUseCase {

    private static final String CONFIRMACAO_ANONIMIZAR = "ANONIMIZAR";

    private final CarregarDadosTitularLgpdPort carregarDadosTitularLgpdPort;
    private final AnonimizarDadosTitularLgpdPort anonimizarDadosTitularLgpdPort;
    private final RegistrarEventoAuditoriaAdminSaasPort registrarEventoAuditoriaAdminSaasPort;
    private final Clock clock;

    public DireitosTitularLgpdService(
            CarregarDadosTitularLgpdPort carregarDadosTitularLgpdPort,
            AnonimizarDadosTitularLgpdPort anonimizarDadosTitularLgpdPort,
            RegistrarEventoAuditoriaAdminSaasPort registrarEventoAuditoriaAdminSaasPort,
            Clock clock
    ) {
        this.carregarDadosTitularLgpdPort = carregarDadosTitularLgpdPort;
        this.anonimizarDadosTitularLgpdPort = anonimizarDadosTitularLgpdPort;
        this.registrarEventoAuditoriaAdminSaasPort = registrarEventoAuditoriaAdminSaasPort;
        this.clock = clock;
    }

    @Override
    public DadosTitularLgpdResult exportarDadosTitular(ExportarDadosTitularLgpdCommand command) {
        validarIdentificadores(command.empresaId(), command.clientePacienteId());
        PacoteDadosTitularLgpd pacote = carregarDadosTitularLgpdPort.carregarDadosTitular(
                command.empresaId(),
                command.clientePacienteId()
        );
        registrarAuditoria(
                "DADOS_PESSOAIS_EXPORTADOS",
                "MEDIA",
                "Dados pessoais exportados para atendimento LGPD.",
                command.empresaId(),
                command.usuarioId(),
                command.clientePacienteId(),
                Map.of("escopo", "cliente_beauty_agenda_documentos_relacionamento")
        );
        return DadosTitularLgpdResult.de(pacote, Instant.now(clock));
    }

    @Override
    @Transactional
    public AnonimizacaoDadosTitularLgpdResult anonimizarDadosTitular(AnonimizarDadosTitularLgpdCommand command) {
        validarIdentificadores(command.empresaId(), command.clientePacienteId());
        validarMotivo(command.motivo());
        if (!CONFIRMACAO_ANONIMIZAR.equals(command.confirmacao())) {
            throw new BusinessException(
                    "LGPD_CONFIRMACAO_INVALIDA",
                    "Para anonimizar dados do titular, informe confirmacao ANONIMIZAR."
            );
        }

        AnonimizacaoDadosTitularLgpd anonimizacao = anonimizarDadosTitularLgpdPort.anonimizarDadosTitular(
                command.empresaId(),
                command.clientePacienteId(),
                Instant.now(clock)
        );
        registrarAuditoria(
                "DADOS_PESSOAIS_ANONIMIZADOS",
                "ALTA",
                "Dados pessoais anonimizados para atendimento LGPD.",
                command.empresaId(),
                command.usuarioId(),
                command.clientePacienteId(),
                Map.of(
                        "motivo", sanitizarMotivo(command.motivo()),
                        "tabelasAfetadas", String.valueOf(anonimizacao.registrosAfetados().size())
                )
        );
        return AnonimizacaoDadosTitularLgpdResult.de(anonimizacao);
    }

    private void validarIdentificadores(java.util.UUID empresaId, java.util.UUID clientePacienteId) {
        if (empresaId == null) {
            throw new BusinessException("LGPD_EMPRESA_OBRIGATORIA", "Empresa e obrigatoria para operacao LGPD.");
        }
        if (clientePacienteId == null) {
            throw new BusinessException("LGPD_TITULAR_OBRIGATORIO", "Cliente/paciente e obrigatorio para operacao LGPD.");
        }
    }

    private void validarMotivo(String motivo) {
        if (motivo == null || motivo.isBlank()) {
            throw new BusinessException("LGPD_MOTIVO_OBRIGATORIO", "Motivo e obrigatorio para anonimizar dados.");
        }
    }

    private String sanitizarMotivo(String motivo) {
        String normalizado = motivo == null ? "" : motivo.trim();
        if (normalizado.length() <= 120) {
            return normalizado;
        }
        return normalizado.substring(0, 120);
    }

    private void registrarAuditoria(
            String tipo,
            String severidade,
            String descricao,
            java.util.UUID empresaId,
            java.util.UUID usuarioId,
            java.util.UUID referenciaId,
            Map<String, String> metadados
    ) {
        registrarEventoAuditoriaAdminSaasPort.registrarEvento(new RegistrarEventoAuditoriaAdminSaasCommand(
                tipo,
                severidade,
                descricao,
                empresaId,
                usuarioId,
                "CLIENTE_PACIENTE",
                referenciaId,
                metadados
        ));
    }
}
