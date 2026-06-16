package br.com.atendepro.modules.lgpd.application.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.UUID;

import org.junit.jupiter.api.Test;

import br.com.atendepro.modules.adminsaas.application.command.RegistrarEventoAuditoriaAdminSaasCommand;
import br.com.atendepro.modules.adminsaas.application.port.out.RegistrarEventoAuditoriaAdminSaasPort;
import br.com.atendepro.modules.lgpd.application.command.AnonimizarDadosTitularLgpdCommand;
import br.com.atendepro.modules.lgpd.application.command.ExportarDadosTitularLgpdCommand;
import br.com.atendepro.modules.lgpd.application.port.out.AnonimizarDadosTitularLgpdPort;
import br.com.atendepro.modules.lgpd.application.port.out.CarregarDadosTitularLgpdPort;
import br.com.atendepro.modules.lgpd.domain.model.AnonimizacaoDadosTitularLgpd;
import br.com.atendepro.modules.lgpd.domain.model.PacoteDadosTitularLgpd;
import br.com.atendepro.shared.domain.exception.BusinessException;

class DireitosTitularLgpdServiceTest {

    private static final UUID EMPRESA_ID = UUID.fromString("11111111-1111-1111-1111-111111111111");
    private static final UUID USUARIO_ID = UUID.fromString("22222222-2222-2222-2222-222222222222");
    private static final UUID CLIENTE_ID = UUID.fromString("33333333-3333-3333-3333-333333333333");

    private final FakeCarregarDadosTitularLgpdPort carregarDadosTitularLgpdPort = new FakeCarregarDadosTitularLgpdPort();
    private final FakeAnonimizarDadosTitularLgpdPort anonimizarDadosTitularLgpdPort = new FakeAnonimizarDadosTitularLgpdPort();
    private final FakeRegistrarEventoAuditoriaAdminSaasPort registrarEventoAuditoriaAdminSaasPort =
            new FakeRegistrarEventoAuditoriaAdminSaasPort();
    private final DireitosTitularLgpdService service = new DireitosTitularLgpdService(
            carregarDadosTitularLgpdPort,
            anonimizarDadosTitularLgpdPort,
            registrarEventoAuditoriaAdminSaasPort,
            Clock.fixed(Instant.parse("2026-06-16T13:00:00Z"), ZoneOffset.UTC)
    );

    @Test
    void deveExportarDadosTitularEAuditarOperacao() {
        var result = service.exportarDadosTitular(new ExportarDadosTitularLgpdCommand(
                EMPRESA_ID,
                USUARIO_ID,
                CLIENTE_ID
        ));

        assertThat(result.empresaId()).isEqualTo(EMPRESA_ID);
        assertThat(result.clientePacienteId()).isEqualTo(CLIENTE_ID);
        assertThat(result.dados()).containsKey("clientePaciente");
        assertThat(result.geradoEm()).isEqualTo(Instant.parse("2026-06-16T13:00:00Z"));
        assertThat(registrarEventoAuditoriaAdminSaasPort.ultimoEvento.tipo()).isEqualTo("DADOS_PESSOAIS_EXPORTADOS");
        assertThat(registrarEventoAuditoriaAdminSaasPort.ultimoEvento.referenciaId()).isEqualTo(CLIENTE_ID);
    }

    @Test
    void deveExigirConfirmacaoLiteralParaAnonimizar() {
        assertThatThrownBy(() -> service.anonimizarDadosTitular(new AnonimizarDadosTitularLgpdCommand(
                EMPRESA_ID,
                USUARIO_ID,
                CLIENTE_ID,
                "Solicitacao do titular",
                "confirmo"
        ))).isInstanceOf(BusinessException.class)
                .hasMessage("Para anonimizar dados do titular, informe confirmacao ANONIMIZAR.");
    }

    @Test
    void deveAnonimizarDadosTitularEAuditarOperacao() {
        var result = service.anonimizarDadosTitular(new AnonimizarDadosTitularLgpdCommand(
                EMPRESA_ID,
                USUARIO_ID,
                CLIENTE_ID,
                "Solicitacao do titular",
                "ANONIMIZAR"
        ));

        assertThat(result.registrosAfetados()).containsEntry("clientes_pacientes", 1);
        assertThat(result.anonimizadoEm()).isEqualTo(Instant.parse("2026-06-16T13:00:00Z"));
        assertThat(registrarEventoAuditoriaAdminSaasPort.ultimoEvento.tipo()).isEqualTo("DADOS_PESSOAIS_ANONIMIZADOS");
        assertThat(registrarEventoAuditoriaAdminSaasPort.ultimoEvento.severidade()).isEqualTo("ALTA");
        assertThat(registrarEventoAuditoriaAdminSaasPort.ultimoEvento.metadados()).containsEntry("motivo", "Solicitacao do titular");
    }

    private static class FakeCarregarDadosTitularLgpdPort implements CarregarDadosTitularLgpdPort {

        @Override
        public PacoteDadosTitularLgpd carregarDadosTitular(UUID empresaId, UUID clientePacienteId) {
            Map<String, Object> dados = new LinkedHashMap<>();
            dados.put("clientePaciente", Map.of("id", clientePacienteId, "nome", "Cliente Teste"));
            return new PacoteDadosTitularLgpd(empresaId, clientePacienteId, dados);
        }
    }

    private static class FakeAnonimizarDadosTitularLgpdPort implements AnonimizarDadosTitularLgpdPort {

        @Override
        public AnonimizacaoDadosTitularLgpd anonimizarDadosTitular(UUID empresaId, UUID clientePacienteId, Instant anonimizadoEm) {
            return new AnonimizacaoDadosTitularLgpd(
                    empresaId,
                    clientePacienteId,
                    Map.of("clientes_pacientes", 1, "beauty_fichas_esteticas", 2),
                    anonimizadoEm
            );
        }
    }

    private static class FakeRegistrarEventoAuditoriaAdminSaasPort implements RegistrarEventoAuditoriaAdminSaasPort {

        private RegistrarEventoAuditoriaAdminSaasCommand ultimoEvento;

        @Override
        public void registrarEvento(RegistrarEventoAuditoriaAdminSaasCommand command) {
            this.ultimoEvento = command;
        }
    }
}
