# R40 - Producao Controlada, LGPD e Seguranca

## Decisao de produto

Antes de piloto pago e pagamento real, o AtendePro deve preparar o Beauty IA para operar com dados reais em ambiente controlado. A R40 existe para reduzir risco juridico, tecnico e operacional quando uma clinica ou profissional usar informacoes reais de negocio, clientes, procedimentos e custos.

## Principios

- Dados reais nao podem misturar com massa demo.
- Piloto real precisa de termo, privacidade e consentimento antes de captura de dado sensivel.
- IA deve explicar calculos financeiros e operacionais, sem recomendacao clinica.
- Administradores devem ter rastreabilidade quando acessarem dados sensiveis.
- Seguranca de ambiente deve ser revisada antes de expor piloto com dados reais.
- Toda acao destrutiva ou irreversivel deve ter confirmacao, log e possibilidade de auditoria.

## Backlog oficial

| Task | Entrega | Resultado esperado |
| --- | --- | --- |
| TASK-R40-001 | Governanca R40 | Release formalizada sem divergencia documental. |
| TASK-R40-002 | Checklist real de producao controlada | Criterios de entrada/saida do piloto, dono operacional e rollback. |
| TASK-R40-003 | Termos, privacidade e consentimento | Aceite juridico minimo antes de dados reais. |
| TASK-R40-004 | Exportacao, exclusao e anonimizacao | Direitos do titular tratados no fluxo operacional. |
| TASK-R40-005 | Auditoria de dados sensiveis | Acessos e acoes criticas rastreaveis. |
| TASK-R40-006 | Hardening de seguranca | Ambiente revisado em CORS, headers, rate limit, sessao e secrets. |
| TASK-R40-007 | Separacao demo/producao | Flags, seeds e reset demo blindados contra dados reais. |
| TASK-R40-008 | Politica de IA segura | Minimizacao e bloqueios para dados sensiveis e clinicos. |

## Checklist de piloto real

O checklist operacional da R40 esta documentado em `docs/production/R40_CHECKLIST_PRODUCAO_CONTROLADA.md`.

Os textos-base estao versionados em `docs/legal/`, e o backend expoe `GET /api/lgpd/documentos` e `POST /api/lgpd/aceites` para consulta e registro de aceite do piloto.

Os direitos essenciais do titular no piloto foram implementados no backend:

- `GET /api/lgpd/titulares/{clientePacienteId}/exportacao` gera pacote JSON operacional por empresa e titular.
- `POST /api/lgpd/titulares/{clientePacienteId}/anonimizacao` anonimiza identificadores diretos e campos livres sensiveis, exigindo motivo e confirmacao literal `ANONIMIZAR`.
- As operacoes registram eventos na auditoria Admin SaaS, preservando trilha de decisao sem gravar dados pessoais sensiveis nos metadados.

A auditoria de acesso sensivel usa a trilha Admin SaaS existente e registra leituras bem-sucedidas de:

- prontuario Beauty Pro;
- fichas esteticas Beauty Pro;
- detalhe de protocolo Beauty Pro;
- detalhe de documento profissional;
- geracao de PDF profissional.

Os eventos gravam tipo, severidade, usuario quando disponivel, empresa, referencia e metadados minimos. Conteudo sensivel do titular nao deve ser gravado em metadados.

Hardening minimo para piloto controlado:

- usar profile `piloto` ou `prod`, nunca `local`, para dados reais;
- informar `CORS_ALLOWED_ORIGINS` com origens HTTPS reais;
- informar `JWT_SECRET` com segredo forte e nao versionado;
- manter `app.hardening.enabled`, headers e rate limit ativos;
- manter `app.security.permitir-tenant-header-sem-token=false` fora do local;
- manter swagger desabilitado e actuator restrito a `health,info` em piloto/producao.

O backend falha na inicializacao em `prod`/`piloto` se essas condicoes essenciais estiverem inseguras.

Separacao demo/producao:

- executar dados reais somente com profile `piloto` ou `prod`;
- manter `app.demo.enabled=false` e `app.demo.reset-enabled=false` em piloto/producao;
- manter `spring.liquibase.contexts` sem `demo` em piloto/producao;
- reservar `spring.liquibase.contexts=local,demo` para ambiente local demonstrativo;
- manter `NEXT_PUBLIC_DEMO_ENABLED` desligado em builds web de piloto/producao;
- tratar qualquer seed, reset ou usuario demo como dado ficticio e bloqueante para piloto real.
- em bancos piloto/prod ja existentes, executar `scripts/validate-demo-isolation.ps1` antes da abertura para detectar `DEMO%`, emails `@atendepro.local` e o changeset demo `0020`.

Politica de IA segura:

- politica vigente: `POLITICA_IA_MINIMIZACAO_R40_V1`;
- prompt vigente do Copiloto de Lucro: `COPILOTO_LUCRO_R40_V1`;
- IA limitada a explicacao financeira/operacional de dados calculados pelo backend;
- qualquer sugestao acionavel exige aprovacao humana;
- logs de geracao guardam apenas metadados minimos;
- prompts/logs nao devem conter fotos, anamnese, contatos, documentos ou historico clinico;
- provedor LLM externo continua fora do escopo da R40.

Regra de decisao:

- se qualquer item bloqueante estiver pendente, o piloto real nao deve ser aberto;
- pagamento real continua fora do escopo da R40;
- rollback deve bloquear a empresa/feature, preservar auditoria e acionar produto, engenharia, suporte e juridico/LGPD.

## Nao objetivos

- Nao liberar pagamento real nesta release.
- Nao abrir autoatendimento publico amplo.
- Nao transformar o Copiloto em IA clinica.
- Nao criar novas verticais.
- Nao redesenhar tema global antes da decisao visual final.

## Criterios para sair da R40

- Ambiente de piloto real tem checklist aprovado.
- Fluxos LGPD essenciais existem como documentacao e/ou funcionalidade minima conforme task.
- Separacao demo/producao esta clara em codigo, configuracao e operacao.
- Auditoria e hardening nao apontam risco critico aberto para piloto.
- R41 so deve iniciar depois de R40 concluida.
