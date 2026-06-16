package br.com.atendepro.modules.lgpd.domain.model;

import java.time.Instant;
import java.util.UUID;

import br.com.atendepro.shared.domain.exception.BusinessException;

public record AceiteLgpd(
        UUID id,
        UUID empresaId,
        UUID usuarioId,
        TipoDocumentoLgpd tipoDocumento,
        String versaoDocumento,
        TipoTitularLgpd tipoTitular,
        UUID titularReferenciaId,
        String origem,
        Instant aceitoEm
) {

    public AceiteLgpd {
        if (id == null) {
            throw new BusinessException("LGPD_ACEITE_ID_OBRIGATORIO", "Identificador do aceite LGPD e obrigatorio.");
        }
        if (empresaId == null) {
            throw new BusinessException("LGPD_EMPRESA_OBRIGATORIA", "Empresa do aceite LGPD e obrigatoria.");
        }
        if (tipoDocumento == null) {
            throw new BusinessException("LGPD_DOCUMENTO_TIPO_OBRIGATORIO", "Tipo do documento LGPD e obrigatorio.");
        }
        versaoDocumento = textoObrigatorio(
                versaoDocumento,
                "LGPD_DOCUMENTO_VERSAO_OBRIGATORIA",
                "Versao do documento LGPD e obrigatoria."
        );
        if (tipoTitular == null) {
            throw new BusinessException("LGPD_TITULAR_TIPO_OBRIGATORIO", "Tipo do titular LGPD e obrigatorio.");
        }
        if (tipoDocumento == TipoDocumentoLgpd.CONSENTIMENTO_DADOS_SENSIVEIS
                && (tipoTitular != TipoTitularLgpd.CLIENTE_PACIENTE || titularReferenciaId == null)) {
            throw new BusinessException(
                    "LGPD_CONSENTIMENTO_TITULAR_OBRIGATORIO",
                    "Consentimento de dados sensiveis exige cliente/paciente identificado."
            );
        }
        origem = textoOpcional(origem);
        origem = origem == null ? "web" : origem;
        aceitoEm = aceitoEm == null ? Instant.now() : aceitoEm;
    }

    public static AceiteLgpd registrar(
            UUID empresaId,
            UUID usuarioId,
            TipoDocumentoLgpd tipoDocumento,
            String versaoDocumento,
            TipoTitularLgpd tipoTitular,
            UUID titularReferenciaId,
            String origem,
            Instant aceitoEm
    ) {
        return new AceiteLgpd(
                UUID.randomUUID(),
                empresaId,
                usuarioId,
                tipoDocumento,
                versaoDocumento,
                tipoTitular,
                titularReferenciaId,
                origem,
                aceitoEm
        );
    }

    private static String textoObrigatorio(String valor, String codigo, String mensagem) {
        String normalizado = textoOpcional(valor);
        if (normalizado == null) {
            throw new BusinessException(codigo, mensagem);
        }
        return normalizado;
    }

    private static String textoOpcional(String valor) {
        if (valor == null) {
            return null;
        }
        String normalizado = valor.trim();
        return normalizado.isBlank() ? null : normalizado;
    }
}
