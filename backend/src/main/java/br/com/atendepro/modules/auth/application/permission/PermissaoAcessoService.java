package br.com.atendepro.modules.auth.application.permission;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import br.com.atendepro.modules.auth.domain.exception.PermissaoNegadaException;
import br.com.atendepro.modules.auth.domain.model.PermissaoAcesso;
import br.com.atendepro.modules.empresa.application.context.TenantContext;
import br.com.atendepro.modules.empresa.application.context.TenantContextHolder;

@Service
public class PermissaoAcessoService {

    private final boolean exigirContextoAutenticado;

    public PermissaoAcessoService() {
        this(false);
    }

    @Autowired
    public PermissaoAcessoService(
            @Value("${app.security.exigir-contexto-autenticado:false}") boolean exigirContextoAutenticado
    ) {
        this.exigirContextoAutenticado = exigirContextoAutenticado;
    }

    public void validarPermissao(PermissaoAcesso permissao) {
        var contextoAtual = TenantContextHolder.contextoAtual();
        if (contextoAtual.isEmpty()) {
            if (exigirContextoAutenticado) {
                throw permissaoNegada();
            }
            return;
        }
        TenantContext contexto = contextoAtual.get();
        if (!possuiPermissao(contexto, permissao)) {
            throw permissaoNegada();
        }
    }

    private boolean possuiPermissao(TenantContext contexto, PermissaoAcesso permissao) {
        return contexto.perfis().stream().anyMatch(perfil -> perfil.possuiPermissao(permissao));
    }

    private PermissaoNegadaException permissaoNegada() {
        return new PermissaoNegadaException(
                "PERMISSAO_NEGADA",
                "Usuario nao possui permissao para executar esta acao."
        );
    }
}
