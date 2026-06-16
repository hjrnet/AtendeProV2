package br.com.atendepro.modules.lgpd.adapter.out.persistence;

import java.sql.Timestamp;
import java.time.Instant;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

import org.springframework.context.annotation.Profile;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import br.com.atendepro.modules.lgpd.application.port.out.AnonimizarDadosTitularLgpdPort;
import br.com.atendepro.modules.lgpd.application.port.out.CarregarDadosTitularLgpdPort;
import br.com.atendepro.modules.lgpd.domain.model.AnonimizacaoDadosTitularLgpd;
import br.com.atendepro.modules.lgpd.domain.model.PacoteDadosTitularLgpd;
import br.com.atendepro.shared.domain.exception.BusinessException;

@Repository
@Profile("!test")
public class JdbcDadosTitularLgpdAdapter implements CarregarDadosTitularLgpdPort, AnonimizarDadosTitularLgpdPort {

    private static final String TEXTO_ANONIMIZADO = "Anonimizado por solicitacao LGPD.";

    private final JdbcTemplate jdbcTemplate;

    public JdbcDadosTitularLgpdAdapter(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public PacoteDadosTitularLgpd carregarDadosTitular(UUID empresaId, UUID clientePacienteId) {
        Map<String, Object> cliente = carregarCliente(empresaId, clientePacienteId);
        Map<String, Object> dados = new LinkedHashMap<>();
        dados.put("clientePaciente", cliente);
        dados.put("agenda", listar("agenda_compromissos", "cliente_paciente_id", empresaId, clientePacienteId));
        dados.put("documentosProfissionais", listar("documentos_profissionais", "cliente_paciente_id", empresaId, clientePacienteId));
        dados.put("beautyFichas", listar("beauty_fichas_esteticas", "cliente_id", empresaId, clientePacienteId));
        dados.put("beautyProtocolos", listar("beauty_protocolos", "cliente_id", empresaId, clientePacienteId));
        dados.put("beautySessoes", listar("beauty_sessoes_protocolos", "cliente_id", empresaId, clientePacienteId));
        dados.put("beautyTermos", listar("beauty_termos_consentimento", "cliente_id", empresaId, clientePacienteId));
        dados.put("beautyEvidencias", listar("beauty_evidencias_evolucao", "cliente_id", empresaId, clientePacienteId));
        dados.put("beautyProdutosUtilizados", listar("beauty_produtos_utilizados", "cliente_id", empresaId, clientePacienteId));
        dados.put("relacionamentoContatos", listar("relacionamento_contatos", "cliente_id", empresaId, clientePacienteId));
        dados.put("relacionamentoNps", listar("relacionamento_nps", "cliente_id", empresaId, clientePacienteId));
        dados.put("relacionamentoTarefas", listar("relacionamento_tarefas", "cliente_id", empresaId, clientePacienteId));
        return new PacoteDadosTitularLgpd(empresaId, clientePacienteId, dados);
    }

    @Override
    public AnonimizacaoDadosTitularLgpd anonimizarDadosTitular(UUID empresaId, UUID clientePacienteId, Instant anonimizadoEm) {
        carregarCliente(empresaId, clientePacienteId);
        Timestamp agora = Timestamp.from(anonimizadoEm);
        String marcador = "Titular anonimizado " + clientePacienteId.toString().substring(0, 8);
        Map<String, Integer> afetados = new LinkedHashMap<>();

        afetados.put("clientes_pacientes", jdbcTemplate.update(
                """
                update clientes_pacientes
                   set nome = ?,
                       documento = null,
                       email = null,
                       telefone = null,
                       data_nascimento = null,
                       observacoes = ?,
                       ativo = false,
                       atualizado_em = ?
                 where empresa_id = ? and id = ?
                """,
                marcador,
                TEXTO_ANONIMIZADO,
                agora,
                empresaId,
                clientePacienteId
        ));
        afetados.put("agenda_compromissos", jdbcTemplate.update(
                """
                update agenda_compromissos
                   set observacoes = null,
                       atualizado_em = ?
                 where empresa_id = ? and cliente_paciente_id = ?
                """,
                agora,
                empresaId,
                clientePacienteId
        ));
        afetados.put("documentos_profissionais", jdbcTemplate.update(
                """
                update documentos_profissionais
                   set titulo = 'Documento anonimizado',
                       conteudo = ?,
                       ativo = false,
                       atualizado_em = ?
                 where empresa_id = ? and cliente_paciente_id = ?
                """,
                TEXTO_ANONIMIZADO,
                agora,
                empresaId,
                clientePacienteId
        ));
        afetados.put("beauty_fichas_esteticas", jdbcTemplate.update(
                """
                update beauty_fichas_esteticas
                   set queixa_principal = ?,
                       historico_estetico = null,
                       alergias = null,
                       medicamentos = null,
                       procedimentos_recentes = null,
                       contraindicacoes = null,
                       observacoes = null,
                       atualizado_em = ?
                 where empresa_id = ? and cliente_id = ?
                """,
                TEXTO_ANONIMIZADO,
                agora,
                empresaId,
                clientePacienteId
        ));
        afetados.put("beauty_protocolos", jdbcTemplate.update(
                """
                update beauty_protocolos
                   set nome = 'Protocolo anonimizado',
                       objetivo = ?,
                       observacoes = null,
                       atualizado_em = ?
                 where empresa_id = ? and cliente_id = ?
                """,
                TEXTO_ANONIMIZADO,
                agora,
                empresaId,
                clientePacienteId
        ));
        afetados.put("beauty_sessoes_protocolos", jdbcTemplate.update(
                """
                update beauty_sessoes_protocolos
                   set descricao_execucao = ?,
                       evolucao_cliente = null,
                       produtos_utilizados = null,
                       orientacoes = null
                 where empresa_id = ? and cliente_id = ?
                """,
                TEXTO_ANONIMIZADO,
                empresaId,
                clientePacienteId
        ));
        afetados.put("beauty_termos_consentimento", jdbcTemplate.update(
                """
                update beauty_termos_consentimento
                   set titulo = 'Termo anonimizado',
                       conteudo = ?,
                       atualizado_em = ?
                 where empresa_id = ? and cliente_id = ?
                """,
                TEXTO_ANONIMIZADO,
                agora,
                empresaId,
                clientePacienteId
        ));
        afetados.put("beauty_evidencias_evolucao", jdbcTemplate.update(
                """
                update beauty_evidencias_evolucao
                   set titulo = 'Evidencia anonimizada',
                       descricao = ?,
                       observacoes_privacidade = null
                 where empresa_id = ? and cliente_id = ?
                """,
                TEXTO_ANONIMIZADO,
                empresaId,
                clientePacienteId
        ));
        afetados.put("beauty_produtos_utilizados", jdbcTemplate.update(
                """
                update beauty_produtos_utilizados
                   set observacoes = null
                 where empresa_id = ? and cliente_id = ?
                """,
                empresaId,
                clientePacienteId
        ));
        afetados.put("relacionamento_contatos", jdbcTemplate.update(
                """
                update relacionamento_contatos
                   set mensagem = ?,
                       observacoes = null
                 where empresa_id = ? and cliente_id = ?
                """,
                TEXTO_ANONIMIZADO,
                empresaId,
                clientePacienteId
        ));
        afetados.put("relacionamento_nps", jdbcTemplate.update(
                """
                update relacionamento_nps
                   set comentario = null
                 where empresa_id = ? and cliente_id = ?
                """,
                empresaId,
                clientePacienteId
        ));
        afetados.put("relacionamento_tarefas", jdbcTemplate.update(
                """
                update relacionamento_tarefas
                   set titulo = 'Tarefa anonimizada',
                       descricao = null,
                       atualizado_em = ?
                 where empresa_id = ? and cliente_id = ?
                """,
                agora,
                empresaId,
                clientePacienteId
        ));

        return new AnonimizacaoDadosTitularLgpd(empresaId, clientePacienteId, afetados, anonimizadoEm);
    }

    private Map<String, Object> carregarCliente(UUID empresaId, UUID clientePacienteId) {
        try {
            return jdbcTemplate.queryForMap(
                    """
                    select *
                    from clientes_pacientes
                    where empresa_id = ? and id = ?
                    """,
                    empresaId,
                    clientePacienteId
            );
        } catch (EmptyResultDataAccessException ignored) {
            throw new BusinessException("LGPD_TITULAR_NAO_ENCONTRADO", "Cliente/paciente nao encontrado para LGPD.");
        }
    }

    private List<Map<String, Object>> listar(String tabela, String colunaTitular, UUID empresaId, UUID clientePacienteId) {
        return jdbcTemplate.queryForList(
                "select * from " + tabela + " where empresa_id = ? and " + colunaTitular + " = ?",
                empresaId,
                clientePacienteId
        );
    }
}
