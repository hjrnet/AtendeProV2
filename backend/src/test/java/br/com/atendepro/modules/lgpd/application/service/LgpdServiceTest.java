package br.com.atendepro.modules.lgpd.application.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.UUID;

import org.junit.jupiter.api.Test;

import br.com.atendepro.modules.lgpd.application.command.RegistrarAceiteLgpdCommand;
import br.com.atendepro.modules.lgpd.application.port.out.SalvarAceiteLgpdPort;
import br.com.atendepro.modules.lgpd.domain.model.AceiteLgpd;
import br.com.atendepro.modules.lgpd.domain.model.DocumentoLgpd;
import br.com.atendepro.modules.lgpd.domain.model.TipoDocumentoLgpd;
import br.com.atendepro.modules.lgpd.domain.model.TipoTitularLgpd;
import br.com.atendepro.shared.domain.exception.BusinessException;

class LgpdServiceTest {

    private static final UUID EMPRESA_ID = UUID.fromString("11111111-1111-1111-1111-111111111111");
    private static final UUID USUARIO_ID = UUID.fromString("22222222-2222-2222-2222-222222222222");
    private static final UUID CLIENTE_ID = UUID.fromString("33333333-3333-3333-3333-333333333333");

    private final FakeSalvarAceiteLgpdPort salvarAceiteLgpdPort = new FakeSalvarAceiteLgpdPort();
    private final LgpdService service = new LgpdService(
            salvarAceiteLgpdPort,
            Clock.fixed(Instant.parse("2026-06-16T12:00:00Z"), ZoneOffset.UTC)
    );

    @Test
    void deveConsultarDocumentosObrigatoriosR40() {
        var documentos = service.consultarDocumentosObrigatorios();

        assertThat(documentos).hasSize(4);
        assertThat(documentos)
                .extracting("tipo")
                .containsExactly(
                        TipoDocumentoLgpd.TERMOS_USO,
                        TipoDocumentoLgpd.POLITICA_PRIVACIDADE,
                        TipoDocumentoLgpd.CONSENTIMENTO_DADOS_SENSIVEIS,
                        TipoDocumentoLgpd.POLITICA_IA_MINIMIZACAO
                );
        assertThat(documentos).allSatisfy(documento -> {
            assertThat(documento.versao()).isEqualTo(DocumentoLgpd.VERSAO_R40);
            assertThat(documento.obrigatorioParaPiloto()).isTrue();
        });
    }

    @Test
    void deveRegistrarAceiteVersionado() {
        var result = service.registrarAceite(new RegistrarAceiteLgpdCommand(
                EMPRESA_ID,
                USUARIO_ID,
                TipoDocumentoLgpd.TERMOS_USO,
                DocumentoLgpd.VERSAO_R40,
                TipoTitularLgpd.USUARIO,
                null,
                "login"
        ));

        assertThat(result.id()).isNotNull();
        assertThat(result.empresaId()).isEqualTo(EMPRESA_ID);
        assertThat(result.usuarioId()).isEqualTo(USUARIO_ID);
        assertThat(result.tipoDocumento()).isEqualTo(TipoDocumentoLgpd.TERMOS_USO);
        assertThat(result.aceitoEm()).isEqualTo(Instant.parse("2026-06-16T12:00:00Z"));
        assertThat(salvarAceiteLgpdPort.ultimoAceite).isNotNull();
    }

    @Test
    void deveExigirVersaoVigenteDoDocumento() {
        assertThatThrownBy(() -> service.registrarAceite(new RegistrarAceiteLgpdCommand(
                EMPRESA_ID,
                USUARIO_ID,
                TipoDocumentoLgpd.POLITICA_PRIVACIDADE,
                "R39-antiga",
                TipoTitularLgpd.USUARIO,
                null,
                "login"
        ))).isInstanceOf(BusinessException.class)
                .hasMessage("Versao do documento LGPD nao corresponde a versao vigente.");
    }

    @Test
    void deveExigirClientePacienteParaConsentimentoSensivel() {
        assertThatThrownBy(() -> service.registrarAceite(new RegistrarAceiteLgpdCommand(
                EMPRESA_ID,
                USUARIO_ID,
                TipoDocumentoLgpd.CONSENTIMENTO_DADOS_SENSIVEIS,
                DocumentoLgpd.VERSAO_R40,
                TipoTitularLgpd.USUARIO,
                null,
                "beauty"
        ))).isInstanceOf(BusinessException.class)
                .hasMessage("Consentimento de dados sensiveis exige cliente/paciente identificado.");
    }

    @Test
    void deveRegistrarConsentimentoSensivelDeClientePaciente() {
        var result = service.registrarAceite(new RegistrarAceiteLgpdCommand(
                EMPRESA_ID,
                USUARIO_ID,
                TipoDocumentoLgpd.CONSENTIMENTO_DADOS_SENSIVEIS,
                DocumentoLgpd.VERSAO_R40,
                TipoTitularLgpd.CLIENTE_PACIENTE,
                CLIENTE_ID,
                "beauty-termos"
        ));

        assertThat(result.tipoTitular()).isEqualTo(TipoTitularLgpd.CLIENTE_PACIENTE);
        assertThat(result.titularReferenciaId()).isEqualTo(CLIENTE_ID);
    }

    private static class FakeSalvarAceiteLgpdPort implements SalvarAceiteLgpdPort {

        private AceiteLgpd ultimoAceite;

        @Override
        public void salvarAceite(AceiteLgpd aceite) {
            this.ultimoAceite = aceite;
        }
    }
}
