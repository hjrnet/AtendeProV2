package br.com.atendepro.modules.lgpd.application.service;

import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;

import br.com.atendepro.modules.adminsaas.application.command.RegistrarEventoAuditoriaAdminSaasCommand;
import br.com.atendepro.modules.adminsaas.application.port.out.RegistrarEventoAuditoriaAdminSaasPort;
import br.com.atendepro.modules.lgpd.application.command.RegistrarAcessoDadosSensiveisCommand;
import br.com.atendepro.modules.lgpd.application.port.in.RegistrarAcessoDadosSensiveisUseCase;
import br.com.atendepro.shared.domain.exception.BusinessException;

@Service
@Profile("!test")
public class AuditoriaDadosSensiveisService implements RegistrarAcessoDadosSensiveisUseCase {

    private static final int LIMITE_TEXTO_METADADO = 120;

    private final RegistrarEventoAuditoriaAdminSaasPort registrarEventoAuditoriaAdminSaasPort;

    public AuditoriaDadosSensiveisService(RegistrarEventoAuditoriaAdminSaasPort registrarEventoAuditoriaAdminSaasPort) {
        this.registrarEventoAuditoriaAdminSaasPort = registrarEventoAuditoriaAdminSaasPort;
    }

    @Override
    public void registrarAcesso(RegistrarAcessoDadosSensiveisCommand command) {
        validar(command);
        registrarEventoAuditoriaAdminSaasPort.registrarEvento(new RegistrarEventoAuditoriaAdminSaasCommand(
                command.tipo(),
                "MEDIA",
                command.descricao(),
                command.empresaId(),
                command.usuarioId(),
                command.referenciaTipo(),
                command.referenciaId(),
                sanitizarMetadados(command.metadados())
        ));
    }

    private void validar(RegistrarAcessoDadosSensiveisCommand command) {
        if (command == null) {
            throw new BusinessException(
                    "AUDITORIA_DADOS_SENSIVEIS_COMMAND_OBRIGATORIO",
                    "Comando de auditoria de dados sensiveis e obrigatorio."
            );
        }
        if (vazio(command.tipo())) {
            throw new BusinessException(
                    "AUDITORIA_DADOS_SENSIVEIS_TIPO_OBRIGATORIO",
                    "Tipo do evento de auditoria sensivel e obrigatorio."
            );
        }
        if (vazio(command.descricao())) {
            throw new BusinessException(
                    "AUDITORIA_DADOS_SENSIVEIS_DESCRICAO_OBRIGATORIA",
                    "Descricao do evento de auditoria sensivel e obrigatoria."
            );
        }
        if (command.empresaId() == null) {
            throw new BusinessException(
                    "AUDITORIA_DADOS_SENSIVEIS_EMPRESA_OBRIGATORIA",
                    "Empresa do acesso sensivel e obrigatoria."
            );
        }
        if (vazio(command.referenciaTipo()) || command.referenciaId() == null) {
            throw new BusinessException(
                    "AUDITORIA_DADOS_SENSIVEIS_REFERENCIA_OBRIGATORIA",
                    "Referencia do acesso sensivel e obrigatoria."
            );
        }
    }

    private Map<String, String> sanitizarMetadados(Map<String, String> metadados) {
        if (metadados == null || metadados.isEmpty()) {
            return Map.of();
        }
        Map<String, String> sanitizados = new LinkedHashMap<>();
        metadados.forEach((chave, valor) -> {
            if (!vazio(chave) && valor != null) {
                sanitizados.put(chave.trim(), limitar(valor));
            }
        });
        return sanitizados;
    }

    private String limitar(String valor) {
        String normalizado = valor.trim();
        if (normalizado.length() <= LIMITE_TEXTO_METADADO) {
            return normalizado;
        }
        return normalizado.substring(0, LIMITE_TEXTO_METADADO);
    }

    private boolean vazio(String valor) {
        return valor == null || valor.isBlank();
    }
}
