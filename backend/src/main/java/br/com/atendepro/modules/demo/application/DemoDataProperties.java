package br.com.atendepro.modules.demo.application;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app.demo")
public record DemoDataProperties(
        Boolean enabled,
        Boolean resetEnabled,
        String environment
) {

    public boolean habilitado() {
        return Boolean.TRUE.equals(enabled);
    }

    public boolean resetHabilitado() {
        return Boolean.TRUE.equals(resetEnabled);
    }

    public String ambiente() {
        if (environment == null || environment.isBlank()) {
            return "nao-configurado";
        }
        return environment.trim();
    }
}
