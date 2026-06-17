package br.com.atendepro.shared.config.hardening;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Locale;

import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.env.Environment;
import org.springframework.stereotype.Component;

import br.com.atendepro.modules.auth.adapter.out.security.JwtAutenticacaoProperties;
import br.com.atendepro.shared.config.CorsProperties;

@Component
public class ProductionHardeningGuard implements ApplicationRunner {

    private static final List<String> PROFILES_CONTROLADOS = List.of("prod", "producao", "piloto");
    private static final List<String> SEGREDOS_BLOQUEADOS = List.of(
            "troque-este-segredo-localmente",
            "teste-local-sem-valor-real"
    );

    private final Environment environment;
    private final CorsProperties corsProperties;
    private final JwtAutenticacaoProperties jwtProperties;
    private final HardeningProperties hardeningProperties;

    public ProductionHardeningGuard(
            Environment environment,
            CorsProperties corsProperties,
            JwtAutenticacaoProperties jwtProperties,
            HardeningProperties hardeningProperties
    ) {
        this.environment = environment;
        this.corsProperties = corsProperties;
        this.jwtProperties = jwtProperties;
        this.hardeningProperties = hardeningProperties;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (!perfilControladoAtivo()) {
            return;
        }

        List<String> erros = new ArrayList<>();
        validarJwt(erros);
        validarCors(erros);
        validarHardening(erros);
        validarDemo(erros);

        if (!erros.isEmpty()) {
            throw new IllegalStateException("Hardening de producao invalido: " + String.join("; ", erros));
        }
    }

    private boolean perfilControladoAtivo() {
        return Arrays.stream(environment.getActiveProfiles())
                .map(profile -> profile.toLowerCase(Locale.ROOT))
                .anyMatch(PROFILES_CONTROLADOS::contains);
    }

    private void validarJwt(List<String> erros) {
        String segredo = jwtProperties.jwtSecret();
        if (segredo == null || segredo.isBlank()) {
            erros.add("JWT_SECRET deve ser informado sem fallback local");
            return;
        }
        String normalizado = segredo.trim();
        if (normalizado.length() < 32) {
            erros.add("JWT_SECRET deve ter pelo menos 32 caracteres");
        }
        if (SEGREDOS_BLOQUEADOS.contains(normalizado)) {
            erros.add("JWT_SECRET nao pode usar segredo local/teste versionado");
        }
        if (jwtProperties.deveExporTokenRecuperacaoLocal()) {
            erros.add("exposicao local de token de recuperacao deve estar desabilitada");
        }
        if (jwtProperties.devePermitirTenantHeaderSemToken()) {
            erros.add("X-Empresa-Id sem JWT deve estar desabilitado");
        }
        if (!environment.getProperty("app.security.exigir-contexto-autenticado", Boolean.class, false)) {
            erros.add("contexto autenticado deve ser obrigatorio para permissoes protegidas");
        }
    }

    private void validarCors(List<String> erros) {
        List<String> origins = corsProperties.allowedOrigins();
        if (origins == null || origins.isEmpty()) {
            erros.add("CORS_ALLOWED_ORIGINS deve listar origens HTTPS do piloto");
            return;
        }
        for (String origin : origins) {
            String normalizado = origin == null ? "" : origin.trim().toLowerCase(Locale.ROOT);
            if (normalizado.isBlank() || "*".equals(normalizado)) {
                erros.add("CORS nao pode usar origem vazia ou wildcard");
                continue;
            }
            if (normalizado.contains("localhost") || normalizado.contains("127.0.0.1")) {
                erros.add("CORS de producao nao pode apontar para localhost");
            }
            if (!normalizado.startsWith("https://")) {
                erros.add("CORS de producao deve usar somente HTTPS: " + origin);
            }
        }
    }

    private void validarHardening(List<String> erros) {
        if (!hardeningProperties.enabled()) {
            erros.add("app.hardening.enabled deve permanecer ativo");
        }
        if (!hardeningProperties.headers().enabled()) {
            erros.add("headers de seguranca devem permanecer ativos");
        }
        if (!hardeningProperties.rateLimit().enabled()) {
            erros.add("rate limit deve permanecer ativo");
        }
        if (hardeningProperties.rateLimit().authRequestsPerMinute() > 30) {
            erros.add("rate limit de autenticacao deve ser igual ou inferior a 30 requisicoes/minuto");
        }
    }

    private void validarDemo(List<String> erros) {
        if (environment.getProperty("app.demo.enabled", Boolean.class, false)) {
            erros.add("dados demo devem estar desabilitados em prod/piloto");
        }
        if (environment.getProperty("app.demo.reset-enabled", Boolean.class, false)) {
            erros.add("reset demo deve estar desabilitado em prod/piloto");
        }
    }
}
