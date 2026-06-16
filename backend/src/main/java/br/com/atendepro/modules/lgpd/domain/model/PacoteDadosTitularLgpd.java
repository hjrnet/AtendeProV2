package br.com.atendepro.modules.lgpd.domain.model;

import java.util.Map;
import java.util.UUID;

import br.com.atendepro.shared.domain.exception.BusinessException;

public record PacoteDadosTitularLgpd(
        UUID empresaId,
        UUID clientePacienteId,
        Map<String, Object> dados
) {

    public PacoteDadosTitularLgpd {
        if (empresaId == null) {
            throw new BusinessException("LGPD_EMPRESA_OBRIGATORIA", "Empresa do pacote LGPD e obrigatoria.");
        }
        if (clientePacienteId == null) {
            throw new BusinessException("LGPD_TITULAR_OBRIGATORIO", "Titular do pacote LGPD e obrigatorio.");
        }
        dados = dados == null ? Map.of() : Map.copyOf(dados);
    }
}
