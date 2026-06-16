package br.com.atendepro.modules.lgpd.application.port.in;

import br.com.atendepro.modules.lgpd.application.command.AnonimizarDadosTitularLgpdCommand;
import br.com.atendepro.modules.lgpd.application.result.AnonimizacaoDadosTitularLgpdResult;

public interface AnonimizarDadosTitularLgpdUseCase {
    AnonimizacaoDadosTitularLgpdResult anonimizarDadosTitular(AnonimizarDadosTitularLgpdCommand command);
}
