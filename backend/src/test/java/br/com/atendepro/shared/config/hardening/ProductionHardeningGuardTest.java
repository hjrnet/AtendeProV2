package br.com.atendepro.shared.config.hardening;

import static org.assertj.core.api.Assertions.assertThatCode;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.springframework.mock.env.MockEnvironment;

import br.com.atendepro.modules.auth.adapter.out.security.JwtAutenticacaoProperties;
import br.com.atendepro.shared.config.CorsProperties;

class ProductionHardeningGuardTest {

    @Test
    void deveIgnorarValidacaoQuandoPerfilNaoForControlado() {
        var guard = new ProductionHardeningGuard(
                new MockEnvironment().withProperty("spring.profiles.active", "local"),
                new CorsProperties(List.of("http://localhost:3000")),
                new JwtAutenticacaoProperties("atendepro-local", "troque-este-segredo-localmente", 60, 7, 30, true, true),
                propriedadesHardening(true, true, true, 30)
        );

        assertThatCode(() -> guard.run(null)).doesNotThrowAnyException();
    }

    @Test
    void deveBloquearPerfilProdComConfiguracaoLocalOuInsegura() {
        var guard = new ProductionHardeningGuard(
                new MockEnvironment()
                        .withProperty("spring.profiles.active", "prod")
                        .withProperty("app.demo.enabled", "true"),
                new CorsProperties(List.of("http://localhost:3000")),
                new JwtAutenticacaoProperties("atendepro-prod", "troque-este-segredo-localmente", 60, 7, 30, true, true),
                propriedadesHardening(true, true, true, 30)
        );

        assertThatThrownBy(() -> guard.run(null))
                .isInstanceOf(IllegalStateException.class)
                .hasMessageContaining("JWT_SECRET nao pode usar segredo local/teste versionado")
                .hasMessageContaining("CORS de producao nao pode apontar para localhost")
                .hasMessageContaining("X-Empresa-Id sem JWT deve estar desabilitado")
                .hasMessageContaining("contexto autenticado deve ser obrigatorio")
                .hasMessageContaining("dados demo devem estar desabilitados");
    }

    @Test
    void devePermitirPerfilPilotoComConfiguracaoMinimaSegura() {
        var guard = new ProductionHardeningGuard(
                new MockEnvironment()
                        .withProperty("spring.profiles.active", "piloto")
                        .withProperty("app.security.exigir-contexto-autenticado", "true")
                        .withProperty("app.demo.enabled", "false")
                        .withProperty("app.demo.reset-enabled", "false"),
                new CorsProperties(List.of("https://piloto.atendepro.com.br")),
                new JwtAutenticacaoProperties(
                        "atendepro-piloto",
                        "segredo-controlado-com-mais-de-32-caracteres",
                        30,
                        3,
                        15,
                        false,
                        false
                ),
                propriedadesHardening(true, true, true, 10)
        );

        assertThatCode(() -> guard.run(null)).doesNotThrowAnyException();
    }

    @Test
    void deveBloquearPerfilPilotoComResetDemoHabilitado() {
        var guard = new ProductionHardeningGuard(
                new MockEnvironment()
                        .withProperty("spring.profiles.active", "piloto")
                        .withProperty("app.security.exigir-contexto-autenticado", "true")
                        .withProperty("app.demo.enabled", "false")
                        .withProperty("app.demo.reset-enabled", "true"),
                new CorsProperties(List.of("https://piloto.atendepro.com.br")),
                new JwtAutenticacaoProperties(
                        "atendepro-piloto",
                        "segredo-controlado-com-mais-de-32-caracteres",
                        30,
                        3,
                        15,
                        false,
                        false
                ),
                propriedadesHardening(true, true, true, 10)
        );

        assertThatThrownBy(() -> guard.run(null))
                .isInstanceOf(IllegalStateException.class)
                .hasMessageContaining("reset demo deve estar desabilitado em prod/piloto");
    }

    private HardeningProperties propriedadesHardening(
            boolean enabled,
            boolean headersEnabled,
            boolean rateLimitEnabled,
            int authRequestsPerMinute
    ) {
        return new HardeningProperties(
                enabled,
                new HardeningProperties.RateLimit(
                        rateLimitEnabled,
                        60,
                        authRequestsPerMinute,
                        60,
                        List.of("/api/"),
                        List.of("/api/auth/login", "/api/auth/refresh")
                ),
                new HardeningProperties.Headers(headersEnabled),
                new HardeningProperties.Audit(true, List.of("POST", "PUT", "PATCH", "DELETE"), List.of())
        );
    }
}
