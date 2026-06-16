package br.com.atendepro.modules.lgpd.application.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.util.Map;
import java.util.UUID;

import org.junit.jupiter.api.Test;

import br.com.atendepro.modules.adminsaas.application.command.RegistrarEventoAuditoriaAdminSaasCommand;
import br.com.atendepro.modules.adminsaas.application.port.out.RegistrarEventoAuditoriaAdminSaasPort;
import br.com.atendepro.modules.lgpd.application.command.RegistrarAcessoDadosSensiveisCommand;
import br.com.atendepro.shared.domain.exception.BusinessException;

class AuditoriaDadosSensiveisServiceTest {

    private static final UUID EMPRESA_ID = UUID.fromString("11111111-1111-4111-8111-111111111111");
    private static final UUID USUARIO_ID = UUID.fromString("22222222-2222-4222-8222-222222222222");
    private static final UUID CLIENTE_ID = UUID.fromString("33333333-3333-4333-8333-333333333333");

    private final FakeRegistrarEventoAuditoriaAdminSaasPort registrarEventoAuditoriaAdminSaasPort =
            new FakeRegistrarEventoAuditoriaAdminSaasPort();
    private final AuditoriaDadosSensiveisService service =
            new AuditoriaDadosSensiveisService(registrarEventoAuditoriaAdminSaasPort);

    @Test
    void deveRegistrarAcessoSensivelComoEventoAdminSaas() {
        service.registrarAcesso(new RegistrarAcessoDadosSensiveisCommand(
                "ACESSO_SENSIVEL_PRONTUARIO_BEAUTY",
                "Acesso ao prontuario Beauty Pro registrado para auditoria LGPD.",
                EMPRESA_ID,
                USUARIO_ID,
                "CLIENTE_PACIENTE",
                CLIENTE_ID,
                Map.of("origem", "beauty-prontuario", "possuiFichaAtual", "true")
        ));

        RegistrarEventoAuditoriaAdminSaasCommand evento = registrarEventoAuditoriaAdminSaasPort.ultimoEvento;
        assertThat(evento.tipo()).isEqualTo("ACESSO_SENSIVEL_PRONTUARIO_BEAUTY");
        assertThat(evento.severidade()).isEqualTo("MEDIA");
        assertThat(evento.empresaId()).isEqualTo(EMPRESA_ID);
        assertThat(evento.usuarioId()).isEqualTo(USUARIO_ID);
        assertThat(evento.referenciaTipo()).isEqualTo("CLIENTE_PACIENTE");
        assertThat(evento.referenciaId()).isEqualTo(CLIENTE_ID);
        assertThat(evento.metadados()).containsEntry("origem", "beauty-prontuario");
    }

    @Test
    void deveExigirEmpresaParaAuditoriaSensivel() {
        assertThatThrownBy(() -> service.registrarAcesso(new RegistrarAcessoDadosSensiveisCommand(
                "ACESSO_SENSIVEL_DOCUMENTO_PROFISSIONAL",
                "Acesso a documento profissional registrado para auditoria LGPD.",
                null,
                USUARIO_ID,
                "DOCUMENTO_PROFISSIONAL",
                CLIENTE_ID,
                Map.of()
        ))).isInstanceOf(BusinessException.class)
                .hasMessage("Empresa do acesso sensivel e obrigatoria.");
    }

    @Test
    void deveLimitarMetadadosTextuais() {
        service.registrarAcesso(new RegistrarAcessoDadosSensiveisCommand(
                "ACESSO_SENSIVEL_DOCUMENTO_PDF",
                "Geracao de PDF profissional registrada para auditoria LGPD.",
                EMPRESA_ID,
                USUARIO_ID,
                "DOCUMENTO_PROFISSIONAL",
                CLIENTE_ID,
                Map.of("observacaoOperacional", "x".repeat(150))
        ));

        assertThat(registrarEventoAuditoriaAdminSaasPort.ultimoEvento.metadados().get("observacaoOperacional"))
                .hasSize(120);
    }

    private static class FakeRegistrarEventoAuditoriaAdminSaasPort implements RegistrarEventoAuditoriaAdminSaasPort {

        private RegistrarEventoAuditoriaAdminSaasCommand ultimoEvento;

        @Override
        public void registrarEvento(RegistrarEventoAuditoriaAdminSaasCommand command) {
            this.ultimoEvento = command;
        }
    }
}
