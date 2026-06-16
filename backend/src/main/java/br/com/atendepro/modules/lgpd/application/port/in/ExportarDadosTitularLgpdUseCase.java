package br.com.atendepro.modules.lgpd.application.port.in;

import br.com.atendepro.modules.lgpd.application.command.ExportarDadosTitularLgpdCommand;
import br.com.atendepro.modules.lgpd.application.result.DadosTitularLgpdResult;

public interface ExportarDadosTitularLgpdUseCase {
    DadosTitularLgpdResult exportarDadosTitular(ExportarDadosTitularLgpdCommand command);
}
