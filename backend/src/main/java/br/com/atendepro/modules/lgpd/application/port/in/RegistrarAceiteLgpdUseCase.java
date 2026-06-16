package br.com.atendepro.modules.lgpd.application.port.in;

import br.com.atendepro.modules.lgpd.application.command.RegistrarAceiteLgpdCommand;
import br.com.atendepro.modules.lgpd.application.result.AceiteLgpdResult;

public interface RegistrarAceiteLgpdUseCase {
    AceiteLgpdResult registrarAceite(RegistrarAceiteLgpdCommand command);
}
