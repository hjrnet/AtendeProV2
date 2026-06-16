package br.com.atendepro.modules.lgpd.adapter.out.persistence;

import java.sql.Timestamp;

import org.springframework.context.annotation.Profile;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import br.com.atendepro.modules.lgpd.application.port.out.SalvarAceiteLgpdPort;
import br.com.atendepro.modules.lgpd.domain.model.AceiteLgpd;

@Repository
@Profile("!test")
public class JdbcAceiteLgpdAdapter implements SalvarAceiteLgpdPort {

    private final JdbcTemplate jdbcTemplate;

    public JdbcAceiteLgpdAdapter(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public void salvarAceite(AceiteLgpd aceite) {
        jdbcTemplate.update(
                """
                insert into lgpd_aceites_documentos (
                    id, empresa_id, usuario_id, tipo_documento, documento_versao,
                    tipo_titular, titular_referencia_id, origem, aceito_em
                )
                values (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                aceite.id(),
                aceite.empresaId(),
                aceite.usuarioId(),
                aceite.tipoDocumento().name(),
                aceite.versaoDocumento(),
                aceite.tipoTitular().name(),
                aceite.titularReferenciaId(),
                aceite.origem(),
                Timestamp.from(aceite.aceitoEm())
        );
    }
}
