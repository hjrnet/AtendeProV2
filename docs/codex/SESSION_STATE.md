# SESSION_STATE — AtendePro

## Projeto
AtendePro — SaaS profissional completo.

## Release atual
R48 — UX Premium e Copywriting dos Modulos Nutri (concluida).

## Última task concluída
TASK-R48-007 — Hover 3D premium no menu principal.

## Próxima task recomendada
A_DEFINIR — candidata: UX Premium e Copywriting dos modulos Beauty/Admin SaaS.

## Modo recomendado
multiagente para arquitetura e fundamentos.
economico para ajustes simples.
autopilot release para concluir tasks pendentes de uma release com limite controlado.

## Direção para R14 (multiagente)
- Iniciar com equipe: Arquitetura, Backend, Frontend/UX, Mobile, QA e DevOps.
- Objetivo de curto prazo: fechar inconsistências de estado (governança) e iniciar uma base operacional real para mobile.
- Critério de sucesso da etapa: `next_task` atualizado, matriz de lacunas publicada e primeiro fluxo mobile autenticado contra backend real.

## Decisões recentes

- R41 concluída em 2026-06-16 com governanca de piloto pago Beauty e funil de ativacao demo -> piloto -> pago definidos, trilha operacional de suporte estabelecida e checklist operacional de pilotos reais publicado.
- R16 concluída sob demanda com pós-venda moderno para Nutri Pro e Beauty Pro.
- Pós-venda ganhou módulo backend de relacionamento com contatos, tarefas, NPS, segmentação e indicadores.
- Workspaces Nutri e Beauty ganharam entrada operacional de Pós-venda com templates WhatsApp-ready e carteira priorizada.
- R15 concluída sob demanda pelo comando `autopilot multiagente R15 ate completar`, mesmo com `current_release` oficial ainda apontando R14.
- Beauty Pro ganhou seção dedicada `Estoque Beauty` no workspace, com cadastro de produtos/lotes, busca, filtros críticos por validade/ruptura, custo parado, baixa operacional por cliente e kits sugeridos por procedimento.
- A baixa operacional de produto Beauty passou a descontar o saldo real em `estoque_produtos` quando há vínculo com produto do estoque, bloqueando quantidade maior que o saldo disponível e sinalizando estoque baixo após uso.
- Dados demo Beauty foram ampliados com produtos vencidos, vencendo, estoque baixo e itens de kits para apresentação comercial.
- TASK-0803, TASK-0804, TASK-0805 e TASK-0806 concluídas em modo autopilot multiagente na sequência da release R8, com:
  - telas mobile premium completas para rotas cliente/profissional em `mobile/app`;
  - camada visual compartilhada em `mobile/components/ui-shell.tsx`;
  - dados simulados tipados por feature em `mobile/features/*`;
  - página de notificações (`mobile/app/notificacoes.tsx`) simulando push local e preparação para integração futura;
  - atualização de `docs/TASKS.md`, `docs/RELEASE_STATUS.yaml` e `docs/codex/SESSION_STATE.md` com status de conclusão de R8.
- TASK-0801 foi concluída em modo autopilot release R13, com a integração de:
  - `portal-cliente-client.ts` (listar clientes, agenda e documentos do cliente);
  - `portal-cliente-view.tsx` com fluxo de busca/seleção, agenda, documentos e evolução;
  - integração da seção no shell (`shell/types.ts`, `shell-atende-pro.tsx`, `painel-conteudo-ativo.tsx`);
  - atualização de `docs/RELEASE_STATUS.yaml`, `docs/ROADMAP_RELEASES.md` e `docs/TASKS.md`.
- TASK-0802 concluída em modo autopilot multiagente release R8, com a criação da estrutura base do app Expo:
  - `mobile/package.json`, `mobile/app.json`, `mobile/app/` com rotas iniciais (`/`, `/auth`, `/cliente/*`, `/profissional/*`);
  - estrutura base em `mobile/features/*` para `agenda`, `documentos`, `diario`, `evolucao`, `mensagens` e `notificacoes`;
  - cliente API mínimo em `mobile/lib/api/client.ts` e utilitários iniciais em `mobile/lib/auth.ts`;
  - atualização de `docs/TASKS.md` e `docs/RELEASE_STATUS.yaml` para nova posição da R8.
- TASK-1201 concluída em modo autopilot release R12.
- O workflow oficial da release foi criado em `.github/workflows/ci.yml`, executando:
  - `mvn test` com `SPRING_PROFILES_ACTIVE=test` no backend (Java 21 + PostgreSQL em serviço);
  - `pnpm lint`, `pnpm typecheck` e `pnpm build` no frontend.
- TASK-1202 concluída em modo autopilot release R12.
- Observabilidade implementada com:
  - `micrometer-registry-prometheus` para métricas;
  - `micrometer-tracing-bridge-brave` para geração de spans;
  - exposição de `/actuator/metrics` e `/actuator/prometheus`;
  - logs estruturados por request com `correlationId` e duração.
- TASK-1203 concluída em modo autopilot release R12.
- Estratégia de backup/restore implementada em `scripts/backup` com documentação em `docs/deploy/BACKUP_RESTORE.md`.
- TASK-1204 concluída em modo autopilot release R12.
- Hardening de segurança implementado com headers HTTP, rate limit e auditoria estruturados em logs.
- TASK-1205 concluída em modo autopilot release R12.
- Deploy produção documentado com exemplo de `docker-compose.prod.yml`, nginx e `scripts/deploy/deploy-prod.sh`.
- TASKS 1203–1205 registrados como concluídos em `docs/TASKS.md` e `docs/RELEASE_STATUS.yaml`; release R12 marcada como `CONCLUIDA`.
- TASK-1105 concluida em modo autopilot release R11.
- TASK-1105 adicionada oficialmente após implementar status futuro de assinatura digital (estado, ambiente, próximo passo e fallback de validação de auditoria).
- TASK-1104 concluida em modo autopilot release R11.
- TASK-1104 adicionada oficialmente após implementar status futuro de pagamentos (estado de gateway, configuração e validações operacionais).
- TASK-1103 concluida em modo autopilot release R11.
- TASK-1103 adicionada oficialmente como status inicial de integração WhatsApp (estado de credenciais, próximas etapas e mensagem contextual).
- TASK-1102 concluida em modo autopilot release R11.
- TASK-1102 adicionada oficialmente como sugestão assistida de chamado de suporte com classificação de prioridade, categoria e próximas ações.
- TASK-1101 concluida em modo autopilot release R11.
- TASK-1101 adicionada oficialmente como sugestão assistida de precificação com resumo e sugestões por faixa de margem.
- R11 agora marcada como concluída e `docs/RELEASE_STATUS.yaml` segue com `current_release: R12`, `last_completed_task: TASK-1105` e `next_task: TASK-1201`.
- TASK-1011 concluida em modo autopilot multiagente release R10.
- O hero público da landing deixou de usar altura mínima de `88svh` e passou a ter altura limitada em desktop, reduzindo o vazio acima e abaixo do bloco principal.
- O selo do hero foi ajustado para quebrar linha corretamente em mobile, preservando leitura e evitando overflow horizontal.
- Validação confirmou `npm run typecheck`, `npm run lint`, `npm run build`, Docker Compose com Postgres/Mailpit saudáveis, web local em `127.0.0.1:3000`, Browser na landing e CDP/Edge em 320, 375, 430, 768, 1024 e 2048 sem overflow horizontal.
- R10 concluida; próxima release recomendada é R11.
- TASK-1011 adicionada oficialmente na R10 após validação visual do usuário na landing pública.
- Diagnóstico da TASK-1011: o hero público ainda apresenta espaçamento vertical excessivo acima e abaixo do bloco principal, deixando o conteúdo central distante da navegação e da próxima seção em telas desktop.
- Direção da TASK-1011: reduzir os espaços verticais destacados na print, preservar a composição premium com texto e painel operacional, manter a primeira dobra equilibrada e validar desktop, tablet e mobile sem sobreposição.
- A R10 foi reaberta para concluir a TASK-1011 antes de avançar para R11.
- TASK-1010 concluida em modo autopilot multiagente release R10.
- Atalhos prioritários do Início Nutri passaram a trocar o conteúdo ativo para Avaliações, Exames/documentos e Plano alimentar, sem abrir formulários gigantes na home.
- Cards de Próximas evoluções do Nutri Pro agora direcionam para Prontuário nutricional, Avaliação/gasto energético e Documentos com CRN, com status `Disponível`.
- Pacientes Nutri ganhou ação `Adicionar paciente`, formulário responsivo e gravação pelo núcleo comum de clientes/pacientes com área `NUTRI`.
- Agenda Nutri ganhou ação `Criar agendamento`, formulário responsivo e gravação pelo núcleo comum de agenda usando tipos reais `ATENDIMENTO`, `RETORNO`, `AVALIACAO`, `BLOQUEIO` e `OUTRO`.
- Validação confirmou `npm run typecheck`, `npm run lint`, `npm run build`, `mvn test` com Java 21, Docker Compose com Postgres/Mailpit saudáveis, login da Karol no Browser, atalhos clicáveis, cadastro de paciente via UI, criação de agenda via UI e breakpoints 320, 375, 430, 768, 1024 e 1280 sem overflow horizontal em Início, Pacientes e Agenda.
- R10 concluida; próxima release recomendada é R11.
- TASK-1010 adicionada oficialmente na R10 após validação visual do usuário no workspace Nutri Pro.
- Diagnóstico da TASK-1010: ações prioritárias do Início Nutri parecem clicáveis, mas não executam fluxo claro; Pacientes Nutri não tem ação evidente para cadastrar novo paciente; Agenda Nutri não tem ação evidente para criar agendamento; cards de Próximas evoluções precisam virar prioridades acionáveis para Prontuário nutricional, Avaliação antropométrica e Documentos com CRN.
- Direção da TASK-1010: ativar CTAs e cadastros essenciais usando telas/drawers/submenus focados, sem empilhar formulários no Início Nutri e sem voltar ao layout poluído que foi corrigido na TASK-1008.
- A R10 foi reaberta para concluir a TASK-1010 antes de avançar para R11.
- TASK-1009 concluida em modo autopilot multiagente release R10.
- Beauty Pro passou a renderizar telas dedicadas para Inicio Beauty, Agenda e precos, Clientes, Ficha estetica, Protocolos e sessoes, Termos e produtos, Precificacao e Busca global.
- Ficha estetica, Protocolos e sessoes, e Termos/produtos ganharam submenus internos para trocar conteudo ativo sem empilhar anamnese, formularios, protocolos, termos, evidencias e produtos na mesma tela.
- Validacao confirmou `corepack pnpm typecheck`, `corepack pnpm lint`, `corepack pnpm build`, `mvn test` com Java 21, Docker Compose com Postgres/Mailpit saudaveis, backend health `UP`, web local `200`, Browser com Ana Esteticista Demo e validacao responsiva headless em 320, 375, 430, 768, 1024 e 1280 sem overflow horizontal.
- R10 concluida; proxima release recomendada e R11.
- TASK-1009 adicionada oficialmente na R10 para aplicar no Beauty Pro a mesma arrumação de UX aprovada no Nutri Pro.
- Diagnóstico da TASK-1009: Beauty Pro ainda concentra indicadores, abas, ficha estética, protocolos, termos, evidências, produtos, agenda/preços e lista de clientes em um fluxo vertical poluído, com muito conteúdo competindo no mesmo viewport.
- Direção da TASK-1009: separar Beauty Pro em telas dedicadas e submenus por rotina de estética, mantendo apenas um contexto ativo por vez e reduzindo empilhamento, scroll excessivo, grids espremidos e excesso de alerta visual.
- A R10 foi reaberta para concluir a TASK-1009 antes de avançar para R11.
- TASK-1008 concluida em modo autopilot multiagente release R10.
- Nutri Pro passou a renderizar telas dedicadas para Inicio, Agenda, Pacientes, Prontuario, Plano alimentar, Avaliacoes e Exames/documentos, sem reaproveitar o mesmo painel gigante em todas as secoes.
- Agenda Nutri passou a consultar compromissos reais do nucleo comum, com filtros por busca/status e estado vazio proprio.
- Prontuario, Plano alimentar, Avaliacoes e Documentos ganharam submenus internos que trocam conteudo ativo em vez de empilhar todos os fluxos na tela.
- Validacao confirmou `corepack pnpm typecheck`, `corepack pnpm lint`, `corepack pnpm build`, `mvn test` com Java 21, Docker Compose com Postgres/Mailpit saudaveis, backend health `UP`, web local `200`, Browser com Karol Nutricionista Demo e breakpoints 320, 375, 430, 768, 1024 e 1280 sem overflow horizontal.
- R10 concluida; proxima release recomendada e R11.
- TASK-1008 adicionada oficialmente na R10 após validação visual do usuário no workspace Nutri Pro.
- Diagnóstico da TASK-1008: Início, Agenda, Pacientes e Prontuário ainda reaproveitam a mesma tela; Agenda não mostra agenda real; Plano alimentar e Avaliações permanecem poluídos, desalinhados e com conteúdo abrindo ao lado/abaixo.
- Direção da TASK-1008: separar cada item do menu em tela dedicada, criar submenus internos para prontuário, plano alimentar e avaliações, reduzir cards simultâneos e remover o padrão de abrir fluxos grandes no lado/embaixo da mesma página.
- A R10 foi reaberta para concluir a TASK-1008 antes de avançar para R11.
- TASK-1007 concluida em modo autopilot multiagente release R10.
- Shell logado passou a resolver workspace profissional por perfil: Karol Nutricionista Demo entra em Nutri Pro como área principal, sem catálogo operacional de Fono, Odonto e verticais sem relação.
- Menu do usuário Nutri Pro passou a ter seções de trabalho: Início, Agenda, Pacientes, Prontuário, Plano alimentar, Avaliações, Exames e documentos, Precificação e Busca global.
- O painel Nutri Pro foi reposicionado fora do catálogo de verticais, com layout menos espremido, stack em larguras menores, painel de ação ao lado em desktop e navegação mobile horizontal para mais itens.
- A paleta do workspace ganhou mais separação visual com superfícies brancas, área de pacientes em azul leve e painel de ação em azul suave, reduzindo a sensação monocromática sem alterar regra de negócio.
- Validação confirmou `corepack pnpm typecheck`, `corepack pnpm lint`, `corepack pnpm build`, Docker Compose com Postgres/Mailpit saudáveis, backend/web locais `200`, Browser com login da Karol por fluxo local, ausência de Fono/Odonto/Catálogo no workspace, clique em `Plano alimentar` abrindo painel ativo e breakpoints 320, 375, 430, 768, 1024 e 1280 sem overflow horizontal.
- R10 concluida após TASK-1006 e TASK-1007; próxima release recomendada é R11.
- TASK-1006 concluida em modo autopilot multiagente release R10.
- Landing pública deixou de usar painel operacional absoluto, largo e rotacionado no hero; a cena visual agora vive no grid normal da seção, empilha em mobile/tablet e fica ao lado do texto apenas em desktop amplo.
- Validação confirmou `corepack pnpm typecheck`, `corepack pnpm lint`, `corepack pnpm build`, web local `200` em `/`, Browser sem erros de console e breakpoints 320, 375, 430, 768, 1024 e 1280 sem overflow horizontal nem sobreposição entre título/CTA e painel.
- TASK-1007 adicionada oficialmente na R10 para redesenhar o workspace profissional logado com navegação por perfil/vertical, começando por Nutri Pro e usando o mesmo padrão para Beauty Pro e demais áreas.
- Diagnóstico da TASK-1007: usuário de nutrição não deve ver Fono, Odonto e verticais sem relação como catálogo operacional principal; essas áreas devem ficar ocultas ou separadas em marketplace/admin, conforme perfil e plano.
- A experiência interna atual ainda apresenta conteúdo abrindo abaixo, múltiplos scrolls internos, cards desalinhados e paleta muito monocromática; a task deve propor shell moderno 2026 com navegação real, painel central ativo, seções por rota/estado, cor semântica e responsividade por breakpoint.
- TASK-1006 adicionada oficialmente na R10 para corrigir o desalinhamento responsivo do hero público visto na print anexada pelo usuário.
- A R10 permanece em andamento até a TASK-1006 ser executada; a R11 volta a ser a próxima release recomendada após essa correção visual.
- TASK-1005 concluida em modo autopilot multiagente release R10.
- Até a TASK-1005, a R10 havia sido concluida com Nutri Pro operacional, Beauty Pro operacional e camada comercial pública: landing, páginas por vertical, planos, calculadora gratuita e formulário de lead.
- Backend ganhou módulo `marketing` com arquitetura hexagonal para leads públicos, incluindo `LeadMarketing`, Command, Result, UseCase/InputPort, OutputPort, adapter JDBC, controller fino e migration `0035-create-marketing-leads.yaml`.
- Web ganhou rota `/contato` com formulário público de interesse, client de API, validação HTML, estados de envio e mensagem clara de que CRM/e-mail externo ficam fora do escopo.
- Validação confirmou `mvn test` com 292 testes, `pnpm typecheck`, `pnpm lint`, `pnpm build`, Docker Compose saudável, backend/web locais ativos, API `POST /api/marketing/leads` registrando lead fictício com status `NOVO` e Browser em `/contato` sem erros de console.
- TASK-1004 concluida em modo autopilot multiagente release R10.
- Marketing público ganhou a rota `/calculadora-preco-ideal`, com calculadora gratuita de custo real, preço mínimo, preço recomendado, lucro estimado e alerta de margem, sem captura de lead.
- A calculadora usa cálculo local no frontend, mantendo a task como lead magnet público e deixando formulário/captação para a TASK-1005.
- Validação confirmou `pnpm typecheck`, `pnpm lint`, `pnpm build`, `/calculadora-preco-ideal` HTTP 200, Docker Compose saudável, web local ativo e Browser sem erros de console; a automação de digitação no input foi limitada pelo clipboard do Browser, mas a renderização, campos e resultado inicial foram verificados.
- TASK-1003 concluida em modo autopilot multiagente release R10.
- Marketing público ganhou página `/planos` com comparação de planos, trial 30 dias, cards para Estudante, Start, Care, verticais Pro, Business, Spaces e Premium, usando dados fictícios da demonstração local.
- A página direciona para demonstração/login e não implementa checkout, pagamento, calculadora gratuita ou formulário de lead.
- Validação confirmou `pnpm typecheck`, `pnpm lint`, `pnpm build`, `/planos` HTTP 200, Docker Compose saudável, web local ativo e Browser sem erros de console.
- TASK-1002 concluida em modo autopilot multiagente release R10.
- Marketing público ganhou rotas estáticas `/verticais/nutri-pro`, `/verticais/beauty-pro`, `/verticais/biomed-pro`, `/verticais/fisio-pro` e `/verticais/spaces`, com conteúdo próprio por vertical, CTA e cena visual do produto.
- A landing passou a linkar os cards de verticais para suas páginas dedicadas, sem implementar página de planos, calculadora gratuita ou formulário de lead.
- Validação confirmou `pnpm typecheck`, `pnpm lint`, `pnpm build`, cinco rotas públicas com HTTP 200, Docker Compose saudável, web local ativo e Browser em Nutri Pro/Beauty Pro sem erros de console.
- TASK-1001 concluida em modo autopilot multiagente release R10.
- A rota pública `/` deixou de redirecionar automaticamente para `/app` e passou a exibir landing page própria com hero, dor, solução, verticais conectadas e CTA para demonstração/painel local.
- A landing foi criada em `features/marketing`, mantendo feature architecture, mobile-first, cena visual do produto no hero e identidade premium alinhada ao SaaS de saúde, estética e gestão.
- A task não implementou páginas por vertical, página de planos, calculadora gratuita ou formulário de lead; esses itens permanecem nas tasks oficiais seguintes.
- Validação confirmou `pnpm typecheck`, `pnpm lint`, `pnpm build`, Docker Compose com Postgres/Mailpit saudáveis, web local `200` em `/` e Browser sem erros de console.
- TASK-BEAUTY-005 concluida em modo autopilot multiagente release R10.
- Beauty Pro ganhou consulta operacional integrada em `/api/beauty-pro/integracoes-operacionais`, agregando agenda dos próximos 14 dias, serviços/procedimentos Beauty e simulações de precificação do tenant sem expor persistência.
- Backend manteve arquitetura hexagonal com Command, Result, UseCase/InputPort, OutputPort e adapter JDBC para a integração de agenda, serviços e precificação.
- Web Beauty Pro passou a ter navegação interna por etapas e aba `Agenda e preços`, com busca operacional, filtro de margem, agenda Beauty, serviços e simulações com alerta visível de margem baixa/prejuízo.
- Validação confirmou `mvn test` com 290 testes, `pnpm typecheck`, `pnpm lint`, `pnpm build`, Docker Compose, backend/web locais ativos, API com Ana demo e Browser em Verticais > Beauty Pro sem erros de console.
- TASK-BEAUTY-004 concluida em modo autopilot multiagente release R10.
- Beauty Pro ganhou tabelas `beauty_termos_consentimento`, `beauty_evidencias_evolucao` e `beauty_produtos_utilizados`, com vinculo tenant-scoped a cliente, protocolo, sessao e produto de estoque quando aplicavel.
- API operacional adicionou consulta de seguranca operacional e criacao de termos, evidencias seguras sem foto real e produtos/lotes em `/api/beauty-pro/clientes/{clienteId}`.
- Dashboard Beauty Pro passou a exibir protocolos ativos, sessoes realizadas, termos, evidencias seguras, produtos rastreados e alertas de validade/estoque, alem da precificacao.
- Web Beauty Pro ganhou painel de termos, evidencias seguras e produtos/lotes, com historico do cliente, microcopy de privacidade e alertas visiveis sem depender apenas de cor.
- Validacao confirmou `mvn test` com 289 testes, `pnpm typecheck`, `pnpm lint`, `pnpm build`, Docker Compose saudavel, backend/web locais ativos, API criando termo/evidencia/produto e Browser sem erros de console.
- TASK-BEAUTY-003 concluida em modo autopilot multiagente release R10.
- Beauty Pro ganhou protocolos e pacotes de sessoes em `beauty_protocolos`, com tipo facial/corporal/capilar/cilios/sobrancelhas/salao/personalizado, status Ativo, Concluido, Cancelado e Pausado.
- Sessoes e evolucao foram registradas em `beauty_sessoes_protocolos`, com numero da sessao, execucao, evolucao do cliente, produtos utilizados, orientacoes e vinculo opcional com agenda.
- API operacional adicionou criacao/listagem/detalhe de protocolos e registro de sessoes em `/api/beauty-pro/clientes/{clienteId}/protocolos`, atualizando o status do pacote ao atingir a quantidade prevista.
- Web Beauty Pro ganhou painel de protocolos, criacao de pacote, lista com status/sessoes previstas/realizadas/restantes e formulario de registro de sessao/evolucao.
- Validacao confirmou `mvn test` com 288 testes, `pnpm typecheck`, `pnpm lint`, `pnpm build`, Docker Compose saudavel, API criando protocolo e duas sessoes com status Concluido e Browser sem erros de console.
- TASK-BEAUTY-002 concluida em modo autopilot multiagente release R10.
- Beauty Pro ganhou ficha estetica tenant-scoped por cliente em `beauty_fichas_esteticas`, com objetivo, queixa principal, historico estetico, alergias, medicamentos, alertas de seguranca, contraindicações e observacoes.
- API operacional adicionou listagem de clientes Beauty, prontuario do cliente, criacao/edicao/listagem de fichas esteticas em `/api/beauty-pro/clientes/{clienteId}` sem expor persistencia.
- Contraindicacoes e alertas sao apresentados como texto explicito, incluindo gestacao, lactacao, pele sensivel, uso de acidos, exposicao solar, alergias, medicamentos e observacoes profissionais.
- Web Beauty Pro ganhou selecao de cliente, ficha/anamnese editavel, cards de resumo, alerta textual e historico de avaliacoes dentro da vertical.
- Validacao confirmou `mvn test` com 287 testes, `pnpm typecheck`, `pnpm lint`, `pnpm build`, Docker Compose saudavel, backend/web locais ativos, API criando/editando/consultando ficha e Browser com cliente demo Beauty sem erros de console.
- TASK-BEAUTY-001 concluida em modo autopilot multiagente release R10.
- Modulo backend `beauty` criado com arquitetura hexagonal, `ConsultarVisaoBeautyProCommand`, UseCase/InputPort, OutputPort, service, adapter JDBC e controller fino em `/api/beauty-pro/visao`.
- A visao operacional do Beauty Pro agrega dados reais do tenant a partir do nucleo comum: clientes Beauty, agenda, servicos, produtos/insumos, equipamentos, precificacao e alertas de margem.
- Web ganhou feature `beauty-pro` com tela operacional mobile-first dentro de Verticais > Beauty Pro, exibindo indicadores, contratos operacionais preparados, proximas evolucoes e clientes recentes.
- A task preparou atalhos para ficha estetica, protocolos/sessoes, termos/documentos, produtos/lotes, evolucao visual segura e dashboard, mas esses fluxos permanecem para as tasks oficiais seguintes.
- Validacao confirmou `mvn test` com 285 testes, `pnpm typecheck`, `pnpm lint`, `pnpm build`, backend/web locais ativos, endpoint `/api/beauty-pro/visao` com Ana demo e Browser sem erros de console.
- TASK-NUTRI-006 concluida em modo autopilot multiagente release R10.
- Nutri Pro passou a reaproveitar o modulo de documentos profissionais para solicitacoes de exames, prescricoes e documento/PDF de plano alimentar, sem criar um motor documental paralelo.
- O backend adicionou tipos documentais `SOLICITACAO_EXAMES`, `PRESCRICAO` e `PLANO_ALIMENTAR`, mantendo PDF, validacao publica, carimbo profissional e marca d'agua academica no modulo de documentos.
- Dashboard Nutri Pro passou a exibir indicadores reais de avaliacoes, exames, prescricoes, documentos e planos alimentares.
- Web do prontuario Nutri Pro ganhou fluxos funcionais para criar solicitacao de exames, prescricao inicial e documento/PDF do plano alimentar, com historico por paciente e links de PDF.
- Validacao confirmou `mvn test` com 281 testes, `pnpm typecheck`, `pnpm lint`, `pnpm build`, Docker Compose saudavel, backend/web locais ativos, API criando documentos/PDF com carimbo CRN, PDF de Plano Estudante e Browser sem erros de console.
- TASK-NUTRI-005 concluida em modo autopilot multiagente release R10.
- Backend Nutri Pro ganhou plano alimentar operacional por paciente, com `nutri_planos_alimentares`, `nutri_plano_refeicoes`, `nutri_refeicao_itens`, banco inicial de alimentos personalizados e suplementos/formulacoes por empresa.
- API operacional adicionou `POST`, `GET` lista e `GET` detalhe em `/api/nutri-pro/pacientes/{pacienteId}/planos-alimentares`, preservando controller fino, Request/Response, Commands, Results, UseCases/InputPorts, OutputPorts e adapter JDBC.
- O dominio calcula energia, proteinas, carboidratos e lipidios proporcionalmente por item, por refeicao e no total diario, com status `RASCUNHO`, `ATIVO`, `SUBSTITUIDO` e `ARQUIVADO`.
- Web do prontuario Nutri Pro tornou a acao `Adicionar plano alimentar` funcional, criando plano inicial com refeicoes, alimentos, suplemento, resumo diario, historico e cards responsivos.
- Validacao confirmou `mvn test` com 281 testes, `pnpm typecheck`, `pnpm lint`, `pnpm build`, Docker Compose saudavel, backend/web locais ativos, API local criando/listando/detalhando plano alimentar e Browser em Verticais > Nutri Pro sem erros de console.
- TASK-NUTRI-004 concluida em modo autopilot multiagente release R10.
- Nutri Pro ganhou tabela `nutri_avaliacoes_antropometricas` para histórico tenant-scoped por paciente, com migration `0030-create-nutri-avaliacoes-antropometricas.yaml`.
- Backend criou dominio `AvaliacaoAntropometricaNutriPro`, sexo biologico, objetivo nutricional, calculo de IMC e estimativa inicial de TMB/GEB/GET pela formula Mifflin-St Jeor.
- API operacional adicionou `POST`, `GET` lista e `GET` detalhe em `/api/nutri-pro/pacientes/{pacienteId}/avaliacoes-antropometricas`, sem expor persistencia e com Request/Response dedicados.
- Web do prontuario Nutri Pro ganhou formulario responsivo para peso, altura, idade, sexo, objetivo, fator de atividade e observacoes, exibindo resultado estimado e historico.
- O sistema exibe aviso de que os calculos sao estimativos e a conduta deve ser validada pela nutricionista; dobras, bioimpedancia, fotos e PDF ficaram fora do escopo.
- Validacao confirmou `mvn test` com 279 testes, `pnpm typecheck`, `pnpm lint`, `pnpm build`, Docker Compose saudavel, API local criando/listando/detalhando avaliacao e Browser em Verticais > Nutri Pro sem erros de console.
- TASK-NUTRI-003 concluida em modo autopilot multiagente release R10.
- Backend Nutri Pro ganhou listagem de pacientes tenant-scoped em `/api/nutri-pro/pacientes` e prontuario nutricional em `/api/nutri-pro/pacientes/{pacienteId}/prontuario`, mantendo controller fino, DTOs dedicados, Commands, Results, UseCases/InputPorts e OutputPorts.
- O prontuario agrega dados do nucleo comum para paciente, resumo, consultas futuras, documentos, simulacoes e plano ativo sem criar tabelas profundas fora do escopo.
- Web Nutri Pro ganhou busca/lista de pacientes, selecao de prontuario e menu rapido funcional com destaque para gasto energetico, exames laboratoriais e plano alimentar.
- As acoes rapidas abrem estados preparados e orientados por paciente; calculo completo de TMB/GET, plano alimentar completo, PDF e documentos oficiais continuam reservados para as tasks seguintes.
- Validacao confirmou `mvn test` com 276 testes, `pnpm typecheck`, `pnpm lint`, `pnpm build`, Docker Compose saudavel, API local com Karol demo e Browser em Verticais > Nutri Pro sem erros de console.
- TASK-NUTRI-002 concluida em modo autopilot multiagente release R10.
- Modulo backend `nutri` criado com arquitetura hexagonal, `ConsultarVisaoNutriProCommand`, UseCase/InputPort, OutputPort, service, adapter JDBC e controller fino em `/api/nutri-pro/visao`.
- A visao operacional do Nutri Pro agrega dados reais do tenant a partir do nucleo comum: pacientes NUTRI, agenda, servicos, documentos, precificacao e pacientes recentes, sem criar tabelas de plano alimentar fora de escopo.
- Web ganhou feature `nutri-pro` com tela operacional mobile-first dentro de Verticais > Nutri Pro, exibindo indicadores, acoes prioritarias e pacientes recentes no `/app`.
- A task preparou atalhos para gasto energetico, exames laboratoriais, plano alimentar, prontuario, avaliacao e documentos, mas esses fluxos permanecem para as tasks oficiais seguintes.
- Validacao confirmou `mvn test` com 274 testes, `pnpm typecheck`, `pnpm lint`, `pnpm build`, Docker Compose saudavel, backend/web locais ativos, endpoint `/api/nutri-pro/visao` com Karol demo e Browser sem erros de console.
- R10 foi reorganizada para incluir, antes da parte comercial, a implementação operacional completa do Nutri Pro e do Beauty Pro.
- R10 agora começa por `TASK-NUTRI-002` a `TASK-NUTRI-006`, cobrindo base operacional, prontuário/menu rápido, avaliação/gasto energético, plano alimentar e documentos/dashboard.
- R10 também inclui `TASK-BEAUTY-001` a `TASK-BEAUTY-005`, cobrindo base operacional, ficha/anamnese, protocolos/sessões/evolução, termos/produtos/dashboard e integração web com agenda/precificação.
- As tasks comerciais `TASK-1001` a `TASK-1005` permanecem na R10, mas ficam depois das verticais operacionais para que a apresentação pública reflita funcionalidades reais.
- TASK-R9-004 concluida em modo autopilot multiagente release R9.
- Ambiente demo local passou a ser populado por `DadosDemoLocalRunner`, restrito ao profile `local`, com carga idempotente e dados ficticios.
- Seed local cria empresas por vertical, usuarios demo, planos comerciais, assinaturas ativas, clientes/pacientes, agenda, procedimentos, custos, estoque, equipamentos, Spaces e 15 simulacoes de precificacao com 5 saudaveis, 5 em margem baixa e 5 em prejuizo.
- Login demo padronizado para `AtendePro@123`, incluindo super admin, Nutri Pro, Beauty Pro, Biomed Pro, Fisio Pro, Spaces e Estudante.
- Documentacao de demo local criada em `docs/product/demo-data.md` e logins adicionados ao `README.md` e ao runbook local.
- Validacao confirmou `mvn test` com Java 21 e 270 testes, `pnpm typecheck`, `pnpm lint`, `pnpm build`, Docker Compose saudavel, backend local `UP`, web `/app` HTTP 200, sete logins demo OK, dashboards/procedimentos/planos/simulacoes populados e Browser sem erros de console no simulador de precificacao.
- R9 concluida; proxima release recomendada e R10, embora R8 ainda tenha tasks futuras de portal/mobile pendentes para decisao posterior.
- TASK-R9-003 concluida em modo autopilot multiagente release R9.
- Textos visiveis do shell, operacao, verticais, precificacao, Admin SaaS/planos e login foram revisados para portugues brasileiro com acentuacao correta.
- Mensagens de validacao e erro exibidas ao usuario em planos e precificacao foram ajustadas para microcopy profissional.
- Busca por termos comuns sem acento passou a retornar apenas falsos positivos tecnicos ou textos ja acentuados.
- Validacao confirmou `pnpm lint`, `pnpm typecheck`, `pnpm build`, Docker Compose saudavel, backend local `UP`, web local `/app` HTTP 200 e Browser sem erros de console nas telas principais.
- TASK-R9-002 concluida em modo autopilot multiagente release R9.
- Menu Rapido Nutri Pro foi documentado oficialmente em `docs/product/verticais/nutri-pro-menu-rapido.md`, com acoes, fluxos, estados, UX responsiva e regras de Plano Estudante.
- Docs oficiais do Nutri Pro foram atualizados para incluir o menu rapido em requisitos, telas, fluxos, regras de negocio e backlog futuro `TASK-NUTRI-026`.
- Web ganhou uma previa responsiva do Menu Rapido Nutri Pro no detalhe da vertical Nutri Pro, destacando gastos energeticos, exames laboratoriais e plano alimentar sem criar backend nem prontuario real fora do escopo.
- Validacao confirmou `pnpm lint`, `pnpm typecheck`, `pnpm build`, Docker Compose saudavel, backend local `UP`, web local `/app` HTTP 200 e Browser com menu Nutri Pro sem erros de console.
- TASK-R9-001 concluida em modo autopilot multiagente release R9.
- Precificacao recebeu badges, bordas, icones e microcopy por status no historico: Saudavel, Margem baixa e Em prejuizo.
- A lista ganhou filtros rapidos `Todas`, `Saudaveis`, `Em alerta` e `Em prejuizo`, sem depender apenas de cor para indicar risco.
- O dashboard de precificacao passou a destacar `Simulacoes em alerta` com descricao contextual e a invalidar cache junto com o historico apos salvar simulacoes.
- Validacao confirmou `pnpm lint`, `pnpm typecheck`, `pnpm build`, Docker Compose saudavel, backend local `UP`, web local `/app` HTTP 200 e Browser com filtros/status sem erros de console.
- TASK-0905 concluida em modo autopilot multiagente release R9.
- Shell do AtendePro ganhou central de notificacoes internas no topo, com contador, alertas, avisos, eventos, filtro de nao lidas e acao de marcar como lida.
- A implementacao inicial usa estado local e dados internos de demonstracao, sem push notification, fila, websocket ou persistencia fora do escopo.
- Validacao confirmou `pnpm lint`, `pnpm typecheck`, `pnpm build`, Docker Compose saudavel, backend local `UP`, web local `/app` HTTP 200 e Browser com painel de notificacoes sem erros de console.
- TASK-0904 concluida em modo autopilot multiagente release R9.
- Admin SaaS ganhou subsecao `Roadmap` para pedidos de melhoria, votos locais, filtro por area, formulario de novo pedido e quadro por status.
- A experiencia inicial de feedback/roadmap foi implementada no frontend sem persistencia, sem voting real multiusuario e sem backend fora do escopo.
- Validacao confirmou `pnpm lint`, `pnpm typecheck`, `pnpm build`, Docker Compose saudavel, backend local `UP`, web local `/app` HTTP 200 e Browser registrando pedido sem erros de console.
- TASK-0903 concluida em modo autopilot multiagente release R9.
- Admin SaaS ganhou subsecao `Ajuda` com Central de Ajuda inicial contendo artigos, FAQ, tutoriais rapidos, busca e filtro por categoria.
- A Central de Ajuda nasceu como conteudo estatico de produto no frontend, sem persistencia, sem CMS e sem backend fora do escopo.
- Validacao confirmou `pnpm lint`, `pnpm typecheck`, `pnpm build`, Docker Compose saudavel, backend local `UP`, web local `/app` HTTP 200 e Browser com busca por `nutri` sem erros de console.
- TASK-0902 concluida em modo autopilot multiagente release R9.
- Painel Admin SaaS ganhou subsecao `Suporte` com caixa de entrada, busca, filtros por status/prioridade, detalhe do chamado, historico de mensagens e resposta do suporte.
- Backend ganhou triagem de chamados em `PATCH /api/suporte/chamados/{chamadoId}/triagem`, preservando DTOs, Command, UseCase/InputPort e service hexagonal.
- Validacao confirmou `mvn test` com 270 testes, `pnpm lint`, `pnpm typecheck`, `pnpm build`, backend local `UP`, web local `/app` HTTP 200 e painel Admin SaaS > Suporte sem erros de console.
- TASK-0901 concluida em modo autopilot multiagente release R9.
- Modulo backend `suporte` criado com arquitetura hexagonal para abertura, listagem, detalhamento e acompanhamento de chamados.
- Endpoints locais validados: `POST /api/suporte/chamados`, `GET /api/suporte/chamados`, `GET /api/suporte/chamados/{id}` e `POST /api/suporte/chamados/{id}/mensagens`.
- Liquibase aplicou `0029-create-chamados-suporte.yaml` criando chamados e mensagens de suporte com escopo por empresa/tenant.
- Permissao `chamados:gerenciar` adicionada aos perfis autorizados; `suporte:acessar` permanece reservado ao painel/admin de suporte.
- TASK-R9-001, TASK-R9-002 e TASK-R9-003 adicionadas oficialmente à R9 como refinamentos pendentes, sem implementação técnica nesta etapa.
- TASK-R9-004 adicionada oficialmente à R9 como task pendente para popular o ambiente local/demo com empresas, usuários, planos, pacientes/clientes, procedimentos, simulações e dados fictícios por vertical.
- A R9 foi renomeada no Harness para `R9 — Suporte, central de ajuda, comunicação e refinamentos de experiência`, alinhando as tasks de suporte, comunicação e refinamento visual.
- TASK-R9-004 deve criar apenas dados fictícios, restritos a ambiente local/demo, com documentação de logins demo e validação de que não há dados pessoais reais.
- TASK-R9-001 cobre destaque visual para simulações em alerta na Precificação.
- TASK-R9-002 cobre o menu rápido de ações principais do Nutri Pro, priorizando gastos energéticos, exames laboratoriais e plano alimentar.
- TASK-R9-003 cobre correção de acentuação e textos visíveis em português brasileiro.
- TASK-UX-001 concluida em modo autopilot multiagente release R8.
- `/app` deixou de ser uma pagina longa com navegacao por ancora e passou a usar `ShellAtendePro`, `MenuPrincipal`, `NavegacaoMobile`, `BarraSuperiorContextual` e `PainelConteudoAtivo`.
- O menu principal agora controla `secaoAtiva` e renderiza somente Operacao, Verticais, Precificacao, Busca global ou Admin SaaS no painel central.
- Verticais profissionais passaram a usar lista compacta com detalhe sob demanda e abas internas, evitando todos os detalhes abertos em sequencia.
- A validacao visual confirmou 320px, 375px, 430px, 768px, 1024px e desktop sem overflow horizontal, com bottom navigation no mobile e rail/sidebar em tablet/desktop.
- Validacao confirmou `corepack pnpm lint`, `corepack pnpm typecheck`, `corepack pnpm build`, `mvn test` em `backend` com 259 testes, Docker Compose saudavel, backend local `UP`, web local `/app` HTTP 200 e console do navegador sem erros.
- TASK-UX-001 criada como primeira task pendente da R8 para redesenhar shell, navegacao e experiencia responsiva do AtendePro, sem implementacao nesta etapa.
- R8 foi reposicionada como `Fundação de experiência profissional do SaaS`, mantendo portal/app/mobile como evolucoes posteriores da mesma release.
- A implementacao futura deve trocar navegacao por scroll/ancora por conteudo ativo em painel central, com shell responsivo, progressive disclosure, mobile/tablet/desktop e validacao visual nas larguras obrigatorias.
- TASK-0708 concluida em modo autopilot multiagente release R7.
- Odonto Pro adicionado ao catalogo como `PREPARADO_FUTURO`, com CRO, documentos odontologicos, plano de tratamento, evolucao clinica e termos.
- R7 concluida com TASK-NUTRI-001, TASK-AGD-001 e TASK-0701 a TASK-0708 registradas como concluidas; proxima release recomendada e R8.
- A task nao criou odontograma, prontuario odontologico persistido, regras regulatórias finais ou documentos oficiais especificos.
- TASK-0707 concluida em modo autopilot multiagente release R7.
- Farmacia Clinica adicionada ao catalogo como `PREPARADO_FUTURO`, com CRF, servicos clinicos, acompanhamento farmacoterapeutico, intervencoes e documentos.
- A task nao criou prescricao, integracoes externas, prontuario farmaceutico persistido ou regras clinicas finais.
- TASK-0706 concluida em modo autopilot multiagente release R7.
- Fono Pro adicionado ao catalogo como `PREPARADO_FUTURO`, com CREFONO, relatorios, laudos futuros, acompanhamento, metas terapeuticas e orientacoes.
- A task nao criou laudos oficiais persistidos nem protocolos clinicos finais; isso fica para evolucao propria da vertical.
- TASK-0705 concluida em modo autopilot multiagente release R7.
- Psico Pro adicionado ao catalogo como `PREPARADO_FUTURO`, com CRP, documentos psicologicos, evolucao, sigilo e controles de privacidade previstos.
- A task respeitou o escopo futuro: nao criou prontuario psicologico, regras regulatórias finais, videoconferencia ou documentos oficiais especificos.
- TASK-0704 concluida em modo autopilot multiagente release R7.
- Fisio Pro adicionado ao catalogo backend de verticais profissionais e ao tipo web, com CREFITO, avaliacao funcional, plano terapeutico, evolucao por sessao e relatorios.
- A task nao criou prontuario fisioterapeutico persistido nem escalas clinicas reais; isso fica para evolucao propria da vertical.
- TASK-0703 concluida em modo autopilot multiagente release R7.
- Biomed Pro adicionado ao catalogo backend de verticais profissionais e ao tipo web, com CRBM, habilitacoes, rastreabilidade, produtos/lotes e documentos biomedicos.
- A task nao criou trilha persistida de rastreabilidade nem storage de evidencias; esses fluxos ficam para evolucao propria da vertical.
- TASK-0702 concluida em modo autopilot multiagente release R7.
- Beauty Pro adicionado ao catalogo backend de verticais profissionais e ao tipo web da feature `verticais`.
- Escopo entregue como base operacional de protocolos, fotos de evolucao, termos, pacotes, agenda e salao, sem storage de imagens, automacoes ou CRUD profundo nesta task.
- TASK-0701 concluida em modo autopilot multiagente release R7.
- Modulo backend `vertical` criado com arquitetura hexagonal, catalogo inicial do Nutri Pro, permissionamento `verticais:acessar` e endpoints `/api/verticais-profissionais`.
- Painel web `/app` ganhou secao mobile-first de verticais profissionais, com busca e cards baseados no catalogo da API.
- A task entregou base operacional do Nutri Pro sem criar CRUD profundo de plano alimentar, banco de alimentos, PDF ou app mobile; esses pontos seguem no backlog `TASK-NUTRI-002` em diante.
- Validacao confirmou `mvn test` com 252 testes, `pnpm lint`, `pnpm typecheck`, `pnpm build`, Docker Compose saudavel, backend local `UP`, endpoint de verticais com `NUTRI_PRO` e web `/app` HTTP 200.
- TASK-AGD-001 concluida como task documental da R7, sem implementacao tecnica.
- Especificacao oficial do modulo Agenda criada em `docs/product/modulos/`, cobrindo visao, regras de negocio, fluxos, telas/UX e backlog futuro.
- Agenda foi posicionada como modulo comum e transversal, desacoplado de profissao especifica, para apoiar Nutri Pro, Beauty Pro, Biomed Pro, Fisio Pro, Spaces, terapias, saloes e atendimento domiciliar.
- R3 permanece concluida com a agenda base ja implementada; a TASK-AGD-001 documenta a evolucao profissional da agenda para as proximas fases.
- Proxima task recomendada permanece `TASK-0701 — Nutri Pro`.
- TASK-NUTRI-001 concluida como task documental da R7, sem implementacao tecnica.
- Especificacao oficial do Nutri Pro criada em `docs/product/verticais/`, cobrindo visao, requisitos, fluxos, telas, regras de negocio e backlog detalhado.
- Referencias visuais foram registradas apenas como inspiracao funcional/UX; ficou proibido copiar layout, marca, textos, identidade visual ou design de terceiros.
- Backlog futuro do Nutri Pro foi organizado em `TASK-NUTRI-002` a `TASK-NUTRI-025`, mas essas tasks ainda precisam ser promovidas para arquivos individuais antes de execucao.
- Proxima task recomendada permanece `TASK-0701 — Nutri Pro`.
- TASK-0607 concluida em modo autopilot multiagente release R6.
- Historico e versionamento de documentos profissionais criados com snapshots de antes/depois em `documentos_profissionais_historico`.
- A substituicao usa `/api/documentos-profissionais/{documentoId}/substituicoes`, incrementa `versao` e registra motivo, usuario quando houver contexto e dados anteriores/novos.
- O cancelamento usa `/api/documentos-profissionais/{documentoId}/cancelamento`, incrementa `versao`, muda status para `CANCELADO`, desativa `ativo` e `validacaoPublicaAtiva`, e registra auditoria.
- O historico privado fica em `/api/documentos-profissionais/{documentoId}/historico`, filtrado por tenant via documento carregado e sem expor persistencia.
- Validacao confirmou `mvn test` com 248 testes, Docker Compose saudavel, backend local `UP`, substituicao real, cancelamento real, historico com 2 eventos e validacao publica indisponivel para documento cancelado.
- R6 concluida; proxima release recomendada e R7.
- TASK-0606 concluida em modo autopilot multiagente release R6.
- Modelos gerais de documentos profissionais criados em `documentos_modelos_profissionais`, com seeds globais para declaracao, relatorio, termo, orientacao e recibo.
- API privada `/api/documentos-profissionais/modelos` lista e detalha modelos globais/tenant-scoped, e `/api/documentos-profissionais/modelos/{modeloId}/documentos` cria documento profissional a partir do modelo.
- A task nao criou edicao, cancelamento, versionamento ou auditoria de modelos/documentos; esses fluxos permanecem reservados para TASK-0607.
- Validacao confirmou `mvn test` com 238 testes, Docker Compose saudavel, backend local `UP`, listagem de 5 modelos e criacao real de documento a partir de modelo.
- TASK-0605 concluida em modo autopilot multiagente release R6.
- A geracao de PDF profissional agora consulta `CarregarMarcaDaguaAcademicaPlanoPort` para empresas com assinatura ativa em plano estudante.
- O adapter JDBC aplica a regra com `assinaturas` ativas e `planos.estudante=true`, reutilizando a marca d'agua academica configurada no plano sem alterar regras de assinatura.
- O adapter PDFBox aplica a marca d'agua academica no documento e mantem o conteudo normal do PDF isolado por porta de saida.
- Validacao confirmou `mvn test` com 230 testes, Docker Compose saudavel, backend local `UP` e PDF real para empresa em Plano Estudante com assinatura ativa.
- TASK-0604 concluida em modo autopilot multiagente release R6.
- Documentos profissionais receberam `codigoValidacao` opaco e `validacaoPublicaAtiva`, com caminho de validacao retornado no response privado para uso como payload de QR.
- Endpoint publico `/api/documentos-profissionais/validacao/{codigoValidacao}` retorna apenas dados limitados: validade, titulo, tipo, status, profissional, versao e data; nao expoe conteudo, cliente/paciente ou empresa.
- O PDF inicial passou a exibir o caminho de validacao publica como texto, sem antecipar imagem QR ou dependencia externa.
- Validacao confirmou `mvn test` com 229 testes, Docker Compose saudavel, backend local `UP` e chamada publica sem Authorization sem vazamento de campos sensiveis.
- TASK-0603 concluida em modo autopilot multiagente release R6.
- Geracao de PDF de documentos profissionais criada em `/api/documentos-profissionais/{documentoId}/pdf`, com `carimboId` opcional para compor dados do carimbo profissional.
- PDFBox ficou isolado em adapter de saida `PdfBoxDocumentoProfissionalAdapter`, por porta `GerarPdfDocumentoProfissionalPort`; o controller apenas retorna bytes `application/pdf`.
- O PDF inicial inclui metadados do documento, conteudo, profissional e carimbo textual quando informado; QR, marca d'agua e modelos permanecem para as tasks oficiais seguintes.
- Validacao confirmou `mvn test` com 225 testes, Docker Compose saudavel, backend local `UP` e PDF real com assinatura `%PDF`.
- TASK-0602 concluida em modo autopilot multiagente release R6.
- Carimbo profissional criado dentro do modulo `documento`, com dominio `CarimboProfissional`, enum `ConselhoProfissional`, Command/Result, UseCases, OutputPorts, adapter JDBC e controller fino em `/api/documentos-profissionais/carimbos`.
- A base do carimbo registra profissional, conselho, UF, numero de registro, assinatura textual e clinica, sem antecipar upload de imagem, storage externo ou geracao de PDF.
- Validacao confirmou `mvn test` com 220 testes, Docker Compose saudavel, backend local `UP` e fluxo API real de criar/listar/detalhar carimbo profissional.
- TASK-0601 concluida em modo autopilot multiagente release R6.
- Modulo `documento` criado no backend com dominio `DocumentoProfissional`, tipos, status, Command/Result, UseCases, OutputPorts, adapter JDBC e controller fino em `/api/documentos-profissionais`.
- Documentos profissionais sao tenant-scoped por `empresa_id`, podem vincular opcionalmente `cliente_paciente_id`, nascem com `versao=1`, `ativo=true` e status inicial `RASCUNHO` quando nao informado.
- Permissao `GERENCIAR_DOCUMENTOS` adicionada aos perfis operacionais da empresa para proteger criacao, detalhe e listagem.
- Validacao confirmou `mvn test` com 214 testes, Docker Compose saudavel, backend local `UP` e fluxo API real de criar/listar/detalhar documento profissional.
- TASK-0507 concluida em modo autopilot multiagente release R5.
- Indicadores de sublocacao criados em `/api/spaces/indicadores/sublocacao`, agregando recursos, pacotes ativos, ocupacoes por status, horas ocupadas no mes, receita fixa prevista e taxa de ocupacao estimada.
- Relatorio PDF de sublocacao criado em `/api/spaces/relatorios/sublocacao.pdf`, gerado por adapter PDFBox isolado por porta de saida.
- A taxa de ocupacao mensal inicial usa capacidade base de 176 horas por recurso ativo no mes; regras comerciais avancadas permanecem para evolucao futura.
- Validacao confirmou `mvn test` com 206 testes, Docker Compose saudavel, endpoint de indicadores real e PDF com assinatura `%PDF`.
- R5 concluida; proxima release recomendada e R6.
- TASK-0506 concluida em modo autopilot multiagente release R5.
- Agenda de ocupacao Spaces criada em `spaces_ocupacoes`, com status `RESERVADA`, `CONFIRMADA` e `CANCELADA`.
- API `/api/spaces/ocupacoes` permite agendar, detalhar e listar ocupacoes por empresa, recurso, periodo e status; `/api/spaces/ocupacoes/disponibilidade` verifica disponibilidade do recurso.
- Ocupacoes `RESERVADA` e `CONFIRMADA` bloqueiam sobreposicao de horario para o mesmo recurso; pacote opcional e validado contra tenant e recurso vinculado quando existir.
- Validacao confirmou `mvn test` com 203 testes, Docker Compose saudavel, criacao/listagem real de ocupacao e conflito `SPACES_OCUPACAO_CONFLITO` com HTTP 422.
- TASK-0505 concluida em modo autopilot multiagente release R5.
- Simulacao de parceiro criada em `/api/spaces/simulacoes/parceiro`, usando pacote de sublocacao existente para estimar receita bruta, custo fixo, custo percentual, custos operacionais, lucro e margem.
- Status inicial da simulacao: `SAUDAVEL`, `MARGEM_BAIXA` ou `PREJUIZO`; o calculo nao persiste historico nem agenda ocupacao, mantendo esses pontos para TASK-0506/TASK-0507.
- Validacao confirmou `mvn test` com 196 testes usando Java 21, Docker Compose saudavel e API local retornando `lucroEstimadoParceiro=8500.0` e `status=SAUDAVEL`.
- TASK-0504 concluida em modo autopilot multiagente release R5.
- Pacotes de sublocacao persistidos em `spaces_pacotes_sublocacao`, vinculados opcionalmente a recursos Spaces e protegidos por tenant/permissao.
- API `/api/spaces/pacotes` permite cadastrar, detalhar e listar pacotes por busca, recurso, tipo e ativo.
- Tipos iniciais: `HORA`, `TURNO`, `DIARIA`, `MENSAL` e `FIXO_PERCENTUAL`; simulacao de lucro do parceiro fica para TASK-0505.
- Validacao confirmou `mvn test` com 191 testes, Docker Compose saudavel e fluxo API real de criar/detalhar/listar pacote.
- TASK-0503 concluida em modo autopilot multiagente release R5.
- Calculo de custo por hora criado em `/api/spaces/calculos/custo-hora`, rateando custo fixo mensal por dias disponiveis no mes e horas disponiveis por dia.
- O calculo pode vincular um recurso Spaces para validar tenant e enriquecer o resultado com nome/tipo, mas nao persiste custos nem cria pacotes.
- Validacao confirmou `mvn test` com 183 testes, Docker Compose saudavel e API local retornando `horasDisponiveisMes=120.00` e `custoHora=20.00`.
- TASK-0502 concluida em modo autopilot multiagente release R5.
- Cadastro de recursos Spaces criado em `spaces_recursos`, tenant-scoped por `empresa_id`, com tipos `SALA`, `CADEIRA`, `CABINE` e `EQUIPAMENTO`.
- API `/api/spaces/recursos` permite cadastrar, detalhar e listar recursos com busca, filtro por tipo e ativo, sem expor persistencia.
- A TASK-0502 nao calcula custo por hora, pacotes, simulacao, agenda de ocupacao ou relatorios; esses pontos seguem reservados para tasks posteriores da R5.
- Validacao confirmou `mvn test` com 180 testes, Docker Compose saudavel e fluxo API real de criar/detalhar/listar recurso Spaces.
- TASK-0501 concluida em modo autopilot multiagente release R5.
- Modulo `spaces` iniciado no backend com endpoint `/api/spaces/status`, UseCase, Result, service e controller fino.
- Permissao `GERENCIAR_SPACES` adicionada aos perfis operacionais para proteger a base de sublocacao.
- Tipos base de recurso definidos como `SALA`, `CADEIRA`, `CABINE` e `EQUIPAMENTO`; CRUD e persistencia ficam reservados para TASK-0502.
- Validacao confirmou `mvn test` com 175 testes, Docker Compose saudavel e API local de status do Spaces.
- TASK-0410 concluida em modo autopilot multiagente release R4.
- Dados demo realistas adicionados por Liquibase em `0020-insert-dados-demo-precificacao.yaml`, com empresa demo multiárea, 10 serviços/procedimentos e 10 simulações.
- A seed cobre NUTRI, BEAUTY, BIOMED, FISIO e SPACES, com status `SAUDAVEL`, `MARGEM_BAIXA` e `PREJUIZO` para alimentar historico e dashboard.
- Validacao confirmou `mvn test` com 171 testes, Docker Compose saudavel, migration local aplicada, banco com 5 areas demo, API real com 10 servicos e 10 simulacoes, e Browser em `/app` sem novos erros.
- R4 concluida; proxima release recomendada e R5.
- TASK-0409 concluida em modo autopilot multiagente release R4.
- Dashboard de precificacao criado em `/api/precificacao/dashboard`, tenant-scoped, com UseCase, OutputPort, adapter JDBC e Responses dedicados.
- As metricas usam `precificacao_simulacoes`: total de simulacoes, preco recomendado medio, lucro medio, margem media, simulacoes saudaveis, simulacoes em alerta, distribuicao por status e simulacoes recentes.
- Web `features/precificacao` ganhou dashboard mobile-first com cards e graficos Recharts no painel `/app`, mantendo client dedicado e pagina fina.
- Validacao confirmou `mvn test` com 171 testes, `pnpm lint`, `pnpm typecheck`, `pnpm build`, Docker Compose saudavel, API local do dashboard e Browser em `/app` com 2 graficos renderizados.
- TASK-0408 concluida em modo autopilot multiagente release R4.
- Relatorio PDF real de precificacao criado com PDFBox no backend, via UseCase `GerarRelatorioPrecificacaoUseCase`, OutputPort dedicado e adapter isolado de PDF.
- Endpoint `/api/precificacao/simulacoes/{simulacaoId}/relatorio.pdf` retorna `application/pdf` tenant-scoped, com arquivo inline e composicao de custos da simulacao salva.
- Web `features/precificacao` ganhou botao de relatorio nas simulacoes salvas, baixando o PDF com Bearer JWT sem chamada direta na pagina.
- Validacao confirmou `mvn test` com 170 testes, `pnpm lint`, `pnpm typecheck`, `pnpm build`, Docker Compose saudavel, PDF real com assinatura `%PDF` e Browser em `/app` com botoes de relatorio.
- TASK-0407 concluida em modo autopilot multiagente release R4.
- Historico de simulacoes de precificacao persistido em `precificacao_simulacoes`, com migration Liquibase, dominio `SimulacaoPrecificacao`, Command/Result, UseCases, OutputPorts e adapter JDBC.
- API `/api/precificacao/simulacoes` permite salvar, listar, buscar e editar simulacoes tenant-scoped sem expor persistencia.
- Web `features/precificacao` passou a salvar, editar, buscar e paginar simulacoes salvas, mantendo simulador e resultado no painel `/app`.
- Validacao confirmou `mvn test` com 168 testes, `pnpm lint`, `pnpm typecheck`, `pnpm build`, Docker Compose saudavel, API real de criar/listar/editar simulacao e Browser em `/app`.
- TASK-0406 concluida em modo autopilot multiagente release R4.
- Feature web `features/precificacao` criada com client dedicado, schema Zod e tela mobile-first de simulador no painel `/app`.
- O simulador chama `/api/precificacao/calculos/preco-recomendado` e `/api/precificacao/calculos/margem-lucro`, exibindo custo real, preco minimo, preco recomendado, margem real, lucro estimado e alertas.
- Validacao web confirmou `pnpm lint`, `pnpm typecheck`, `pnpm build` e Browser em `/app` com simulacao real (`custo=R$ 275,00`, `recomendado=R$ 392,86`).
- TASK-0405 concluida em modo autopilot multiagente release R4.
- Analise de margem e lucro criada em `/api/precificacao/calculos/margem-lucro`, recebendo preco de venda e retornando lucro estimado, margem real percentual, status e alertas.
- Alertas iniciais: preco abaixo do minimo e critico; ponto de equilibrio e atencao; margem positiva abaixo de 20% e atencao.
- Validacao local confirmou `lucroEstimado=32.00`, `margemRealPercentual=16.00`, `status=MARGEM_BAIXA`; `mvn test` passou com 166 testes.
- TASK-0404 concluida em modo autopilot multiagente release R4.
- Preco recomendado criado em `/api/precificacao/calculos/preco-recomendado`, calculado por margem desejada sobre o preco de venda.
- Formula adotada: `precoRecomendado = custoTotal / (1 - margemDesejadaPercentual / 100)`, com arredondamento para cima em centavos para preservar a margem alvo.
- Validacao local confirmou `custoTotal=168.00`, `margemDesejadaPercentual=30.00` e `precoRecomendado=240.00`; `mvn test` passou com 161 testes.
- TASK-0403 concluida em modo autopilot multiagente release R4.
- Preco minimo criado em `/api/precificacao/calculos/preco-minimo` como ponto de equilibrio igual ao custo real total.
- O resultado retorna custo total, preco minimo e composicao de custos sem calcular margem desejada, preco recomendado, lucro ou alertas.
- Validacao local confirmou `custoTotal=168.00`, `precoMinimo=168.00` e `mvn test` com 158 testes.
- TASK-0402 concluida em modo autopilot multiagente release R4.
- Calculadora de custo real criada em `/api/precificacao/calculos/custo-real`, usando insumos, sala por hora, tempo profissional por hora, deslocamento, alimentacao e taxas.
- Custos de sala e tempo profissional sao rateados pela duracao em minutos; quando um servico/procedimento ativo e informado, sua duracao pode preencher a duracao do calculo.
- A calculadora retorna composicao detalhada e itens categorizados, sem calcular preco minimo, preco recomendado, margem ou persistir historico.
- Validacao local confirmou `custoSala=90.00`, `custoTempoProfissional=180.00`, `custoTotal=365.00` e `mvn test` com 155 testes.
- TASK-0401 concluida em modo autopilot multiagente release R4.
- Modulo `precificacao` criado no backend com dominio de calculo base, itens de custo categorizados, Command/Result, UseCase, OutputPort, service e controller fino.
- API `/api/precificacao/calculos/base` calcula custo total por itens informados, opcionalmente enriquecendo a simulacao com servico/procedimento ativo existente via adapter JDBC.
- A TASK-0401 nao persiste historico, nao calcula preco minimo, preco recomendado, margem ou lucro; esses pontos permanecem reservados para as tasks seguintes da R4.
- Permissao `GERENCIAR_PRECIFICACAO` adicionada aos perfis operacionais da empresa.
- Validacao local confirmou Docker Compose saudavel, endpoint real de precificacao com `custoTotal=90.00` e `mvn test` com 150 testes.
- TASK-0310 concluida em modo autopilot multiagente release R3.
- `/app` recebeu shell operacional responsivo, sidebar desktop, seletor de empresa para super admin, cards de indicadores, alertas operacionais, busca global e manutencao do CRUD Admin SaaS.
- A UX usa clients por feature em `features/operacional/api`, TanStack Query e dados reais de `/api/dashboard/empresa`, `/api/busca/global` e `/api/empresas`.
- Warning de ref nos campos do CRUD de planos foi corrigido registrando inputs diretamente no React Hook Form.
- Validacao web confirmou `pnpm lint`, `pnpm typecheck`, `pnpm build` e Browser em `/app` com dados reais e console sem warnings novos.
- R3 concluida; proxima release recomendada e R4.
- TASK-0309 concluida em modo autopilot multiagente release R3.
- Modulo `busca` criado no backend com endpoint `/api/busca/global`, UseCase, Result, OutputPort, adapter JDBC e controller fino.
- A busca global consulta clientes/pacientes, agenda, servicos, custos, estoque e equipamentos, com filtros por empresa, termo, categoria e status.
- Status `ATIVO`/`INATIVO` filtra cadastros operacionais; status proprio filtra agenda.
- Validacao local confirmou busca real por equipamento e estoque; `mvn test` passou com 143 testes.
- TASK-0308 concluida em modo autopilot multiagente release R3.
- Modulo `dashboard` criado no backend para `/api/dashboard/empresa`, com UseCase, Result, OutputPort, adapter JDBC e controller fino.
- Indicadores iniciais usam dados reais de clientes, agenda, servicos, estoque, equipamentos e custos operacionais ja existentes.
- Metricas financeiras avancadas, precificacao e relatorios permanecem reservados para R4.
- Validacao local confirmou consulta real do dashboard da empresa e `mvn test` com 141 testes.
- TASK-0307 concluida em modo autopilot multiagente release R3.
- Modulo `equipamento` criado no backend com dominio `Equipamento`, Command/Result, UseCases, OutputPorts, adapter JDBC e controller fino.
- API `/api/equipamentos` permite cadastrar, detalhar e listar equipamentos por empresa, busca, categoria, ativo e proxima manutencao limite.
- A base registra valor de aquisicao, data de aquisicao, vida util em meses e dados simples da proxima manutencao, sem historico ou recorrencia automatica.
- Validacao local confirmou migration `equipamentos`, criacao/listagem real e `mvn test` com 139 testes.
- TASK-0306 concluida em modo autopilot multiagente release R3.
- Modulo `estoque` criado no backend com dominio `ProdutoEstoque`, Command/Result, UseCases, OutputPorts, adapter JDBC e controller fino.
- API `/api/estoque/produtos` permite cadastrar, detalhar e listar produtos por empresa, busca, categoria, ativo e validade limite.
- A base de estoque registra lote, validade, unidade, quantidade atual, custo unitario e estoque minimo, sem antecipar movimentacoes complexas de estoque.
- Validacao local confirmou migration `estoque_produtos`, criacao/listagem real e `mvn test` com 134 testes.
- TASK-0305 concluida em modo autopilot multiagente release R3.
- Modulo `custo` recebeu custos de alimentacao e transporte em `/api/custos/alimentacao-transporte`, com tipo, periodicidade, profissional opcional e valor em `BigDecimal`.
- A modelagem separa custos pessoais/profissionais dos custos gerais, mantendo filtros por empresa, tipo, profissional e ativo.
- Validacao local confirmou migration `custos_alimentacao_transporte`, criacao/listagem real e `mvn test` com 129 testes.
- TASK-0304 concluida em modo autopilot multiagente release R3.
- Modulo `custo` iniciado com custos gerais fixos, variaveis e eventuais, usando `CustoGeral`, `TipoCustoGeral`, Command/Result, UseCases, OutputPorts, adapter JDBC e controller fino.
- API `/api/custos/gerais` permite cadastrar, detalhar e listar custos por empresa, busca, tipo, categoria e ativo.
- Alimentacao e transporte permaneceram fora do escopo e ficam para TASK-0305.
- Validacao local confirmou migration `custos_gerais`, criacao/listagem real e `mvn test` com 125 testes.
- TASK-0303 concluida em modo autopilot multiagente release R3.
- Modulo `servico` criado no backend com dominio `ServicoProcedimento`, Command/Result, UseCases, OutputPorts, adapter JDBC e controller fino.
- API `/api/servicos-procedimentos` permite cadastrar, detalhar e listar servicos por empresa, busca, area e ativo.
- O cadastro de servicos usa `BigDecimal` para preco base e duracao em minutos, sem antecipar calculos avancados de precificacao da R4.
- Validacao local confirmou migration `servicos_procedimentos`, criacao/listagem real e `mvn test` com 120 testes.
- TASK-0302 concluida em modo autopilot multiagente release R3.
- Modulo `agenda` criado no backend com dominio `CompromissoAgenda`, status, tipo, Command/Result, UseCases, OutputPorts, adapter JDBC e controller fino.
- API `/api/agenda/compromissos` permite agendar, detalhar e listar compromissos por empresa, periodo, profissional, sala e status.
- A regra inicial impede conflito de horario para mesmo profissional ou mesma sala dentro da empresa, ignorando compromissos cancelados.
- Validacao local confirmou migration `agenda_compromissos`, criacao/listagem real e erro `AGENDA_CONFLITO_HORARIO`; `mvn test` passou com 115 testes.
- TASK-0301 concluida em modo autopilot multiagente release R3.
- Modulo `cliente` criado no backend com dominio `ClientePaciente`, areas multiárea, Command/Result, UseCases, OutputPorts, adapter JDBC e controller fino.
- API tenant-scoped `/api/clientes-pacientes` permite cadastrar, detalhar e listar clientes/pacientes por empresa, busca, area e ativo sem expor persistencia.
- Permissao `GERENCIAR_CLIENTES` adicionada para perfis operacionais da empresa.
- Validacao local confirmou migration `clientes_pacientes`, criacao e listagem com Bearer JWT real; `mvn test` passou com 109 testes.
- TASK-0210 concluida em modo autopilot multiagente release R2.
- Dashboard de vendas Admin SaaS criado em `/api/admin-saas/dashboard/vendas`, com UseCase, Result, OutputPort, adapter JDBC e Response sem exposicao de persistencia.
- Metricas de vendas usam dados reais de `assinaturas`, `assinatura_trials` e `planos`: MRR ativo, conversao de trials, churn e planos vendidos.
- O dashboard Admin SaaS geral passou a usar MRR ativo e trials ativos reais quando as tabelas da R2 existem.
- Validacao local confirmou health `UP`, login do super admin, consulta real de `/api/admin-saas/dashboard/vendas`, Docker Compose saudavel e `mvn test` com 102 testes.
- R2 concluida; proxima release recomendada e R3.
- TASK-0209 concluida em modo autopilot multiagente release R2.
- Tela web Admin de planos criada em `features/admin-planos`, usando client dedicado, React Query, formulario validado por Zod e arquitetura por feature.
- `/app` passou a exibir o CRUD de planos com busca, paginacao, estados de carregamento/vazio, criacao, edicao e alternancia de ativo sem chamada direta de API na pagina.
- Validacao local confirmou `/app` com 11 planos, formulario funcional, `pnpm lint`, `pnpm typecheck`, `pnpm build` e console sem warnings novos apos reload.
- TASK-0208 concluida em modo autopilot multiagente release R2.
- Assinaturas pagas criadas no modulo `assinatura`, com status `ATIVA`, `BLOQUEADA` e `CANCELADA`.
- API Admin SaaS `/api/admin-saas/assinaturas` permite criar, listar, consultar, alterar plano, bloquear, desbloquear e cancelar.
- Validacao local confirmou criacao de assinatura, upgrade/downgrade por troca de plano, bloqueio, desbloqueio, cancelamento e listagem por status.
- TASK-0207 concluida em modo autopilot multiagente release R2.
- Modulo `assinatura` iniciado com trial de 30 dias, status `ATIVO`, `EXPIRADO`, `CONVERTIDO` e `CANCELADO`.
- Trial Admin SaaS criado em `/api/admin-saas/trials`, com iniciar, listar, consultar e converter trial.
- Persistencia `assinatura_trials` criada com vinculo a empresa e plano; conversao muda o status para `CONVERTIDO`, deixando assinatura paga completa para TASK-0208.
- Validacao local confirmou inicio de trial, vencimento de 30 dias, listagem ativa e conversao.
- TASK-0206 concluida em modo autopilot multiagente release R2.
- Plano Estudante ganhou regras explicitas de dominio: limites maximos 1 usuario, 30 clientes e 1 profissional.
- `planos` recebeu os campos `estudante` e `marca_dagua_academica`; a API Admin SaaS retorna esses dados para aplicacao futura da marca d'agua.
- Validacao local confirmou `ESTUDANTE` com marca d'agua academica e limites 1/30/1.
- TASK-0205 concluida em modo autopilot multiagente release R2.
- Catalogo `PlanoPadrao` criado com Estudante, Start, Care, Nutri Pro, Beauty Pro, Biomed Pro, Fisio Pro, Business, Spaces e Premium.
- Liquibase passou a inserir os 10 planos padrao e seus modulos em `planos` e `plano_modulos`, com `on conflict` para idempotencia local.
- Validacao local confirmou 10 planos ativos pela API Admin SaaS e modulos do `NUTRI_PRO`.
- TASK-0204 concluida em modo autopilot multiagente release R2.
- Modulo `plano` criado no backend com entidade `PlanoAssinatura`, enum `ModuloPlano`, Commands, Results, UseCases, OutputPorts, adapter JDBC e controller Admin SaaS.
- Liquibase criou `planos` e `plano_modulos`; o endpoint `/api/admin-saas/planos` permite criar, listar, detalhar e atualizar planos sem expor persistencia.
- Validacao local confirmou migration real e fluxo de criar/listar/detalhar/atualizar plano com Bearer JWT.
- TASK-0203 concluida em modo autopilot multiagente release R2.
- Gestao Admin SaaS de empresas criada em `/api/admin-saas/empresas`, com listar, detalhar, alterar bloqueio e observar empresa.
- Bloqueio administrativo altera o campo `ativo` de `empresas` e a observacao operacional informa status `ATIVA`/`BLOQUEADA` e usuarios vinculados reais.
- Validacao local confirmou listagem, detalhe, bloqueio, observacao e restauracao de empresa via Bearer JWT real.
- TASK-0202 concluida em modo autopilot multiagente release R2.
- Dashboard Admin SaaS criado no backend em `/api/admin-saas/dashboard`, com UseCase, Result, porta de saida, adapter JDBC e Response.
- Metricas de empresas ativas/bloqueadas usam a tabela real `empresas`; MRR, trials e chamados permanecem zerados ate os modulos oficiais existirem nas proximas tasks.
- Validacao local confirmou login real do super admin e consulta do dashboard com Bearer JWT.
- TASK-0201 concluida em modo autopilot multiagente release R2.
- Modulo Admin SaaS criado no backend com UseCase, Result, Service, Controller e Response para `/api/admin-saas/status`.
- Permissao `ACESSAR_ADMIN_SAAS` adicionada aos perfis globais `SUPER_ADMIN` e `SUPORTE`.
- Validacao local confirmou status do Admin SaaS com Bearer JWT real do super admin.
- TASK-0112 concluida em modo autopilot multiagente release R1.
- Web agora possui rota publica `/login`, rota protegida `/app` e redirecionamento raiz para o painel protegido.
- `RotaProtegida` valida sessao no cliente e redireciona para `/login?redirectTo=...`; `RotaPublica` envia usuario autenticado para `/app`.
- Validacao local confirmou redirecionamento sem sessao, login demo retornando para `/app` e logout voltando para `/login`.
- R1 concluida; proxima release recomendada e R2.
- TASK-0111 concluida em modo autopilot multiagente release R1.
- Tela de login web criada como feature `auth`, com schema Zod, formulario validado, botao demo e pagina raiz fina.
- Sessao autenticada e armazenada em `sessionStorage` quando disponivel, com fallback resiliente para ambientes que bloqueiam storage.
- CORS backend configurado para `/api/**`, usando `app.cors.allowed-origins`, para permitir login web local.
- Validacao local confirmou login demo real no navegador, sessao ativa, lint/typecheck/build web e testes backend.
- TASK-0110 concluida em modo autopilot multiagente release R1.
- Perfis de acesso agora mapeiam permissoes base e authorities, publicadas no JWT e na resposta de login.
- `PermissaoAcessoService` valida permissoes quando ha contexto de tenant; chamadas sem contexto continuam permitidas nesta fase local/bootstrap ate a protecao de rotas.
- Validacao local confirmou admin tenant com authority administrativa, sem `empresa:cadastrar`, recebendo 403 ao tentar criar outra empresa.
- TASK-0109 concluida em modo autopilot multiagente release R1.
- Isolamento por tenant criado com `TenantAccessService`, validando acesso a empresa do contexto e bloqueando operacoes globais para perfis restritos.
- Endpoints de empresa agora retornam apenas a empresa do tenant restrito e negam acesso a outro tenant com `TENANT_ACESSO_NEGADO` HTTP 403.
- Validacao local confirmou admin de uma empresa acessando a propria empresa com 200 e outra empresa com 403.
- TASK-0108 concluida em modo autopilot multiagente release R1.
- Contexto de tenant criado com `TenantContextHolder` por request e filtro que resolve `empresaId` por JWT ou header `X-Empresa-Id`.
- JWT de usuario tenant agora carrega claim `empresaId`; contexto e limpo ao final da request.
- Validacao local confirmou chamada com Bearer JWT real passando pelo filtro.
- TASK-0107 concluida em modo autopilot multiagente release R1.
- Usuarios de autenticacao agora aceitam `empresaId` opcional; super admin SaaS permanece sem tenant e admin de empresa usa `EMPRESA_ADMIN`.
- Cadastro de administrador da empresa criado em `/api/empresas/{empresaId}/usuarios/admin`, com email unico e senha forte.
- Validacao local confirmou migration `empresa_id`, admin vinculado e login retornando `empresaId`.
- TASK-0106 concluida em modo autopilot multiagente release R1.
- Modulo Empresa/Tenant criado com dominio, Command/Result, UseCases, portas, adapter JDBC e API `/api/empresas`.
- Base de isolamento definida com `empresas.id` como identificador de tenant para vinculacoes futuras.
- Validacao local confirmou migration `empresas`, cadastro, busca por id e listagem paginada.
- TASK-0105 concluida em modo autopilot multiagente release R1.
- Recuperacao de senha criada com token aleatorio, hash SHA-256 persistido em `auth_password_reset_tokens`, expiracao curta, uso unico e resposta generica.
- Token de recuperacao so e exposto por configuracao local para teste sem provedor externo.
- Validacao local confirmou `/api/auth/password/forgot`, `/api/auth/password/reset`, login posterior e token marcado como utilizado no Postgres.
- TASK-0104 concluida em modo autopilot multiagente release R1.
- Refresh token criado com valor aleatorio, hash SHA-256 persistido em `auth_refresh_tokens`, expiracao configuravel e rotacao com revogacao do token anterior.
- Validacao local confirmou login, `/api/auth/refresh`, migration Liquibase e 1 token revogado apos rotacao.
- TASK-0103 concluida em modo autopilot multiagente release R1.
- Login backend criado em `/api/auth/login` com Controller fino, Request/Response, UseCase, Command/Result, portas e adapter JWT.
- Escopo da TASK-0103 limitado a access token; refresh token permanece para TASK-0104.
- TASK-0102 concluida em modo autopilot multiagente release R1.
- Usuario bootstrap local criado por configuracao `app.bootstrap.admin`, com senha forte, hash BCrypt e persistencia JDBC em `auth_usuarios`.
- Validacao local confirmou Liquibase, healthcheck e usuario `admin@atendepro.local` no Postgres Docker.
- TASK-0101 concluida em modo autopilot multiagente release R1.
- Modulo Auth iniciado com estrutura hexagonal: dominio, commands/results e portas de autenticacao.
- R0 concluida em modo autopilot release.
- TASK-0012 concluida em modo autopilot release R0.
- API client web criado em `web/lib/api` com base URL, interceptors, tratamento de erros e metodos HTTP.
- TASK-0011 concluida em modo autopilot release R0.
- Padrao de testes backend criado com JUnit 5, Mockito via Spring Boot Test, Testcontainers PostgreSQL e smoke tests.
- TASK-0010 concluida em modo autopilot release R0.
- Padrao global de erros criado com `BusinessException`, `ValidationException`, `GlobalExceptionHandler` e DTOs de erro.
- TASK-0009 concluida em modo autopilot release R0.
- Shared kernel backend criado com `Money`, `Percentual`, `BaseId`, `Periodo`, `Paginacao` e `ResultadoPaginado`, com testes unitarios.
- TASK-0008 concluida em modo autopilot release R0.
- OpenAPI/Swagger configurado com springdoc, JSON em `/api/docs` e Swagger UI em `/swagger-ui`.
- TASK-0007 concluida em modo autopilot release R0.
- Liquibase configurado com changelog master e primeira migration tecnica para extensao PostgreSQL `pgcrypto`.
- TASK-0006 concluida em modo autopilot release R0.
- Padroes de ambiente criados com profiles `local` e `test`, exemplos `.env` e documentacao em `docs/deploy/ENVIRONMENT.md`.
- TASK-0005 concluida em modo autopilot release R0.
- Frontend Next.js base criado com App Router, Tailwind, TypeScript, base shadcn/ui e validacao `pnpm lint`, `pnpm typecheck` e `pnpm build`.
- Instalacao web validada com override de proxy npm local: `corepack pnpm --config.proxy=null --config.https-proxy=null install`.
- Harness Profissional atualizado para permitir autopilot por release com comandos como `autopilot release`, `autopilot release R1 até 5 tasks`, `autopilot release R1 até concluir` e `autopilot release até falhar`.
- Limite padrão definido: `autopilot release` executa no máximo 3 tasks da release atual.
- TASK-0005 iniciada em modo autopilot multiagente, mas nao concluida por falha de acesso ao npm registry (`ECONNREFUSED`) durante `corepack pnpm install`.
- Frontend Next.js base ficou como rascunho nao commitado ate a validacao de dependencias, lint e build passar.
- TASK-0004 concluída em modo autopilot multiagente.
- Backend Spring Boot base criado com Java 21, Actuator, Web, Validation e teste de contexto.
- TASK-0003 concluída em modo autopilot multiagente.
- Docker Compose ajustado para nao usar `container_name` fixo, evitando colisao com containers locais existentes.
- TASK-0002 concluída em modo autopilot multiagente.
- Harness Profissional validado em `docs/codex/HARNESS_VALIDATION.md`.
- TASK-0001 concluída em modo autopilot multiagente.
- `.gitignore` inicial criado para proteger ambientes locais, builds e dependências.
- Projeto completo, não MVP-first.
- Backend Spring Boot obrigatório.
- Frontend Next.js.
- Mobile Expo futuro.
- Núcleo comum + verticais profissionais.
- Commit local automático.
- Push automático habilitado por política de governança.
## Atualizacao R17 - experiencia paciente Nutri

- Data: 2026-06-09
- Release executada: R17 experiencia paciente Nutri
- Tasks concluidas: TASK-NUTRI-007, TASK-NUTRI-008, TASK-NUTRI-009, TASK-NUTRI-010, TASK-NUTRI-011, TASK-NUTRI-012
- Entrega: plano alimentar publicado para portal/app, lista de compras, diario alimentar, metas, lembretes, mensagens e linha do tempo de evolucao Nutri.
- Validacao: backend Maven test, web typecheck/lint/build e mobile typecheck/lint aprovados.
- Proxima etapa recomendada: R18 / TASK-NUTRI-013.
## Atualizacao R18 - TASK-NUTRI-013 banco de alimentos

- Data: 2026-06-09
- Release executada: R18 Nutri Pro plano alimentar avancado e produtividade clinica
- Task concluida: TASK-NUTRI-013
- Entrega: banco de alimentos e suplementos com itens padrao globais, itens personalizados por empresa, composicao nutricional, origem, fonte dos dados e painel operacional no workspace Nutri.
- Validacao: backend Maven test aprovado, web typecheck/lint/build aprovados, backend jar local UP e smoke test real do endpoint /api/nutri-pro/banco-alimentos aprovado com JWT.
- Proxima etapa recomendada: TASK-NUTRI-015 editor avancado de plano alimentar (continuidade).

## Atualizacao GOV - observabilidade de execucao

- Data: 2026-06-10
- Entrega: criada camada de observabilidade operacional em `docs/codex/OBSERVABILITY.md`, `docs/codex/observability/` e `scripts/codex-observability.ps1`.
- Objetivo: registrar eventos estruturados por task/release, historico de falhas, metricas simples e checklist automatico por release.
- Uso recomendado: executar `scripts/codex-observability.ps1 record` no inicio/fim de tasks longas, `fail` em bloqueios, `checklist` antes de encerrar release e `report` ao final de autopilot.

## Atualizacao R18 - conclusao plano alimentar avancado e produtividade clinica

- Data: 2026-06-10
- Release executada: R18 Nutri Pro plano alimentar avancado e produtividade clinica.
- Tasks concluidas: TASK-NUTRI-015, TASK-NUTRI-016, TASK-NUTRI-017, TASK-NUTRI-018.
- Entrega: substituicoes alimentares por plano/refeicao, materiais educativos por plano, exames e medidas avancadas do paciente, relatorio gerencial Nutri Pro e clients web tipados.
- Persistencia: migration `0039-create-nutri-produtividade-clinica-r18.yaml`.
- Proxima etapa recomendada: R19 / TASK-GROWTH-001.

## Atualizacao R19 - Growth, pos-venda e indicadores comerciais

- Data: 2026-06-11
- Release executada: R19 Growth, pos-venda e indicadores comerciais.
- Tasks concluidas: TASK-GROWTH-001, TASK-GROWTH-002, TASK-GROWTH-003, TASK-GROWTH-004.
- Entrega: funil tenantado de leads por vertical, sugestoes assistidas de pos-venda, indicadores executivos por Nutri/Beauty e roteiros demo para Nutri, Beauty, gestor e investidor.
- Persistencia: migration `0040-create-growth-r19.yaml`.
- Observacao: faturamento previsto usa agenda futura por vertical multiplicada pelo ticket medio ativo, pois agenda ainda nao possui vinculo direto com servico/procedimento.
- Proxima etapa recomendada: R20 / TASK-R20-001, a definir no backlog oficial.
## Atualizacao R14 - governanca e mobile real

- Data: 2026-06-11
- Release executada: R14 Alinhamento funcional e completude do produto.
- Tasks concluidas: TASK-R14-001, TASK-R14-002, TASK-R14-003, TASK-R14-004.
- Entrega: contrato de status funcional, inventario de lacunas por vertical, correcao de R19 para concluida, remocao da duplicidade historica de TASK-0801 em R13, shell mobile autenticado e fluxos iniciais reais de cliente/profissional.
- Proxima etapa recomendada: R20 / TASK-R20-001.

## Atualizacao R20 - 2026-06-11

- Release R20 concluida.
- Entrega: Growth UI e comando comercial para Nutri/Beauty.
- Ultima task concluida: TASK-R21-004.
- Proxima release recomendada: R21.
- Proxima task recomendada: TASK-R22-001.

## Atualizacao R21 - 2026-06-11

- Release R21 concluida.
- Entrega: estoque Beauty avancado, compras, validade e margem real.
- Ultima task concluida: TASK-R21-004.
- Proxima release recomendada: R22.
- Proxima task recomendada: TASK-R22-001.

## Atualizacao R22 - 2026-06-11

- Release R22 concluida.
- Entrega: Nutri Pro com painel de adesao do paciente, evolucao clinica visual, renovacao/retorno inteligente e biblioteca profissional exportavel vinculada ao plano.
- Ultima task concluida: TASK-R22-004.
- Proxima release recomendada: R23.
- Proxima task recomendada: TASK-R23-001.

## Atualizacao R23 - 2026-06-11

- Release R23 concluida.
- Entrega: app mobile Expo com login real por perfil, area paciente Nutri/Beauty, area profissional com agenda/carteira/pos-venda/Growth e notificacoes agregadas por APIs reais.
- Resiliencia: client mobile com timeout e retry simples para GET, sessao persistida validada e mensagens de erro amigaveis.
- Risco registrado: app paciente ainda precisa de endpoint dedicado mobile/me para vinculo seguro usuario-cliente antes de producao multiusuario real.
- Ultima task concluida: TASK-R23-004.
- Proxima release recomendada: R24.
- Proxima task recomendada: TASK-R24-001.

## Atualizacao R24 - 2026-06-11

- Release R24 concluida.
- Entrega: Admin SaaS ganhou cockpit comercial para checkout/trial/upgrade preparado, onboarding guiado, metricas SaaS reais e demo/reset seguro por perfil.
- Dados: metricas usam endpoints reais /api/admin-saas/dashboard e /api/admin-saas/dashboard/vendas; planos ativos usam /api/admin-saas/planos.
- Observacao: gateway real e reset fisico de massa demo seguem como integracoes futuras seguras, sem efeitos externos automaticos.
- Ultima task concluida: TASK-R24-004.
- Proxima release recomendada: definir R25/backlog executivo.
- Proxima task recomendada: A_DEFINIR.

## Atualizacao R25 - 2026-06-11

- Release R25 concluida.
- Entrega: mobile ganhou contrato seguro `/api/mobile/me` para usuario autenticado, empresa ativa, papel principal e clientes vinculados por email no tenant.
- App Expo passou a validar perfil mobile apos login e a evitar fallback para o primeiro paciente/cliente do tenant quando o usuario exige vinculo de cliente.
- Risco reduzido: paciente/cliente mobile nao deve mais herdar dados de outro cliente por selecao demonstrativa do primeiro registro da empresa.
- Ultima task concluida: TASK-R25-004.
- Proxima release recomendada: R26 Admin SaaS real com gateway/assinaturas ou reset demo backend controlado.
- Proxima task recomendada: A_DEFINIR.

## Atualizacao R26 - 2026-06-11

- Release R26 concluida.
- Entrega: Admin SaaS ganhou reset demo backend local em `/api/admin-saas/demo/reset`, controlado por perfil NUTRI, BEAUTY, GESTOR, INVESTIDOR e SUPORTE.
- Seguranca: reset idempotente reaproveita a massa demo deterministica existente, nao apaga dados reais externos e nao aciona gateway, cobranca ou webhooks.
- Web: cockpit Admin SaaS executa reset seguro e mostra status, etapas, ambiente e credenciais demo.
- Ultima task concluida: TASK-R26-004.
- Proxima release recomendada: R27 observability/sincronizacao GitHub automatica ou gateway real com decisao explicita.
- Proxima task recomendada: A_DEFINIR.

## Atualizacao R27 - 2026-06-11

- Release R27 concluida.
- Entrega: criado `scripts/github-release-finalize.ps1` para fechar issues e milestones de releases concluidas, com dry-run por padrao, `-Apply` para execucao real e `-EnsureIssues` para criar tasks ausentes.
- GitHub sync: `scripts/github-project-sync.ps1` passou a considerar releases recentes por padrao e criar labels dinamicas por release.
- Docs: rotina anti-divergencia documentada em `docs/github/GITHUB_PROJECTS.md` e `docs/codex/OBSERVABILITY.md`.
- Ultima task concluida: TASK-R27-004.
- Proxima release recomendada: R28 gateway real com decisao explicita ou Admin SaaS auditoria operacional.
- Proxima task recomendada: A_DEFINIR.
## Atualizacao R28 - 2026-06-11

- Release R28 concluida.
- Entrega: Admin SaaS ganhou auditoria operacional persistente para eventos sensiveis, endpoint `/api/admin-saas/auditoria/operacional` e aba web `Auditoria R28`.
- Eventos registrados: bloqueio/desbloqueio de empresa e reset demo local/preparado.
- Checklist operacional: eventos criticos recentes, empresas bloqueadas, trials expirando e chamados criticos abertos.
- Governanca: auditoria documental strict continua obrigatoria antes de fechamento de release.
- Ultima task concluida: TASK-R28-004.
- Proxima release recomendada: R29 gateway real de assinaturas/pagamentos com provedor definido.
- Proxima task recomendada: TASK-R29-001.

## Atualizacao R29 - 2026-06-13

- Release R29 iniciada em modo governanca.
- TASK-R29-001 concluida para corrigir lacunas de governanca antes de implementar gateway real.
- Auditoria documental strict passou a validar releases recomendadas em `docs/ROADMAP_RELEASES.md` e `docs/codex/SESSION_STATE.md`, bloqueando recomendacoes que ainda nao estejam cadastradas em `docs/RELEASE_STATUS.yaml`.
- Politica de push foi reconciliada: push automatico removido dos documentos centrais; push permanece manual do usuario.
- R29 cadastrada oficialmente em `docs/RELEASE_STATUS.yaml`, `docs/TASKS.md`, `docs/ROADMAP_RELEASES.md`, `docs/releases/R29.md` e `docs/codex/tasks/TASK-R29-001.md`.
- Ultima task concluida: TASK-R29-001.
- Proxima task recomendada: TASK-R29-002.

## Atualizacao R29 conclusao - 2026-06-13

- Release R29 concluida em modo autopilot multiagente.
- TASK-R29-002 definiu Asaas como provedor aprovado para a primeira integracao real de assinaturas/pagamentos.
- Contrato tecnico criado em `docs/architecture/PAGAMENTOS_GATEWAY_R29.md`, cobrindo checkout, assinatura, pagamento, cancelamento, upgrade/downgrade, webhook, seguranca, auditoria e plano tecnico.
- Variaveis de ambiente previstas foram registradas em `.env.example` e `docs/deploy/ENVIRONMENT.md`.
- A integracao permanece desabilitada por padrao local e restrita a sandbox ate decisao humana explicita para producao.
- Ultima task concluida: TASK-R29-002.
- Proxima release recomendada: R30 implementacao segura do modulo de pagamentos em sandbox.
- Proxima task recomendada: TASK-R30-001.

## Atualizacao R30 planejamento - 2026-06-13

- Release R30 cadastrada como pendente para implementar o modulo de pagamentos em sandbox.
- TASK-R30-001 criada como proxima task tecnica, usando o contrato R29 sem cobranca real.
- R30 nao foi iniciada nesta execucao; apenas registrada para eliminar divergencia entre recomendacao e status oficial.

## Atualizacao R30 conclusao - 2026-06-13

- Release R30 concluida em modo autopilot multiagente.
- TASK-R30-001 criou o modulo backend `pagamento` em arquitetura hexagonal.
- Checkout sandbox e webhook Asaas sandbox foram criados sem cobranca real e com producao bloqueada.
- Persistencia de pagamento foi adicionada pela migration `0043-create-pagamentos-sandbox-r30.yaml`.
- Testes unitarios de dominio e service foram adicionados.
- Ultima task concluida: TASK-R30-001.
- Proxima release recomendada: A_DEFINIR.
- Proxima task recomendada: A_DEFINIR.

## Atualizacao R31 inicio - 2026-06-13

- Release R31 iniciada em modo autopilot multiagente.
- Objetivo: integrar o cockpit Admin SaaS web ao modulo de pagamentos sandbox criado na R30.
- Proxima task: TASK-R31-001.

## Atualizacao R31 conclusao - 2026-06-13

- Release R31 concluida em modo autopilot multiagente.
- TASK-R31-001 integrou o cockpit Admin SaaS web ao modulo de pagamentos sandbox.
- Backend ganhou consulta operacional `GET /api/admin-saas/pagamentos/assinaturas`.
- Web ganhou API client tipado e aba `Pagamentos R31` para checkout, webhook e status sandbox.
- Ultima task concluida: TASK-R31-001.
- Proxima release recomendada: A_DEFINIR.
- Proxima task recomendada: A_DEFINIR.

## Atualizacao R32 planejamento - 2026-06-14

- Release R32 iniciada em modo autopilot multiagente.
- Objetivo: consolidar observabilidade de pagamentos sandbox, com indicadores, divergências e ação de reconciliação no Admin SaaS.
- Proxima task: TASK-R32-001.

## Atualizacao R32 conclusao - 2026-06-14

- Release R32 concluída em modo autopilot multiagente.
- TASK-R32-001 implementou observabilidade de pagamentos sandbox e fluxo de reconciliação assistida no painel Admin SaaS.
- Backend adicionou consulta consolidada em `GET /api/admin-saas/pagamentos/observabilidade` com filtros por status de assinatura, evento, severidade e tipo de divergência.
- Web adicionou painel de indicadores e divergências por severidade no componente de pagamentos.
- Ação de reconciliação por webhook (`Reconhecer divergência`) foi integrada à camada de UI para acelerar saneamento do ambiente sandbox.
- Ultima task concluida: TASK-R32-001.
- Proxima release recomendada: A_DEFINIR.
- Proxima task recomendada: A_DEFINIR.

## Atualizacao R36 conclusao - 2026-06-14

- Release R36 concluída em modo autopilot multiagente.
- TASK-R36-001 implementou o painel de saúde operacional da observabilidade de pagamentos sandbox no Admin SaaS, com endpoint dedicado, classificação de risco e resumo no cockpit.
- Backend adicionou `GET /api/admin-saas/pagamentos/observabilidade/saude` com cálculo de status:
  - `SAUDAVEL`
  - `ATENCAO`
  - `CRITICO`
- Frontend atualizou `Pagamentos R31` para renderizar visual de saúde com destaque por status e indicadores agregados.
- Testes unitários no `PagamentoServiceTest` passaram a cobrir:
  - cenário saudável sem divergências;
  - cenário de atenção por divergências;
  - cenário crítico com múltiplas divergências de alta severidade.
- Evidências atualizadas em documentação oficial:
  - `docs/RELEASE_STATUS.yaml`
  - `docs/TASKS.md`
  - `docs/ROADMAP_RELEASES.md`
  - `docs/codex/tasks/TASK-R36-001.md`
  - `docs/releases/R36.md`
  - `backend/src/test/java/.../PagamentoServiceTest.java`
  - `web/features/admin-planos/components/admin-saas-pagamentos-r31-view.tsx`
- Ultima task concluída: TASK-R36-001.
- Proxima release recomendada: A_DEFINIR.
- Proxima task recomendada: A_DEFINIR.

## Atualizacao R33 planejamento - 2026-06-14

- Release R33 iniciada em modo planejamento.
- Objetivo: reconciliação em lote de divergências de pagamentos sandbox a partir dos filtros da observabilidade.
- TASK-R33-001 definida para viabilizar saneamento operacional em lote no Admin SaaS.
- Proxima task: TASK-R33-001.

## Atualizacao R33 conclusao - 2026-06-14

- Release R33 concluída em modo autopilot multiagente.
- TASK-R33-001 implementou endpoint e operação em lote de reconciliação de divergências na observabilidade de pagamentos sandbox (`POST /api/admin-saas/pagamentos/observabilidade/reconciliar`).
- Reconciliação em lote foi integrada ao painel `Pagamentos R31` com filtros atuais e retorno operacional consolidado (processadas, duplicadas, ignoradas e falhas).
- O fluxo reutiliza o tratamento de webhook/sanitização/idempotência já existente para preservar trilha de auditoria e comportamento seguro em sandbox.
- Testes automatizados do backend foram atualizados em `PagamentoServiceTest` com cenário de reconciliação mista (processada/duplicada/ignorada).
- Frontend validado com `corepack pnpm lint`, `corepack pnpm typecheck` e `corepack pnpm build`.
- Ultima task concluida: TASK-R33-001.
- Proxima release recomendada: A_DEFINIR.
- Proxima task recomendada: A_DEFINIR.

## Atualizacao R34 planejamento - 2026-06-14

- Release R34 iniciada em modo desenvolvimento.
- Objetivo: adicionar exportação de observabilidade de pagamentos sandbox em CSV para o Admin SaaS, mantendo os mesmos filtros da consulta operativa.
- TASK-R34-001 definida para incluir endpoint CSV no backend, ação de download no frontend e atualização da governança.
- Proxima task: TASK-R34-001.

## Atualizacao R34 conclusao - 2026-06-14

- Release R34 concluída em modo autopilot multiagente.
- TASK-R34-001 implementou a exportação de observabilidade de pagamentos sandbox em CSV (`GET /api/admin-saas/pagamentos/observabilidade/exportar.csv`), com filtros de `empresaId`, `statusAssinatura`, `eventoTipo`, `tipoDivergencia` e `severidade`.
- O relatório CSV inclui indicadores consolidados e divergências filtradas, com nome `observabilidade-pagamentos-sandbox.csv` no cliente.
- O painel `Pagamentos R31` recebeu botão de exportação com feedback de sucesso e download no navegador.
- Evidências atualizadas em documentação oficial:
  - `docs/RELEASE_STATUS.yaml`
  - `docs/TASKS.md`
  - `docs/ROADMAP_RELEASES.md`
  - `docs/codex/tasks/TASK-R34-001.md`
  - `docs/releases/R34.md`
- Ultima task concluida: TASK-R34-001.
- Proxima release recomendada: A_DEFINIR.
- Proxima task recomendada: A_DEFINIR.

## Atualizacao R35 planejamento - 2026-06-14

- Release R35 iniciada em modo desenvolvimento.
- Objetivo: adicionar filtros por período (início/fim) na observabilidade de pagamentos sandbox, para consulta e exportação alinhadas por janela.
- TASK-R35-001 definida para sincronizar backend, frontend e validações de data.
- Proxima task: TASK-R35-001.

## Atualizacao R35 conclusao - 2026-06-14

- Release R35 concluída em modo autopilot multiagente.
- TASK-R35-001 implementou filtros `dataInicio` e `dataFim` em:
  - `GET /api/admin-saas/pagamentos/observabilidade`
  - `GET /api/admin-saas/pagamentos/observabilidade/exportar.csv`
- A validação de período no backend agora rejeita:
  - formato inválido (`yyyy-MM-dd` esperado);
  - intervalo com início posterior ao fim.
- O painel `Pagamentos R31` passou a suportar filtros de período para consulta e exportação.
- Evidências atualizadas em documentação oficial:
  - `docs/RELEASE_STATUS.yaml`
  - `docs/TASKS.md`
  - `docs/ROADMAP_RELEASES.md`
  - `docs/codex/tasks/TASK-R35-001.md`
  - `docs/releases/R35.md`
  - `backend/src/test/java/.../PagamentoServiceTest.java`
- Ultima task concluída: TASK-R35-001.
- Proxima release recomendada: A_DEFINIR.
- Proxima task recomendada: A_DEFINIR.

## Atualizacao R37 conclusao - 2026-06-14

- Release R37 concluida em modo autopilot multiagente.
- TASK-R37-001 reposicionou o caminho comercial para Beauty IA como produto inicial vendavel, mantendo AtendePro como plataforma multi-vertical.
- A promessa central passou a ser lucro real por procedimento estetico, com calculo deterministico no backend/web e IA limitada a explicacao, recomendacao financeira e simulacao aprovavel pelo humano.
- Documentos oficiais criados:
  - `docs/product/R37_BEAUTY_IA_PRODUCT_DIRECTION.md`
  - `docs/product/BEAUTY_IA_MATRIZ_FUNCIONAL_R37.md`
  - `docs/ai/PROFIT_COPILOT_SPEC.md`
  - `docs/production/BEAUTY_IA_PRODUCTION_READINESS.md`
  - `docs/product/BEAUTY_IA_DEMO_ROTEIRO_R37.md`
  - `docs/codex/tasks/TASK-R37-001.md`
  - `docs/releases/R37.md`
- Web recebeu primeira experiencia de foco Beauty IA com entrada de lucro real e reposicionamento publico para calculadora de lucro.
- Ultima task concluida: TASK-R37-001.
- Proxima release recomendada: A_DEFINIR. Candidata de produto: validacao comercial Beauty IA com onboarding, demo guiada e captura de leads qualificados, somente depois de cadastro oficial em `docs/RELEASE_STATUS.yaml`.
- Proxima task recomendada: A_DEFINIR.

## Atualizacao R38 planejamento - 2026-06-15

- Release R38 iniciada em modo governanca.
- Objetivo: levar o usuario Beauty IA ao primeiro calculo util de lucro real em ate 10 minutos.
- TASK-R38-001 concluida para formalizar a R38 em `docs/RELEASE_STATUS.yaml`, `docs/TASKS.md`, `docs/ROADMAP_RELEASES.md`, `docs/releases/R38.md` e `docs/codex/tasks/TASK-R38-001.md`.
- Backlog oficial da R38 definido:
  - TASK-R38-002: Criar Wizard Beauty IA.
  - TASK-R38-003: Cadastro rapido de procedimento.
  - TASK-R38-004: Cadastro rapido de produto e custo.
  - TASK-R38-005: Kit simplificado por procedimento.
  - TASK-R38-006: Resultado de lucro real e relatorio.
  - TASK-R38-007: Empty states acionaveis do Lucro Real.
  - TASK-R38-008: Avaliar importacao CSV simples.
- Roadmap futuro derivado da direcao estrategica registrado como candidatas R39-R43+, sem cadastro oficial ainda para evitar divergencia documental.
- Ultima task concluida: TASK-R38-001.
- Proxima task recomendada: TASK-R38-002.

## Atualizacao R38 wizard - 2026-06-15

- TASK-R38-002 concluida com a estrutura navegavel do Wizard Beauty IA.
- O painel `beauty-lucro` agora exibe o wizard antes dos indicadores de lucro real.
- O wizard possui etapas de negocio, procedimento, produto/custo, kit e resultado, com progresso e navegacao.
- A proxima task recomendada e TASK-R38-003 para transformar a etapa de procedimento em cadastro rapido editavel.

## Atualizacao R38 procedimento - 2026-06-15

- TASK-R38-003 concluida com cadastro rapido local de procedimento dentro do Wizard Beauty IA.
- Campos entregues: nome, categoria, duracao, preco atual e margem alvo.
- A etapa bloqueia avanco quando dados essenciais estao incompletos.
- A proxima task recomendada e TASK-R38-004 para cadastrar produto/custo/validade.

## Atualizacao R38 produto/custo - 2026-06-15

- TASK-R38-004 concluida com cadastro rapido local de produto/custo dentro do Wizard Beauty IA.
- Campos entregues: produto, unidade, custo unitario, quantidade, estoque minimo e validade opcional.
- A etapa mostra custo parado, alerta de estoque minimo e alerta de validade em ate 30 dias.
- A proxima task recomendada e TASK-R38-005 para montar kit simplificado por procedimento.

## Atualizacao R38 kit - 2026-06-15

- TASK-R38-005 concluida com kit simplificado por procedimento dentro do Wizard Beauty IA.
- O kit soma consumo do produto principal, descartavel e perda operacional.
- A etapa calcula custo real por sessao de forma visual.
- A proxima task recomendada e TASK-R38-006 para resultado financeiro e relatorio.

## Atualizacao R38 resultado - 2026-06-15

- TASK-R38-006 concluida com resultado de lucro real no Wizard Beauty IA.
- Resultado exibe custo real, preco minimo, preco recomendado, lucro atual, lucro recomendado, margem atual e margem alvo.
- CTA `Relatorio/PDF` exibe pre-visualizacao imprimivel dentro do wizard a partir do rascunho local.
- A proxima task recomendada e TASK-R38-007 para empty states acionaveis.

## Atualizacao R38 empty states - 2026-06-15

- TASK-R38-007 concluida com empty state acionavel no Mapa de Lucro Beauty.
- O CTA `Calcular meu primeiro procedimento` leva o usuario diretamente ao Wizard Beauty IA.
- A proxima task recomendada e TASK-R38-008 para avaliar importacao CSV simples.

## Atualizacao R38 conclusao - 2026-06-15

- TASK-R38-008 concluida com importacao CSV simples em rascunho local.
- CSV preenche procedimento, produto e kit no Wizard Beauty IA sem persistir dados automaticamente.
- R38 marcada como concluida em `docs/RELEASE_STATUS.yaml`, `docs/TASKS.md`, `docs/releases/R38.md` e `docs/ROADMAP_RELEASES.md`.
- Proxima release permanece A_DEFINIR ate formalizacao oficial para evitar divergencia documental.

## Atualizacao R39 planejamento - 2026-06-15

- Release R39 iniciada em modo governanca a partir do anexo pos-R38 `ATENDEPRO_POS_R38_AJUSTES_PRODUCAO_VENDA_BEAUTY_IA.md`.
- Objetivo: homologar comercialmente o Beauty IA antes de producao controlada e piloto pago.
- TASK-R39-001 concluida para cadastrar R39, dividir backlog pos-R38 e atualizar roadmap oficial.
- Backlog oficial da R39 definido:
  - TASK-R39-002: Auditar jornada principal Beauty IA.
  - TASK-R39-003: Reforcar resultado de lucro real como momento de valor.
  - TASK-R39-004: Transformar relatorio em material vendavel.
  - TASK-R39-005: Ajustar Painel de Lucro Real pos-onboarding.
  - TASK-R39-006: Formalizar Copiloto de Lucro seguro.
  - TASK-R39-007: Blindar demo comercial Beauty IA.
  - TASK-R39-008: Ajustar landing e promessa comercial Beauty IA.
  - TASK-R39-009: Definir planos comerciais Beauty.
  - TASK-R39-010: Definir analytics de ativacao e uso.
  - TASK-R39-011: Criar checklist de piloto pago e fechar R39.
- Horizonte candidato pos-R39 registrado como R40-R44, sem cadastro oficial ainda para evitar divergencia documental.
- Ultima task concluida: TASK-R39-001.
- Proxima task recomendada: TASK-R39-002.

## Atualizacao R39 conclusao - 2026-06-15

- Release R39 concluida em modo autopilot multiagente.
- Jornada Beauty IA foi reforcada do login ate o painel de lucro real: demo Beauty explicita, deep link para `beauty-lucro` e shell abrindo Lucro Real por padrao para perfil Beauty em piloto.
- Wizard Beauty IA passou a destacar decisao financeira, diferenca de preco, ganho potencial em 20 sessoes, plano de acao e limite de uso sem IA clinica.
- Relatorio Beauty IA virou material executivo com resumo, detalhamento de kit, recomendacao e disclaimer financeiro/operacional.
- Painel de Lucro Real ganhou cards acionaveis para prejuizo, margem, estoque/validade e pacote/recorrencia.
- Landing e planos passaram a apresentar Beauty IA como piloto comercial controlado, com CTA para piloto e hipoteses Beauty IA Start, Pro e Clinic.
- Documentos complementares criados para Copiloto de Lucro, planos comerciais, analytics de ativacao e checklist de piloto pago.
- Ultima task concluida: TASK-R39-011.
- Proxima release recomendada: A_DEFINIR.
- Proxima task recomendada: A_DEFINIR.

## Atualizacao Design Pre-R40 - 2026-06-15

- TASK-DESIGN-001 concluida.
- Rota `/design-directions` criada para comparar Clinico Premium, Beauty IA Comercial e SaaS Executivo.
- A rota inclui previews de landing, planos, login e app, com alternancia de direcao, alternancia de preview e marcacao local de escolha.
- A task nao alterou o design oficial das telas principais e nao iniciou R40.
- Validacao confirmou `corepack pnpm typecheck`, `corepack pnpm lint`, `corepack pnpm build`, auditoria documental strict e Browser mobile/desktop sem overflow horizontal.
- Proxima decisao esperada: escolher a direcao visual oficial ou aprovar a recomendacao hibrida.

## Atualizacao Design Theme Menu - 2026-06-15

- TASK-DESIGN-002 concluida.
- `/design-directions` ganhou menu de tema persistente com Clinico Premium, Beauty IA Comercial e SaaS Executivo.
- A escolha fica refletida na URL via `?tema=...` e tambem tenta gravar no navegador via `localStorage` na chave `atendepro.design.theme.v1`.
- A persistencia ainda e local da tela de decisao visual; nao foi aplicada globalmente em `/`, `/planos`, `/login` ou `/app`.
- Proxima decisao esperada: aprovar se a escolha de tema vira preferencia global do usuario ou se seguiremos com a aplicacao hibrida recomendada.

## Atualizacao R40 planejamento - 2026-06-16

- Release R40 iniciada em modo governanca.
- Objetivo: permitir uso do Beauty IA com dados reais em piloto controlado, com LGPD, seguranca operacional, separacao demo/producao e politica de IA segura.
- TASK-R40-001 concluida para cadastrar R40 em `docs/RELEASE_STATUS.yaml`, `docs/TASKS.md`, `docs/ROADMAP_RELEASES.md`, `docs/releases/R40.md` e `docs/codex/tasks/`.
- A decisao visual pre-R40 permanece congelada: `/design-directions` continua como tela de escolha de tema, sem aplicar tema global no produto real.
- Backlog oficial da R40 definido:
  - TASK-R40-002: Checklist real de producao controlada.
  - TASK-R40-003: Termos, politica de privacidade e consentimento.
  - TASK-R40-004: Exportacao, exclusao e anonimizacao de dados.
  - TASK-R40-005: Auditoria de acesso a dados sensiveis.
  - TASK-R40-006: Hardening de CORS, headers, rate limit, sessao e secrets.
  - TASK-R40-007: Separacao rigida de dados demo e producao.
  - TASK-R40-008: Politica de IA e minimizacao de dados sensiveis.
- Horizonte candidato pos-R40 permanece R41-R44, sem cadastro oficial para evitar divergencia documental.
- Ultima task concluida: TASK-R40-001.
- Proxima task recomendada: TASK-R40-002.

## Atualizacao R40 checklist - 2026-06-16

- TASK-R40-002 concluida.
- Criado `docs/production/R40_CHECKLIST_PRODUCAO_CONTROLADA.md` com criterios de entrada, saida, bloqueio e rollback para piloto com dados reais.
- Donos operacionais definidos: produto, juridico/LGPD, engenharia, suporte/CS e operacao SaaS.
- Abertura de piloto real fica bloqueada se termos, privacidade, consentimento, auditoria sensivel, separacao demo/producao, hardening, backup/restore ou IA segura estiverem pendentes.
- Proxima task recomendada: TASK-R40-003.

## Atualizacao R40 termos e consentimento - 2026-06-16

- TASK-R40-003 concluida.
- Criado modulo backend `lgpd` com documentos R40 versionados, endpoint de consulta e registro de aceite persistente em `lgpd_aceites_documentos`.
- Criados textos-base em `docs/legal/TERMOS_USO_R40.md`, `docs/legal/POLITICA_PRIVACIDADE_R40.md` e `docs/legal/CONSENTIMENTO_DADOS_SENSIVEIS_R40.md`.
- Criadas telas publicas `/termos`, `/privacidade` e `/consentimento`.
- Consentimento de dados sensiveis exige titular do tipo `CLIENTE_PACIENTE` e referencia do cliente/paciente.
- Proxima task recomendada: TASK-R40-004.

## Atualizacao R40 direitos do titular - 2026-06-16

- TASK-R40-004 concluida.
- Criados endpoints backend para exportacao JSON e anonimizacao segura dos dados do titular no contexto de empresa.
- Anonimizacao exige motivo e confirmacao literal `ANONIMIZAR`, preservando integridade referencial e removendo identificadores diretos/campos livres sensiveis.
- Exportacao e anonimizacao registram eventos na auditoria Admin SaaS.
- Testes focados LGPD executados com sucesso.
- Proxima task recomendada: TASK-R40-005.

## Atualizacao R40 auditoria sensivel - 2026-06-16

- TASK-R40-005 concluida.
- Criado use case para registrar acessos sensiveis na auditoria Admin SaaS existente.
- Acessos auditados: prontuario Beauty Pro, fichas esteticas, protocolo Beauty, documento profissional e PDF profissional.
- Metadados limitados a IDs, origem, tipo/status e contadores, sem conteudo sensivel.
- Testes focados LGPD/auditoria executados com sucesso.
- Proxima task recomendada: TASK-R40-006.

## Atualizacao R40 hardening - 2026-06-16

- TASK-R40-006 concluida.
- Criados perfis `prod` e `piloto` com CORS sem fallback local, swagger desabilitado, actuator restrito e JWT por variavel obrigatoria.
- Criado guard de inicializacao para bloquear `prod`/`piloto` com CORS local, JWT fraco/default, headers/rate limit desativados ou `X-Empresa-Id` sem JWT.
- Permissoes protegidas agora exigem contexto autenticado.
- Testes focados de permissao, tenant, guard, rate limit e headers executados com sucesso.
- Proxima task recomendada: TASK-R40-007.

## Atualizacao R40 separacao demo/producao - 2026-06-16

- TASK-R40-007 concluida.
- Criada configuracao `app.demo.*` para habilitar dados demo, reset demo e rotulo de ambiente.
- Runner de dados demo e reset Admin SaaS passam a validar flags antes de executar, mantendo reset bloqueavel mesmo no profile local.
- Seeds Liquibase de massa demo foram marcados com contexto/label `demo`; local usa contexto `local,demo`, enquanto piloto/prod usam contextos sem demo.
- Perfis `prod` e `piloto` mantem demo/reset desabilitados, e o guard de hardening bloqueia inicializacao insegura.
- Web Admin SaaS passou a exibir reset demo somente quando `NEXT_PUBLIC_DEMO_ENABLED=true`.
- Criado `scripts/validate-demo-isolation.ps1` para validar bancos piloto/prod existentes contra massa demo antiga antes de abrir piloto real.
- Proxima task recomendada: TASK-R40-008.

## Atualizacao R40 IA segura e fechamento - 2026-06-16

- TASK-R40-008 concluida.
- Criada politica `POLITICA_IA_MINIMIZACAO_R40_V1` e prompt versionado `COPILOTO_LUCRO_R40_V1` para o Copiloto de Lucro.
- Catalogo LGPD e pagina publica `/politica-ia` passaram a expor a politica de IA e minimizacao.
- Precificacao assistida retorna versoes, disclaimer e aprovacao humana obrigatoria.
- Auditoria do Copiloto registra apenas metadados minimos: empresa, usuario, simulacao, status, quantidade de sugestoes e versoes.
- UI Beauty IA reforca que a recomendacao e financeira/operacional, sem IA clinica e sem acao automatica.
- R40 concluida; proxima release permanece A_DEFINIR ate cadastro oficial em governanca.

## Atualizacao R42 planejamento - 2026-06-16

- Release R42 iniciada em modo governanca com objetivo de sair do sandbox para cobrança real controlada do Beauty IA.
- TASK-R42-001 concluida para cadastrar R42 em `docs/RELEASE_STATUS.yaml`, `docs/TASKS.md`, `docs/ROADMAP_RELEASES.md`, `docs/releases/R42.md` e `docs/codex/tasks/`.
- Backlog oficial da R42 definido:
  - TASK-R42-002: Arquitetura de cobrança com feature flag de produção.
  - TASK-R42-003: Fluxo de checkout real e recorrência.
  - TASK-R42-004: Webhooks reais com idempotência e validações de integridade.
  - TASK-R42-005: Política de inadimplência e tratamento de atraso.
  - TASK-R42-006: Bloqueio e desbloqueio por assinatura.
  - TASK-R42-007: Extrato por empresa e reconciliação financeira.
  - TASK-R42-008: Logs financeiros e trilha de auditoria.
  - TASK-R42-009: Aprovar e encerrar R42.
- Ultima task concluida na fase de planejamento: TASK-R42-001.
- Proxima task recomendada: TASK-R42-002.

## Atualizacao R42 conclusao - 2026-06-16

- TASK-R42-001 concluida para formalizar R42 em governanca.
- TASK-R42-002 concluida definindo arquitetura de cobrança com flag de ambiente, rollback e guarda operacional.
- TASK-R42-003 concluida com modelo de ciclo de checkout/assinatura recorrente.
- TASK-R42-004 concluida com contrato de webhook real, evento, persistência e idempotência.
- TASK-R42-005 concluida com regra de janela de atraso, bloqueio preventivo e retorno de regularização.
- TASK-R42-006 concluida com trilha de bloqueio/desbloqueio por assinatura e perfil afetado.
- TASK-R42-007 concluida com definição mínima de extrato por empresa e visibilidade por papel.
- TASK-R42-008 concluida com eventos e campos de auditoria financeira rastreáveis.
- TASK-R42-009 concluida consolidando fechamento de R42 e transição para R43.
- R42 marcada como concluída em estado oficial, com:
  - `docs/RELEASE_STATUS.yaml`
  - `docs/TASKS.md`
  - `docs/ROADMAP_RELEASES.md`
  - `docs/releases/R42.md`
  - `docs/product/BEAUTY_IA_PAGAMENTO_REAL_SELF_SERVICE_R42.md`
  - `docs/production/R42_PAGAMENTO_REAL_SELF_SERVICE_BEAUTY_IA.md`
  - `docs/architecture/PAGAMENTOS_R42_SELF_SERVICE.md`
  - `docs/codex/tasks/TASK-R42-001.md` até `docs/codex/tasks/TASK-R42-009.md`
- Proxima release candidata: R43.

## Atualizacao R43 planejamento - 2026-06-17

- Release R43 iniciada em modo governanca para consolidar retenção, comunicação ativa e pós-venda de Beauty IA.
- TASK-R43-001 concluida para cadastrar R43 em `docs/RELEASE_STATUS.yaml`, `docs/TASKS.md`, `docs/ROADMAP_RELEASES.md`, `docs/releases/R43.md` e `docs/codex/tasks/`.
- Backlog oficial da R43 definido:
  - TASK-R43-002: Fluxo de retorno recomendado por cliente e fase.
  - TASK-R43-003: Reativação de clientes sem procedimento recente.
  - TASK-R43-004: Comunicação WhatsApp-ready sem automação opaca.
  - TASK-R43-005: Formalização de renovação de pacotes.
  - TASK-R43-006: Alertas de estoque, validade e margem por procedimento.
  - TASK-R43-007: Oportunidades comerciais por agenda, pacote e consumo.
  - TASK-R43-008: Aprovar e encerrar R43.
- Proxima task recomendada: TASK-R43-002.

## Atualizacao R43 conclusao - 2026-06-17

- TASK-R43-001 concluida para formalizar R43 em governanca.
- TASK-R43-002 concluida com regras de retorno recomendado e critérios por perfil.
- TASK-R43-003 concluida com trilha de reativação para clientes inativos ou de risco.
- TASK-R43-004 concluida com padrão de comunicação pronta para WhatsApp-ready.
- TASK-R43-005 concluida com operação de renovação de pacotes e critérios de retenção.
- TASK-R43-006 concluida com alertas acionáveis de estoque, validade e margem por procedimento.
- TASK-R43-007 concluida com priorização de oportunidades comerciais por sinais de agenda, pacote e consumo.
- TASK-R43-008 concluida consolidando encerramento de R43 e transição para R44.
- R43 marcada como concluída em estado oficial, com:
  - `docs/RELEASE_STATUS.yaml`
  - `docs/TASKS.md`
  - `docs/ROADMAP_RELEASES.md`
  - `docs/releases/R43.md`
  - `docs/product/BEAUTY_IA_RETENCAO_COMUNICACAO_POSVENDA_R43.md`
  - `docs/production/R43_RETENCAO_COMUNICACAO_POSVENDA_BEAUTY_IA.md`
  - `docs/codex/tasks/TASK-R43-001.md` até `docs/codex/tasks/TASK-R43-008.md`
- Proxima release candidata: R44.

## Atualizacao R44 planejamento - 2026-06-17

- Release R44 iniciada em modo governanca para retomar Nutri como segunda vertical comercial.
- Escopo delimitado como administrativo/comercial, sem IA clinica, sem prescricao, sem diagnostico e sem recomendacao terapeutica.
- TASK-R44-001 concluida para cadastrar R44 em `docs/RELEASE_STATUS.yaml`, `docs/TASKS.md`, `docs/ROADMAP_RELEASES.md`, `docs/releases/R44.md` e `docs/codex/tasks/`.
- Backlog oficial da R44 definido:
  - TASK-R44-002: Auditoria da base Nutri existente.
  - TASK-R44-003: Matriz funcional Nutri comercial.
  - TASK-R44-004: Precificacao de consulta, pacote e acompanhamento.
  - TASK-R44-005: Recorrencia, adesao e retorno inteligente.
  - TASK-R44-006: Renovacao de planos e pacotes Nutri.
  - TASK-R44-007: Gestao do consultorio Nutri.
  - TASK-R44-008: IA administrativa sem IA clinica.
  - TASK-R44-009: Aprovar e encerrar R44.
- Proxima task recomendada: TASK-R44-002.

## Atualizacao R44 conclusao - 2026-06-17

- TASK-R44-001 concluida para formalizar R44 em governanca.
- TASK-R44-002 concluida com separacao entre capacidades Nutri comerciais/operacionais e limites clinicos.
- TASK-R44-003 concluida com matriz funcional de segunda vertical comercial.
- TASK-R44-004 concluida com modelo de precificacao de consulta, pacote e acompanhamento.
- TASK-R44-005 concluida com regras de recorrencia, adesao e retorno inteligente administrativo.
- TASK-R44-006 concluida com estrategia de renovacao de planos e pacotes Nutri.
- TASK-R44-007 concluida com operacao de consultorio Nutri orientada a agenda, documentos, tarefas e indicadores.
- TASK-R44-008 concluida com politica de IA administrativa, sem IA clinica.
- TASK-R44-009 concluida consolidando encerramento da release e deixando a proxima etapa como A_DEFINIR.
- R44 marcada como concluida em estado oficial, com:
  - `docs/RELEASE_STATUS.yaml`
  - `docs/TASKS.md`
  - `docs/ROADMAP_RELEASES.md`
  - `docs/releases/R44.md`
  - `docs/product/NUTRI_SEGUNDA_VERTICAL_COMERCIAL_R44.md`
  - `docs/production/R44_NUTRI_OPERACAO_COMERCIAL.md`
  - `docs/codex/tasks/TASK-R44-001.md` ate `docs/codex/tasks/TASK-R44-009.md`
- Proxima release recomendada: A_DEFINIR.

## Atualizacao R45 conclusao - 2026-06-17

- Release R45 executada como Nutri Comercial MVP no Produto.
- TASK-R45-001 concluida com formalizacao da release e backlog oficial.
- TASK-R45-002 concluida com auditoria de APIs, shell e telas Nutri existentes.
- TASK-R45-003 concluida com endpoint `GET /api/nutri-pro/comercial`.
- TASK-R45-004 concluida com painel `Nutri Comercial` no workspace Nutri Pro.
- TASK-R45-005 concluida com calculadora administrativa de preco.
- TASK-R45-006 concluida com sinais de retorno e adesao administrativa.
- TASK-R45-007 concluida com renovacao de planos/pacotes Nutri com decisao humana.
- TASK-R45-008 concluida com templates WhatsApp-ready copiaveis e sem envio automatico.
- TASK-R45-009 concluida com governanca atualizada e proxima release como `A_DEFINIR`.
- Artefatos principais:
  - `docs/releases/R45.md`
  - `docs/product/NUTRI_COMERCIAL_MVP_R45.md`
  - `docs/production/R45_NUTRI_COMERCIAL_MVP_VALIDACAO.md`
  - `docs/codex/tasks/TASK-R45-001.md` ate `docs/codex/tasks/TASK-R45-009.md`
- Proxima release recomendada: A_DEFINIR.

## Atualizacao R46 conclusao - 2026-06-18

- Release R46 executada para transformar precificacao Nutri e renovacao em configuracao comercial editavel por empresa.
- TASK-R46-001 concluida com formalizacao da release e backlog oficial.
- TASK-R46-002 concluida com persistencia tenant-scoped para configuracao, precificacoes e templates comerciais Nutri.
- TASK-R46-003 concluida com endpoints `GET /api/nutri-pro/comercial/configuracao` e `PUT /api/nutri-pro/comercial/configuracao`.
- TASK-R46-004 concluida fazendo `/api/nutri-pro/comercial` usar dias, tickets, precos e templates configurados por empresa.
- TASK-R46-005 concluida com validacoes de dias, dinheiro, margem, codigos unicos e bloqueio de envio automatico.
- TASK-R46-006 concluida com client web tipado para consultar e salvar configuracao comercial.
- TASK-R46-007 concluida com editor web no painel Nutri Comercial para regras, tickets, precos e templates.
- TASK-R46-008 concluida com documentacao de produto e validacao operacional.
- TASK-R46-009 concluida com governanca atualizada e proxima release como `A_DEFINIR`.
- Artefatos principais:
  - `docs/releases/R46.md`
  - `docs/product/NUTRI_CONFIGURACAO_COMERCIAL_R46.md`
  - `docs/production/R46_NUTRI_CONFIGURACAO_COMERCIAL_VALIDACAO.md`
  - `docs/codex/tasks/TASK-R46-001.md` ate `docs/codex/tasks/TASK-R46-009.md`
- Proxima release recomendada: A_DEFINIR.

## Atualizacao R47 planejamento - 2026-06-25

- Release R47 iniciada em modo autopilot multiagente para transformar o Inicio Nutri em dashboard profissional.
- Objetivo: dar a nutricionista uma visao de comando com graficos, KPIs, agenda, carteira, producao operacional, adesao administrativa e oportunidades comerciais.
- TASK-R47-001 iniciada para cadastrar R47 em `docs/RELEASE_STATUS.yaml`, `docs/TASKS.md`, `docs/ROADMAP_RELEASES.md`, `docs/releases/R47.md` e `docs/codex/tasks/`.
- Backlog oficial da R47 definido:
  - TASK-R47-001: Formalizar R47 e backlog oficial.
  - TASK-R47-002: Auditar dados disponiveis e contrato UX.
  - TASK-R47-003: Implementar dashboard profissional com graficos.
  - TASK-R47-004: Integrar estados, acessibilidade e responsividade.
  - TASK-R47-005: Documentar validacao operacional.
  - TASK-R47-006: Validar e encerrar R47.
- Limite de produto mantido: dashboard administrativo/comercial, sem IA clinica, diagnostico, prescricao automatica ou recomendacao nutricional automatizada.
- Proxima task recomendada: TASK-R47-001.

## Atualizacao R47 conclusao - 2026-06-25

- R47 concluida em modo autopilot multiagente.
- Inicio Nutri foi transformado em dashboard profissional com faixa executiva, oito KPIs, graficos de agenda, carteira/adesao e producao operacional.
- Home Nutri passou a consultar tambem `/api/nutri-pro/relatorios/gerencial` e `/api/nutri-pro/comercial`, reaproveitando contratos existentes.
- Pacientes recentes passaram a priorizar `visao.pacientesRecentes`, com fallback para a lista de pacientes.
- Foram adicionados estados de erro/vazio para agenda, pacientes e pulso comercial, alem de atalhos desabilitaveis quando nao houver navegacao.
- Validacao web confirmou typecheck, lint, build e Browser em 375, 768 e 1280px sem overflow horizontal, com 3 graficos renderizados.
- TASK-R47-007 adicionada e concluida para revisar microcopy, titulos, descricoes, estados vazios e prioridades com tom mais profissional, comercial e orientado a decisao.
- Artefatos principais:
  - `docs/releases/R47.md`
  - `docs/product/NUTRI_DASHBOARD_PROFISSIONAL_R47.md`
  - `docs/production/R47_NUTRI_DASHBOARD_PROFISSIONAL_VALIDACAO.md`
  - `docs/codex/tasks/TASK-R47-001.md` ate `docs/codex/tasks/TASK-R47-007.md`
- Proxima release recomendada: A_DEFINIR.

## Atualizacao R48 conclusao - 2026-06-25

- R48 concluida para expandir o padrao UX Premium e copywriting profissional do Inicio Nutri aos demais modulos navegaveis do Nutri Pro.
- Foi criado um cabecalho premium reutilizavel por modulo em `nutri-pro-operacional-view.tsx`.
- Agenda ganhou entrada executiva, metricas com linguagem de preparo e estado vazio com proximo passo.
- Pacientes ganhou entrada executiva, copy de carteira e estado vazio orientado ao primeiro cadastro.
- Prontuario, Plano alimentar, Avaliacoes e Documentos ganharam linguagem contextual por paciente e por tarefa.
- Nutri Comercial recebeu copy revisada com acentuacao, seguranca comercial, configuracao por empresa e estados vazios mais profissionais.
- Estados vazios/alerta globais do Nutri Pro passaram a indicar `Proximo passo` ou `Atencao necessaria`.
- Foi adicionado teste de contrato `pnpm --dir web test:r48:nutri-premium-modules`.
- Artefatos principais:
  - `docs/releases/R48.md`
  - `docs/production/R48_UX_PREMIUM_MODULOS_NUTRI_VALIDACAO.md`
  - `docs/codex/tasks/TASK-R48-001.md`
- Proxima release recomendada: A_DEFINIR, com candidata para Beauty/Admin SaaS e demais modulos fora do Nutri Pro.

## Atualizacao R48 refinamento visual - 2026-06-25

- TASK-R48-002 concluida para aplicar sombra premium nos cards do dashboard Nutri.
- Inicio Nutri ganhou tokens locais de profundidade visual para cards, KPIs e paineis.
- Cards executivos, graficos, acoes prioritarias, proximas evolucoes, prioridade recomendada, agenda, pacientes e pulso comercial passaram a ter sombra mais destacada.
- Cards clicaveis ganharam elevacao suave no hover, mantendo a estrutura do dashboard.
- Teste de contrato `pnpm --dir web test:r47:nutri-dashboard` passou a proteger os tokens de sombra premium.
- Proxima release recomendada: A_DEFINIR, com candidata para Beauty/Admin SaaS e demais modulos fora do Nutri Pro.

## Atualizacao R48 tema claro/escuro - 2026-06-25

- TASK-R48-003 concluida para adicionar icones de modo claro e escuro na barra superior do sistema.
- Header autenticado recebeu seletor visual compacto com icones `Sun` e `Moon`.
- Preferencia visual passa a ser persistida localmente em `atendepro.ui.color-mode.v1`.
- O sistema aplica a classe global `dark` no `documentElement` e expõe `data-atendepro-color-mode`.
- `globals.css` ganhou tokens globais para modo escuro usando a infraestrutura `darkMode: class` ja existente no Tailwind.
- Foi adicionado teste de contrato `pnpm --dir web test:r48:theme-mode-toggle`.
- Proxima release recomendada: A_DEFINIR, com candidata para Beauty/Admin SaaS e demais modulos fora do Nutri Pro.

## Atualizacao R48 modo escuro real - 2026-06-25

- TASK-R48-004 concluida para corrigir cards e superficies que permaneciam claros no modo noturno.
- Auditoria visual inicial em `http://127.0.0.1:3000/app` encontrou 32 superficies claras grandes com `.dark` ativo, principalmente `bg-white`, `bg-emerald-50` e `bg-amber-50`.
- `globals.css` passou a aplicar overrides escuros para cards, paineis, badges, formularios, bordas, sombras, gradientes claros e elementos Recharts.
- Validacao visual headless autenticada confirmou reducao de 32 para 0 superficies claras grandes no modo escuro.
- Evidencias locais: `.codex-run/visual-audits/R48-dark-mode-cards/01-before-dark-cards.png` e `.codex-run/visual-audits/R48-dark-mode-cards/02-after-dark-cards.png`.
- Testes executados: `npm.cmd run test:r48:theme-mode-toggle`, `npm.cmd run test:r48:nutri-premium-modules`, `npm.cmd run test:r47:nutri-dashboard`, `npm.cmd run typecheck` e `npm.cmd run build`.
- Proxima release recomendada: A_DEFINIR, com candidata para Beauty/Admin SaaS e demais modulos fora do Nutri Pro.

## Atualizacao R48 extremium modo escuro - 2026-06-25

- TASK-R48-005 concluida para reduzir o aspecto monocromatico do modo noturno e adicionar acabamento premium aos icones.
- `globals.css` ganhou tokens de acento `--accent-clinical`, `--accent-operational`, `--accent-warning`, `--accent-critical` e `--accent-executive`.
- Textos coloridos em modo escuro passaram a preservar familias cromaticas harmonizadas em vez de serem todos forçados para branco.
- Tiles de icones com Lucide ganharam profundidade tridimensional, brilho radial, sombra em camadas, transicao, hover com elevacao, escala e micro-rotacao.
- Auditoria visual headless autenticada confirmou 38 tiles de icone premium, 6 cores de icone e 8 cores distintas de texto no Inicio Nutri.
- Browser embutido em `http://127.0.0.1:3000/app` confirmou `.dark`, 38 tiles, 6 cores de icone e sombra premium ativa.
- Evidencia local: `.codex-run/visual-audits/R48-dark-mode-cards/04-after-dark-premium-icons-refined.png`.
- Testes executados: `npm.cmd run test:r48:theme-mode-toggle`, `npm.cmd run test:r48:nutri-premium-modules`, `npm.cmd run test:r47:nutri-dashboard`, `npm.cmd run typecheck` e `npm.cmd run build`.
- Proxima release recomendada: A_DEFINIR, com candidata para Beauty/Admin SaaS e demais modulos fora do Nutri Pro.

## Atualizacao R48 extremium modo claro - 2026-06-25

- TASK-R48-006 concluida para aplicar acabamento premium tambem no modo claro.
- `globals.css` passou a definir acentos elegantes em `:root` e regras `html:not(.dark)` para textos, titulos e icones.
- Icones em tiles no modo claro ganharam volume suave, brilho branco, sombra em camadas e hover com elevacao, escala e micro-rotacao.
- Textos e titulos no modo claro passaram a usar acentos clinico, operacional, atencao, critico e executivo de forma controlada.
- Chrome headless autenticado confirmou modo `light`, 38 tiles de icone premium, 6 cores de icone, 7 cores distintas de texto e sombra premium ativa.
- Evidencia local: `.codex-run/visual-audits/R48-light-mode-premium/01-after-light-premium-icons.png`.
- Testes executados: `npm.cmd run test:r48:theme-mode-toggle`, `npm.cmd run test:r48:nutri-premium-modules`, `npm.cmd run test:r47:nutri-dashboard`, `npm.cmd run typecheck` e `npm.cmd run build`.
- Proxima release recomendada: A_DEFINIR, com candidata para Beauty/Admin SaaS e demais modulos fora do Nutri Pro.

## Atualizacao R48 menu principal premium - 2026-06-25

- TASK-R48-007 concluida para refinar os icones do menu principal com hover 3D elegante e leve.
- `MenuPrincipal` e `NavegacaoMobile` passaram a marcar itens, icones e labels com contratos `data-atp-menu-*`.
- Foi criado o resolver `resolverTomMenuPrincipal` para aplicar tons semanticos clinico, operacional, atencao e executivo por secao.
- `globals.css` ganhou regras dedicadas para o menu, com tile proprio, glow controlado, pseudo-superficie no hover, elevacao `translateZ` e micro-rotacao no icone.
- Chrome headless com Chrome local confirmou hover real em modo escuro e claro: 12 itens, 12 icones, tons distintos e `matrix3d` no item Agenda.
- Evidencias locais: `.codex-run/visual-audits/R48-menu-icons-premium/01-menu-hover-dark.png` e `.codex-run/visual-audits/R48-menu-icons-premium/02-menu-hover-light.png`.
- Testes executados: `npm.cmd run test:r48:theme-mode-toggle`, `npm.cmd run test:r48:nutri-premium-modules`, `npm.cmd run test:r47:nutri-dashboard`, `npm.cmd run typecheck` e `npm.cmd run build`.
- Proxima release recomendada: A_DEFINIR, com candidata para UX Premium e Copywriting dos modulos Beauty/Admin SaaS.
