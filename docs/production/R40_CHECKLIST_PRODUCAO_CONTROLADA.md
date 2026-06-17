# R40 - Checklist real de producao controlada Beauty IA

Status: vigente para piloto controlado  
Release: R40  
Ultima revisao: 2026-06-16

## Objetivo

Definir criterios minimos para permitir uso do Beauty IA com dados reais em piloto controlado, antes de pagamento real, venda ampla ou producao aberta.

## Fontes normativas de referencia

- LGPD, Lei 13.709/2018, texto oficial do Planalto: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/L13709compilado.htm
- ANPD, Titular de Dados: https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados-1
- ANPD, Guia de agentes de tratamento e encarregado: https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-para-definicoes-dos-agentes-de-tratamento-de-dados-pessoais-e-do-encarregado

## Donos operacionais

| Area | Dono | Responsabilidade | Evidencia minima |
| --- | --- | --- | --- |
| Produto | Product owner AtendePro | Definir escopo do piloto, empresas participantes e criterios de sucesso. | Lista de pilotos aprovados e escopo assinado. |
| Juridico/LGPD | Responsavel juridico ou DPO indicado | Revisar termos, privacidade, bases legais e consentimentos. | Versao aprovada dos documentos e registro de aceite. |
| Engenharia | Tech lead AtendePro | Validar ambiente, seguranca, dados, auditoria e rollback. | Checklist tecnico com evidencias de testes. |
| Suporte/CS | Responsavel de piloto | Acompanhar usuarios reais, incidentes e solicitacoes de dados. | Canal de suporte, SLA e registro de chamados. |
| Operacao SaaS | Admin SaaS | Controlar empresas liberadas, flags, bloqueios e demonstracao. | Empresas em piloto marcadas e auditaveis. |

## Criterios de entrada

| Item | Status minimo | Bloqueia piloto? | Evidencia esperada |
| --- | --- | --- | --- |
| Empresa piloto identificada | Obrigatorio | Sim | Empresa, responsavel, contato e periodo do piloto. |
| Escopo do piloto delimitado | Obrigatorio | Sim | Beauty IA para lucro real, sem IA clinica e sem pagamento real. |
| Termos de uso | Obrigatorio antes de dado real | Sim | Documento versionado e aceite registrado. |
| Politica de privacidade | Obrigatorio antes de dado real | Sim | Documento versionado e aceite registrado. |
| Consentimento cliente/paciente | Obrigatorio quando houver dado de cliente/paciente | Sim | Registro de consentimento ou justificativa de nao uso. |
| Exportacao/exclusao/anonimizacao | Obrigatorio | Sim | Processo funcional ou manual controlado documentado. |
| Auditoria sensivel | Obrigatorio | Sim | Eventos minimos de acesso e acao sensivel registrados. |
| Separacao demo/producao | Obrigatorio | Sim | Reset demo bloqueado fora de local/demo e massa identificavel. |
| Flag demo web/backend | Obrigatorio | Sim | `app.demo.*` e `NEXT_PUBLIC_DEMO_ENABLED` desativados em piloto/producao. |
| Contexto Liquibase demo | Obrigatorio | Sim | Contexto `demo` ausente em piloto/producao e presente apenas no local demonstrativo. |
| Banco existente sem massa demo | Obrigatorio | Sim | `scripts/validate-demo-isolation.ps1` executado contra banco piloto/prod sem achados. |
| Hardening de ambiente | Obrigatorio | Sim | CORS, headers, rate limit, sessao e secrets revisados. |
| Backup e restore | Obrigatorio | Sim | Rotina de backup e evidencia de restore testado. |
| IA segura | Obrigatorio | Sim | Politica de minimizacao e bloqueio de recomendacao clinica. |
| IA com aprovacao humana | Obrigatorio | Sim | `policyVersion`, `promptVersion`, disclaimer e sugestoes acionaveis com aprovacao humana. |
| Auditoria de IA minimizada | Obrigatorio | Sim | Apenas metadados minimos, sem prompt/resposta completos ou dados clinicos. |
| Suporte ativo | Obrigatorio | Sim | Canal, responsavel e horario de atendimento. |
| Rollback definido | Obrigatorio | Sim | Procedimento de bloqueio, exportacao e comunicacao. |
| Pagamento real | Fora do escopo | Nao aplicavel | Deve permanecer desabilitado na R40. |

## Criterios de saida da empresa piloto

Uma empresa pode sair do piloto quando:

- solicitou encerramento;
- nao aceitou documentos obrigatorios;
- registrou incidente critico de dados;
- usa o sistema fora do escopo aprovado;
- requer pagamento real ou checkout de producao antes da R42;
- ultrapassou risco operacional definido pelo time de engenharia/suporte.

## Condicoes de rollback

Rollback deve ser executado quando houver:

- suspeita de vazamento ou acesso indevido;
- mistura de dados demo com dados reais;
- reset demo disparado em ambiente inadequado;
- falha de isolamento por tenant;
- erro em exclusao, anonimizacao ou exportacao de dados;
- uso do Copiloto para recomendacao clinica;
- exposicao de segredo, token ou webhook real.

## Procedimento de rollback

1. Bloquear a empresa ou feature flag do piloto.
2. Preservar logs e eventos de auditoria.
3. Notificar dono de produto, engenharia, suporte e juridico/LGPD.
4. Registrar incidente com hora, empresa, usuario, impacto e acao tomada.
5. Exportar dados relevantes quando necessario para analise ou solicitacao do titular.
6. Executar correcao tecnica ou operacional.
7. Validar ambiente em staging/local antes de reabrir o piloto.

## Indicadores de acompanhamento

| Indicador | Frequencia | Dono |
| --- | --- | --- |
| Empresas em piloto ativo | Semanal | Produto |
| Aceites pendentes | Diaria no piloto | Suporte/CS |
| Solicitações de titular | Diaria no piloto | Juridico/LGPD |
| Eventos sensiveis auditados | Semanal | Engenharia |
| Incidentes de seguranca | Imediato | Engenharia |
| Erros de fluxo Beauty IA | Semanal | Produto/Engenharia |
| Feedback de valor percebido | Semanal | Produto/CS |

## Decisao operacional

Enquanto qualquer item bloqueante estiver pendente, o piloto real nao deve ser aberto. A R40 so permite piloto controlado depois de concluir as tasks de LGPD, seguranca, auditoria, separacao demo/producao e IA segura.
