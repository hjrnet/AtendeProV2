# Beauty IA - production readiness checklist

Status: checklist atualizado R40
Objetivo: listar itens de prontidao para piloto real controlado.

## Resumo

| Area | Status | Prioridade | Comentario |
| --- | --- | --- | --- |
| HTTPS/producao | Parcial | Alta | Deploy documentado, precisa ambiente homologado. |
| Secrets fora do codigo | Parcial | Alta | Variaveis existem, revisar ambiente final. |
| CORS restrito | Parcial | Alta | Base existe, validar dominio final. |
| Rate limit | Pronto base | Media | Implementado no hardening, validar parametros. |
| Headers de seguranca | Pronto base | Media | Implementado, validar em producao. |
| Backup automatico | Parcial | Alta | Estrategia documentada, falta rotina real agendada. |
| Restore testado | Parcial | Alta | Precisa evidencia recorrente. |
| Logs e metricas | Pronto base | Media | Actuator, Prometheus e logs estruturados. |
| Auditoria sensivel | Parcial | Alta | Admin SaaS tem trilha, ampliar para acesso a dados sensiveis. |
| Tenant isolation | Pronto base | Alta | Existe nos endpoints principais, precisa auditoria por fluxo critico. |
| Termos de uso | Pronto base | Alta | Documento R40 criado; revisar juridicamente antes de uso externo amplo. |
| Politica de privacidade | Pronto base | Alta | Documento R40 criado; revisar juridicamente antes de uso externo amplo. |
| Consentimento cliente/paciente | Pronto base | Alta | Documento R40 criado e aceite versionado no backend. |
| Exportacao/exclusao de dados | Pronto base | Alta | Exportacao JSON e anonimizacao implementadas; exclusao fisica segue conforme base legal. |
| Upload seguro | Bloqueante se houver fotos | Alta | Nao vender antes/depois real sem storage seguro. |
| IA segura | Pronto base | Alta | Politica R40, contrato com versoes, aprovacao humana e auditoria minimizada. |
| Dados demo separados | Pronto base | Alta | Flags, contexto Liquibase e validador de banco existente implementados. |
| Feature flags beta | Parcial | Media | R37 inicia flag de foco Beauty IA no web. |

## Itens obrigatorios para piloto real

- ambiente de producao homologado;
- HTTPS;
- secrets e tokens fora do codigo;
- CORS restrito;
- backup automatico e restore testado;
- termos de uso;
- politica de privacidade;
- consentimento basico para atendimento/procedimento;
- exportacao/exclusao/anonimizacao de dados;
- auditoria de acesso a dados sensiveis;
- dados demo separados de producao;
- feature flags para beta;
- logs e monitoramento de erro.
- politica de IA R40 com aprovacao humana obrigatoria.

## Upload de fotos/documentos

Nao vender "antes e depois" como pronto enquanto nao houver:

- consentimento especifico;
- storage seguro;
- URLs assinadas;
- controle por tenant;
- trilha de auditoria;
- exclusao por solicitacao;
- politica de retencao.

Mensagem comercial permitida ate la:

> Evidencias seguras em beta controlado, sem armazenamento de foto real no piloto inicial.
