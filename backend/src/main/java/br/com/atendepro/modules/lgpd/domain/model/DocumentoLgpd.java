package br.com.atendepro.modules.lgpd.domain.model;

import java.time.LocalDate;
import java.util.List;

import br.com.atendepro.shared.domain.exception.BusinessException;

public record DocumentoLgpd(
        TipoDocumentoLgpd tipo,
        String versao,
        String titulo,
        String resumo,
        List<String> pontosPrincipais,
        boolean obrigatorioParaPiloto,
        LocalDate vigenteDesde
) {

    public static final String VERSAO_R40 = "R40-2026-06-16";
    private static final LocalDate VIGENCIA_R40 = LocalDate.of(2026, 6, 16);

    public DocumentoLgpd {
        if (tipo == null) {
            throw new BusinessException("LGPD_DOCUMENTO_TIPO_OBRIGATORIO", "Tipo do documento LGPD e obrigatorio.");
        }
        versao = textoObrigatorio(versao, "LGPD_DOCUMENTO_VERSAO_OBRIGATORIA", "Versao do documento LGPD e obrigatoria.");
        titulo = textoObrigatorio(titulo, "LGPD_DOCUMENTO_TITULO_OBRIGATORIO", "Titulo do documento LGPD e obrigatorio.");
        resumo = textoObrigatorio(resumo, "LGPD_DOCUMENTO_RESUMO_OBRIGATORIO", "Resumo do documento LGPD e obrigatorio.");
        pontosPrincipais = pontosPrincipais == null ? List.of() : List.copyOf(pontosPrincipais);
        vigenteDesde = vigenteDesde == null ? VIGENCIA_R40 : vigenteDesde;
    }

    public static List<DocumentoLgpd> catalogoR40() {
        return List.of(
                new DocumentoLgpd(
                        TipoDocumentoLgpd.TERMOS_USO,
                        VERSAO_R40,
                        "Termos de uso do piloto Beauty IA",
                        "Regras minimas para uso controlado do AtendePro Beauty IA com dados reais.",
                        List.of(
                                "uso restrito ao piloto controlado aprovado;",
                                "sem pagamento real e sem promessa clinica automatizada;",
                                "dados reais dependem de aceite e governanca da R40;",
                                "rollback pode bloquear a empresa em caso de incidente"
                        ),
                        true,
                        VIGENCIA_R40
                ),
                new DocumentoLgpd(
                        TipoDocumentoLgpd.POLITICA_PRIVACIDADE,
                        VERSAO_R40,
                        "Politica de privacidade do piloto Beauty IA",
                        "Transparencia sobre dados tratados, finalidade, direitos do titular e seguranca.",
                        List.of(
                                "tratamento limitado a operacao, suporte, seguranca e calculo financeiro;",
                                "direitos de acesso, correcao, exportacao, exclusao ou anonimizacao conforme aplicavel;",
                                "dados sensiveis exigem minimizacao, consentimento ou base legal adequada;",
                                "logs e auditoria preservam rastreabilidade sem expor conteudo desnecessario"
                        ),
                        true,
                        VIGENCIA_R40
                ),
                new DocumentoLgpd(
                        TipoDocumentoLgpd.CONSENTIMENTO_DADOS_SENSIVEIS,
                        VERSAO_R40,
                        "Consentimento para dados sensiveis Beauty IA",
                        "Consentimento operacional para dados de cliente/paciente usados em procedimento estetico.",
                        List.of(
                                "consentimento deve ser vinculado ao cliente/paciente quando houver dado sensivel;",
                                "evidencias reais de imagem continuam bloqueadas sem storage seguro especifico;",
                                "IA nao faz diagnostico nem recomendacao clinica;",
                                "titular pode solicitar revisao, exportacao, exclusao ou anonimizacao"
                        ),
                        true,
                        VIGENCIA_R40
                ),
                new DocumentoLgpd(
                        TipoDocumentoLgpd.POLITICA_IA_MINIMIZACAO,
                        VERSAO_R40,
                        "Politica de IA e minimizacao Beauty IA",
                        "Guardrails para uso financeiro/operacional de IA sem decisao clinica ou automacao autonoma.",
                        List.of(
                                "IA limitada a explicacao financeira e operacional de calculos ja feitos pelo backend;",
                                "dados pessoais e sensiveis devem ser minimizados antes de qualquer geracao;",
                                "prompts, respostas e logs nao devem armazenar anamnese, fotos, documentos ou contatos;",
                                "qualquer acao comercial, mensagem, preco ou tarefa exige aprovacao humana"
                        ),
                        true,
                        VIGENCIA_R40
                )
        );
    }

    public static DocumentoLgpd buscarObrigatorio(TipoDocumentoLgpd tipo) {
        return catalogoR40().stream()
                .filter(documento -> documento.tipo() == tipo)
                .findFirst()
                .orElseThrow(() -> new BusinessException(
                        "LGPD_DOCUMENTO_NAO_ENCONTRADO",
                        "Documento LGPD nao encontrado."
                ));
    }

    private static String textoObrigatorio(String valor, String codigo, String mensagem) {
        if (valor == null || valor.isBlank()) {
            throw new BusinessException(codigo, mensagem);
        }
        return valor.trim();
    }
}
