package br.com.atendepro.modules.lgpd.application.port.in;

import br.com.atendepro.modules.lgpd.application.command.RegistrarAcessoDadosSensiveisCommand;

public interface RegistrarAcessoDadosSensiveisUseCase {

    void registrarAcesso(RegistrarAcessoDadosSensiveisCommand command);
}
