package br.com.atendepro.modules.lgpd.domain.model;

import java.time.Instant;
import java.util.Map;
import java.util.UUID;

import br.com.atendepro.shared.domain.exception.BusinessException;

public record AnonimizacaoDadosTitularLgpd(
        UUID empresaId,
        UUID clientePacienteId,
        Map<String, Integer> registrosAfetados,
        Instant anonimizadoEm
) {

    public AnonimizacaoDadosTitularLgpd {
        if (empresaId == null) {
            throw new BusinessException("LGPD_EMPRESA_OBRIGATORIA", "Empresa da anonimizacao LGPD e obrigatoria.");
        }
        if (clientePacienteId == null) {
            throw new BusinessException("LGPD_TITULAR_OBRIGATORIO", "Titular da anonimizacao LGPD e obrigatorio.");
        }
        registrosAfetados = registrosAfetados == null ? Map.of() : Map.copyOf(registrosAfetados);
        anonimizadoEm = anonimizadoEm == null ? Instant.now() : anonimizadoEm;
    }
}
