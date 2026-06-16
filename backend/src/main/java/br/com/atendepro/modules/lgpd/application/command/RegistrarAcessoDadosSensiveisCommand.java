package br.com.atendepro.modules.lgpd.application.command;

import java.util.Map;
import java.util.UUID;

public record RegistrarAcessoDadosSensiveisCommand(
        String tipo,
        String descricao,
        UUID empresaId,
        UUID usuarioId,
        String referenciaTipo,
        UUID referenciaId,
        Map<String, String> metadados
) {
}
