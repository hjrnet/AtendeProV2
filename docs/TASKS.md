# TASKS — AtendePro Profissional

Cada TASK é uma AI Work Order oficial. O agente só pode executar tasks listadas aqui e com arquivo correspondente em `docs/codex/tasks/`.

## R0 — Fundação técnica profissional

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-0001 | Configurar estrutura inicial do repositório | Criar base de arquivos, padrões e validação inicial. | CONCLUIDA |
| TASK-0002 | Validar Harness Profissional | Garantir AGENTS, comandos curtos, protocolo e status. | CONCLUIDA |
| TASK-0003 | Configurar Docker Compose com PostgreSQL | Subir PostgreSQL local e Mailpit. | CONCLUIDA |
| TASK-0004 | Criar backend Spring Boot base | Criar app Spring Boot com dependências base. | CONCLUIDA |
| TASK-0005 | Criar frontend Next.js base | Criar web com Next.js, Tailwind e shadcn/ui. | CONCLUIDA |
| TASK-0006 | Criar padrões de ambiente | Configurar .env, profiles e documentação local. | CONCLUIDA |
| TASK-0007 | Configurar Liquibase | Criar changelog master e primeira migration. | CONCLUIDA |
| TASK-0008 | Configurar OpenAPI/Swagger | Expor documentação da API. | CONCLUIDA |
| TASK-0009 | Criar shared kernel do backend | Money, Percentual, BaseId, datas, paginação. | CONCLUIDA |
| TASK-0010 | Criar padrão global de erros | BusinessException, ValidationException e handler. | CONCLUIDA |
| TASK-0011 | Criar padrão de testes backend | JUnit, Mockito, Testcontainers e smoke tests. | CONCLUIDA |
| TASK-0012 | Criar padrão de API client web | Fetch client, interceptors, erros e base URL. | CONCLUIDA |

## R1 — Auth, tenant e segurança

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-0101 | Criar módulo Auth | Estrutura hexagonal do módulo de autenticação. | CONCLUIDA |
| TASK-0102 | Cadastro de usuário bootstrap | Usuário inicial e senha segura para ambiente local. | CONCLUIDA |
| TASK-0103 | Login com JWT | Autenticação e emissão de access token. | CONCLUIDA |
| TASK-0104 | Refresh token | Renovação de sessão segura. | CONCLUIDA |
| TASK-0105 | Recuperação de senha | Fluxo de reset com token. | CONCLUIDA |
| TASK-0106 | Criar módulo Empresa/Tenant | Cadastro de empresas e isolamento base. | CONCLUIDA |
| TASK-0107 | Criar usuário administrador da empresa | Admin vinculado ao tenant. | CONCLUIDA |
| TASK-0108 | Contexto de tenant | Resolver tenant por token e request. | CONCLUIDA |
| TASK-0109 | Isolamento por tenant_id | Aplicar filtros e validações de tenant. | CONCLUIDA |
| TASK-0110 | Perfis e permissões | Roles e authorities base. | CONCLUIDA |
| TASK-0111 | Tela de login web | Login, botão demo e armazenamento seguro de token. | CONCLUIDA |
| TASK-0112 | Proteção de rotas web | Guardas e redirecionamento. | CONCLUIDA |

## R2 — Admin SaaS, planos e assinaturas

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-0201 | Criar módulo Admin SaaS | Base para gestão da plataforma. | CONCLUIDA |
| TASK-0202 | Dashboard Admin SaaS | MRR, empresas, trials e chamados. | CONCLUIDA |
| TASK-0203 | Gestão de empresas | Listar, detalhar, bloquear e observar empresas. | CONCLUIDA |
| TASK-0204 | Criar módulo de planos | Entidade Plano e regras de módulos. | CONCLUIDA |
| TASK-0205 | Planos padrão | Estudante, Start, Care, Nutri Pro, Beauty Pro, Biomed Pro, Fisio Pro, Business, Spaces, Premium. | CONCLUIDA |
| TASK-0206 | Plano Estudante | Limites e marca d'água acadêmica. | CONCLUIDA |
| TASK-0207 | Trial 30 dias | Trial com vencimento e conversão. | CONCLUIDA |
| TASK-0208 | Assinaturas | Status, upgrade, downgrade, cancelamento e bloqueio. | CONCLUIDA |
| TASK-0209 | Tela Admin de planos | CRUD e limites por plano. | CONCLUIDA |
| TASK-0210 | Dashboard de vendas | MRR, conversão, churn e planos vendidos. | CONCLUIDA |

## R3 — Núcleo operacional comum

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-0301 | Clientes/Pacientes | Cadastro e listagem multiárea. | CONCLUIDA |
| TASK-0302 | Agenda base | Agenda por profissional e sala. | CONCLUIDA |
| TASK-0303 | Serviços/Procedimentos | Cadastro genérico de serviços. | CONCLUIDA |
| TASK-0304 | Custos gerais | Custos fixos, variáveis e eventuais. | CONCLUIDA |
| TASK-0305 | Alimentação e transporte | Custos operacionais pessoais/profissionais. | CONCLUIDA |
| TASK-0306 | Estoque base | Produtos, lotes e validade. | CONCLUIDA |
| TASK-0307 | Equipamentos base | Valor, vida útil e manutenção. | CONCLUIDA |
| TASK-0308 | Dashboard da empresa | Indicadores operacionais iniciais. | CONCLUIDA |
| TASK-0309 | Busca e filtros globais | Busca em listas e filtros por categoria/status. | CONCLUIDA |
| TASK-0310 | UX premium operacional | Layout web moderno e responsivo. | CONCLUIDA |

## R4 — Custo real, precificação e relatórios

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-0401 | Módulo Precificação | Base hexagonal de cálculo. | CONCLUIDA |
| TASK-0402 | Calculadora de custo real | Insumos, sala, tempo, deslocamento, alimentação, taxas. | CONCLUIDA |
| TASK-0403 | Preço mínimo | Preço para não operar no prejuízo. | CONCLUIDA |
| TASK-0404 | Preço recomendado | Cálculo por margem desejada. | CONCLUIDA |
| TASK-0405 | Margem e lucro | Margem real, lucro estimado e alertas. | CONCLUIDA |
| TASK-0406 | Simulador de preço web | Tela completa com resultado. | CONCLUIDA |
| TASK-0407 | Histórico de simulações | Salvar e editar simulações. | CONCLUIDA |
| TASK-0408 | Relatório imprimível/PDF | PDF de precificação e composição de custos. | CONCLUIDA |
| TASK-0409 | Dashboard de precificação | Indicadores e gráficos. | CONCLUIDA |
| TASK-0410 | Dados demo realistas | Procedimentos e simulações por área. | CONCLUIDA |

## R5 — Sublocação e Spaces

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-0501 | Módulo Spaces | Base para salas, cadeiras, cabines e recursos. | CONCLUIDA |
| TASK-0502 | Cadastro de recursos | Salas, cadeiras, cabines e equipamentos. | CONCLUIDA |
| TASK-0503 | Custo por hora de espaço | Rateio por disponibilidade e custos fixos. | CONCLUIDA |
| TASK-0504 | Pacotes de sublocação | Hora, turno, diária, mensal, fixo + percentual. | CONCLUIDA |
| TASK-0505 | Simulação do parceiro | Lucro do profissional que subloca. | CONCLUIDA |
| TASK-0506 | Agenda de ocupação | Disponibilidade de recursos. | CONCLUIDA |
| TASK-0507 | Relatório de sublocação | PDF e indicadores. | CONCLUIDA |

## R6 — Documentos profissionais e carimbo

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-0601 | Módulo Documento Profissional | Base de documentos com histórico. | CONCLUIDA |
| TASK-0602 | Carimbo profissional | Conselho, UF, número, assinatura e clínica. | CONCLUIDA |
| TASK-0603 | Geração de PDF | Templates e exportação. | CONCLUIDA |
| TASK-0604 | QR Code de validação | Validação pública limitada. | CONCLUIDA |
| TASK-0605 | Marca d'água Plano Estudante | Documento acadêmico sem validade profissional. | CONCLUIDA |
| TASK-0606 | Modelos de documentos gerais | Declaração, relatório, termo, orientação, recibo. | CONCLUIDA |
| TASK-0607 | Histórico e versionamento | Substituição, cancelamento e auditoria. | CONCLUIDA |

## R7 — Verticais profissionais

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-NUTRI-001 | Estruturar requisitos completos do Nutri Pro | Especificação oficial a partir da descrição e referências visuais, sem implementação técnica. | CONCLUIDA |
| TASK-AGD-001 | Estruturar módulo Agenda do AtendePro | Especificação funcional, regras, UX, entidades e backlog da agenda comum. | CONCLUIDA |
| TASK-0701 | Nutri Pro | Plano alimentar, diário, exames, suplementação e CRN. | CONCLUIDA |
| TASK-0702 | Beauty Pro | Protocolos, fotos, termos, pacotes e salão. | CONCLUIDA |
| TASK-0703 | Biomed Pro | CRBM, habilitações, rastreabilidade e estética biomédica. | CONCLUIDA |
| TASK-0704 | Fisio Pro | CREFITO, avaliação, plano terapêutico e evolução por sessão. | CONCLUIDA |
| TASK-0705 | Psico Pro futuro | Documentos psicológicos e evolução, respeitando escopo futuro. | CONCLUIDA |
| TASK-0706 | Fono Pro futuro | Relatórios, laudos e acompanhamento. | CONCLUIDA |
| TASK-0707 | Farmácia Clínica futuro | Serviços clínicos e documentos CRF. | CONCLUIDA |
| TASK-0708 | Odonto Pro futuro | Documentos odontológicos e CRO. | CONCLUIDA |

## R8 — Fundação de experiência profissional do SaaS

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-UX-001 | Redesenhar shell, navegação e experiência responsiva do AtendePro | Shell profissional responsivo, navegação real por área, progressive disclosure e acabamento premium. | CONCLUIDA |
| TASK-0801 | Portal do cliente web | Agenda, documentos e evolução. | CONCLUIDA |
| TASK-0802 | App Expo base | Estrutura mobile. | CONCLUIDA |
| TASK-0803 | App do cliente/paciente | Agenda, documentos, diário, fotos e mensagens. | CONCLUIDA |
| TASK-0804 | App do profissional | Agenda do dia, mensagens e acompanhamento. | CONCLUIDA |
| TASK-0805 | Notificações push | Lembretes e eventos. | CONCLUIDA |
| TASK-0806 | Experiência mobile premium | Design app-like. | CONCLUIDA |

## R9 — Suporte, central de ajuda, comunicação e refinamentos de experiência

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-0901 | Módulo Chamados | Abertura e acompanhamento de suporte. | CONCLUIDA |
| TASK-0902 | Painel Admin de Suporte | Caixa de entrada, prioridade e status. | CONCLUIDA |
| TASK-0903 | Central de ajuda | Artigos, FAQ e tutoriais. | CONCLUIDA |
| TASK-0904 | Feedback e roadmap | Pedidos de melhoria e priorização. | CONCLUIDA |
| TASK-0905 | Notificações internas | Eventos, avisos e alertas. | CONCLUIDA |
| TASK-R9-001 | Destacar visualmente simulações em alerta na Precificação | Alertas visuais, badges, ícones e filtros para identificar simulações saudáveis, com margem baixa ou em prejuízo. | CONCLUIDA |
| TASK-R9-002 | Criar menu rápido de ações principais do Nutri Pro | Especificar menu rápido no prontuário nutricional, priorizando gastos energéticos, exames laboratoriais e plano alimentar. | CONCLUIDA |
| TASK-R9-003 | Corrigir acentuação e textos em português do sistema | Revisar textos visíveis, labels, botões, estados vazios e microcopy para português brasileiro correto. | CONCLUIDA |
| TASK-R9-004 | Popular ambiente demo com usuários, planos e simulações realistas | Seed local/demo com empresas, usuários, planos, pacientes, procedimentos, simulações e documentação de logins fictícios. | CONCLUIDA |

## R10 — Nutri Pro, Beauty Pro e comercial

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-NUTRI-002 | Criar módulo Nutri Pro operacional | Backend hexagonal, rotas web e base de domínio para Nutri Pro real. | CONCLUIDA |
| TASK-NUTRI-003 | Criar prontuário nutricional e menu rápido funcional | Perfil nutricional do paciente com ações rápidas reais. | CONCLUIDA |
| TASK-NUTRI-004 | Criar avaliação antropométrica e gasto energético | Registrar avaliação, IMC, TMB/GEB/GET e metas. | CONCLUIDA |
| TASK-NUTRI-005 | Criar plano alimentar com refeições, alimentos e suplementos | Plano alimentar operacional com refeições, alimentos personalizados, suplementos e macros iniciais. | CONCLUIDA |
| TASK-NUTRI-006 | Criar documentos, exames, prescrições e dashboard Nutri Pro | Solicitações, prescrições, PDF com CRN/carimbo e indicadores da vertical. | CONCLUIDA |
| TASK-BEAUTY-001 | Criar módulo Beauty Pro operacional | Backend hexagonal, rotas web e base de domínio para estética/beleza real. | CONCLUIDA |
| TASK-BEAUTY-002 | Criar ficha estética, anamnese e avaliação | Perfil estético do cliente com anamnese, objetivos, contraindicações e registros iniciais. | CONCLUIDA |
| TASK-BEAUTY-003 | Criar protocolos, sessões e evolução Beauty Pro | Protocolos faciais/corporais, pacote de sessões, execução e evolução. | CONCLUIDA |
| TASK-BEAUTY-004 | Criar termos, fotos placeholder, produtos/lotes e dashboard Beauty Pro | Termos, rastreabilidade simples, evidências seguras sem fotos reais e indicadores da vertical. | CONCLUIDA |
| TASK-BEAUTY-005 | Integrar Beauty Pro com agenda, precificação e experiência web | Tela operacional completa, agenda, serviços, custos e precificação integrados. | CONCLUIDA |
| TASK-1001 | Landing page pública | Produto, dor, solução e CTA. | CONCLUIDA |
| TASK-1002 | Páginas por vertical | Nutri, Estética, Biomed, Fisio, Spaces. | CONCLUIDA |
| TASK-1003 | Página de planos | Comparação e trial 30 dias. | CONCLUIDA |
| TASK-1004 | Calculadora gratuita | Lead magnet de preço ideal. | CONCLUIDA |
| TASK-1005 | Formulário de lead | Captação de interessados. | CONCLUIDA |
| TASK-1006 | Corrigir responsividade do hero e painel operacional público | Ajustar layout da landing para evitar sobreposição/desalinhamento do painel operacional ao mudar tamanho da tela, mantendo experiência premium em mobile, tablet e desktop. | CONCLUIDA |
| TASK-1007 | Redesenhar workspace profissional Nutri Pro e navegação por perfil | Refatorar a experiência interna do profissional para abrir Nutri Pro como área principal do usuário de nutrição, ocultar verticais sem sentido para o perfil, trocar conteúdo por navegação real e corrigir desalinhamentos do painel operacional. | CONCLUIDA |
| TASK-1008 | Refatorar UX Nutri Pro com telas dedicadas e submenus limpos | Separar Início, Agenda, Pacientes, Prontuário, Plano alimentar, Avaliações e Documentos em telas reais, com submenus, menos poluição visual, sem conteúdo abrindo ao lado/abaixo e com layout responsivo organizado. | CONCLUIDA |
| TASK-1009 | Refatorar UX Beauty Pro com telas dedicadas e submenus limpos | Aplicar ao Beauty Pro a mesma organização aprovada no Nutri Pro, separando início, agenda/preços, clientes, ficha estética, protocolos/sessões, termos/evidências/produtos, precificação e busca em telas focadas, com submenus e layout responsivo sem empilhamento vertical poluído. | CONCLUIDA |
| TASK-1010 | Ativar ações operacionais do Nutri Pro, cadastro de paciente e criação de agenda | Tornar ações prioritárias e próximas evoluções clicáveis, cadastrar paciente Nutri, criar agendamento Nutri e ajustar a usabilidade sem poluir ou desalinhavar o workspace. | CONCLUIDA |
| TASK-1011 | Ajustar espaçamento vertical excessivo do hero público | Reduzir o vazio acima e abaixo do bloco principal da landing, mantendo proporção premium, painel operacional alinhado e responsividade em desktop, tablet e mobile. | CONCLUIDA |

## R11 — IA, automações e integrações

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-1101 | IA de precificação | Sugestões e alertas assistidos. | CONCLUIDA |
| TASK-1102 | IA de suporte | Respostas e triagem de chamados. | CONCLUIDA |
| TASK-1103 | WhatsApp futuro | Integração oficial quando configurada. | CONCLUIDA |
| TASK-1104 | Pagamentos | Integração futura com gateway. | CONCLUIDA |
| TASK-1105 | Assinatura digital avançada | ICP-Brasil/ferramenta parceira futura. | CONCLUIDA |

## R12 — Escala, observabilidade e produção

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-1201 | CI/CD | GitHub Actions. | CONCLUIDA |
| TASK-1202 | Observabilidade | Logs estruturados, métricas e traces. | CONCLUIDA |
| TASK-1203 | Backups e restore | Estratégia de banco. | CONCLUIDA |
| TASK-1204 | Hardening de segurança | Headers, rate limit e auditoria. | CONCLUIDA |
| TASK-1205 | Deploy produção | Ambiente cloud/VPS. | CONCLUIDA |

## R13 — Portal do cliente web

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-0801 | Portal do cliente web | Agenda, documentos e evolução. | CONCLUIDA |

## R14 — Alinhamento funcional e completude do produto

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-R14-001 | Correção de governança de conclusão e contrato de status de funcionalidades futuras | Corrigir inconsistências entre plano e estado real de entrega e criar contrato de status funcional. | CONCLUIDA |
| TASK-R14-002 | Inventário técnico de lacunas e estabilização de verticais futuras | Mapear catálogo vs operação real e definir escopo mínimo operacional por vertical futura. | CONCLUIDA |
| TASK-R14-003 | Conectar autenticação e shell mobile ao backend real | Login, sessão segura, tenant/empresa e shell mobile com estado real. | CONCLUIDA |
| TASK-R14-004 | Conectar fluxos mobile a dados reais | Agenda, clientes, documentos, diário, mensagens e carteira profissional consumindo APIs reais. | CONCLUIDA |

## R15 — Beauty Pro estoque, validade e margem operacional

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-BEAUTY-006 | Estoque Beauty completo no workspace | Cadastro e listagem de produtos, lotes, validade, quantidade, custo unitário, estoque mínimo, filtros por vencimento e estado vazio. | CONCLUIDA |
| TASK-BEAUTY-007 | Movimentações e baixa automática de produtos | Entrada, ajuste, saída manual e baixa por sessão/protocolo, preservando histórico por produto, cliente, profissional e atendimento. | CONCLUIDA |
| TASK-BEAUTY-008 | Painel de validade, ruptura e consumo | Alertas de produto vencido, vence em 7/15/30 dias, estoque baixo, consumo por procedimento e impacto na margem. | CONCLUIDA |
| TASK-BEAUTY-009 | Kits de insumos por procedimento | Configurar produtos esperados por protocolo/serviço para estimar custo, sugerir baixa e alertar divergências. | CONCLUIDA |
| TASK-BEAUTY-010 | Demo Beauty com estoque realista | Produtos, lotes, validades próximas, vencidos, estoque baixo, pacotes e sessões para apresentação comercial. | CONCLUIDA |

## R16 — Pós-venda moderno para Nutri Pro e Beauty Pro

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-CRM-001 | Núcleo de relacionamento e pós-venda | Carteira de clientes/pacientes, status de acompanhamento, retorno recomendado, aniversários, faltas e clientes inativos. | CONCLUIDA |
| TASK-CRM-002 | Tarefas e lembretes pós-atendimento | Tarefas automáticas por evento de agenda, sessão, plano alimentar, protocolo, retorno e ausência. | CONCLUIDA |
| TASK-CRM-003 | Templates de mensagem e WhatsApp-ready | Mensagens manuais com variáveis, link direto de WhatsApp, histórico de contato e preparo para integração oficial futura. | CONCLUIDA |
| TASK-CRM-004 | NPS e pesquisa de satisfação | Pesquisa pós-consulta/procedimento, registro de nota, comentário e alerta de insatisfação. | CONCLUIDA |
| TASK-CRM-005 | Segmentação e campanhas simples | Filtros por área, serviço, pacote, risco de abandono, produto usado, plano ativo e última consulta. | CONCLUIDA |
| TASK-CRM-006 | Dashboard de pós-venda | Retornos pendentes, reativações, faltas, NPS, clientes sem contato e oportunidades de recorrência. | CONCLUIDA |

## R17 — Nutri Pro experiência do paciente e acompanhamento contínuo

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-NUTRI-007 | Publicar plano alimentar no portal/app do paciente | Plano ativo, refeições, horários, suplementos, observações e histórico de versões. | CONCLUIDA |
| TASK-NUTRI-008 | Lista de compras do plano alimentar | Geração por plano, agrupamento por categoria, edição e compartilhamento com o paciente. | CONCLUIDA |
| TASK-NUTRI-009 | Diário alimentar do paciente | Registro de refeição por texto e evidência segura, status de revisão e visão do nutricionista. | CONCLUIDA |
| TASK-NUTRI-010 | Metas, lembretes e evolução do paciente | Hidratação, refeições, peso, medidas, metas semanais e linha do tempo. | CONCLUIDA |
| TASK-NUTRI-011 | Recados/chat operacional Nutri | Troca de mensagens assíncronas entre paciente e nutricionista, com status de leitura e contexto do acompanhamento. | CONCLUIDA |
| TASK-NUTRI-012 | Acompanhamento Nutri no mobile real | Conectar agenda, plano, diário, mensagens e notificações aos endpoints reais. | CONCLUIDA |

## R18 — Nutri Pro plano alimentar avançado e produtividade clínica

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-NUTRI-013 | Banco de alimentos e suplementos | Alimentos padrão, alimentos personalizados, suplementos, composição nutricional e origem do item. | CONCLUIDA |
| TASK-NUTRI-014 | Editor avançado de plano alimentar | Duplicar plano, versionar, arquivar, substituir, reorganizar refeições e salvar modelos. | CONCLUIDA |
| TASK-NUTRI-015 | Substituições e equivalências alimentares | Lista de substituições por refeição, por objetivo e por restrição alimentar. | CONCLUIDA |
| TASK-NUTRI-016 | Receitas e materiais educativos | Biblioteca de receitas, orientações, materiais por objetivo e anexos ao plano. | CONCLUIDA |
| TASK-NUTRI-017 | Antropometria e exames avançados | Circunferências, dobras, bioimpedância, comparação longitudinal e histórico de exames. | CONCLUIDA |
| TASK-NUTRI-018 | Relatórios nutricionais gerenciais | Pacientes ativos, evolução, adesão, planos emitidos, retornos e perfil da carteira. | CONCLUIDA |

## R19 — Growth, inteligência e refinamento comercial das duas verticais

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-GROWTH-001 | Funil de leads por vertical | Captação, origem, etapa, conversão em cliente/paciente e vínculo com agenda. | CONCLUIDA |
| TASK-GROWTH-002 | IA assistida para pós-venda | Sugestões de mensagem, risco de abandono, retorno recomendado e oportunidade de pacote. | CONCLUIDA |
| TASK-GROWTH-003 | Indicadores de negócio por vertical | Faturamento previsto, ocupação, recorrência, margem, recompra e ticket médio. | CONCLUIDA |
| TASK-GROWTH-004 | Apresentações demo por perfil | Roteiros e dados demo para Nutri, Beauty, gestor e investidor. | CONCLUIDA |
## R20 — Growth UI e comando comercial

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-R20-001 | Tela Growth no web app | Funil visual de leads por vertical, filtros, cadastro rápido, atualização de etapa e vínculo com cliente/agenda. | CONCLUIDA |
| TASK-R20-002 | Dashboard executivo Nutri/Beauty | Cards e gráficos para faturamento previsto, agenda futura, ticket médio, margem, recompra e recorrência. | CONCLUIDA |
| TASK-R20-003 | Central de pós-venda assistida | Tela com clientes em risco, mensagem sugerida, oportunidade de pacote e ação recomendada. | CONCLUIDA |
| TASK-R20-004 | Modo apresentação/demo navegável | Experiência guiada para apresentar Nutri, Beauty, gestor e investidor usando roteiros e dados demo. | CONCLUIDA |

## R21 — Beauty Pro estoque avançado, compras e margem real

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-R21-001 | Reposição e pedidos de compra Beauty | Sugestão de reposição, lista de compras por estoque mínimo/validade e controle de status do pedido. | CONCLUIDA |
| TASK-R21-002 | Fornecedores e custo por lote | Cadastro de fornecedores, histórico de custo por lote, comparação de preço e rastreabilidade de compra. | CONCLUIDA |
| TASK-R21-003 | Rotina operacional de validade | Ações para produtos vencendo/vencidos, descarte, bloqueio de uso e checklist semanal. | CONCLUIDA |
| TASK-R21-004 | Margem real por procedimento Beauty | Relatório cruzando kits, baixa de produtos, preço do serviço, custo real e lucro por procedimento/pacote. | CONCLUIDA |

## R22 — Nutri Pro engajamento, evolução e retenção

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-R22-001 | Painel de adesão do paciente Nutri | Consolidar diário, metas, plano alimentar, mensagens e alertas de baixa adesão. | CONCLUIDA |
| TASK-R22-002 | Evolução clínica visual Nutri | Gráficos longitudinais de peso, medidas, exames, metas e comparação de períodos. | CONCLUIDA |
| TASK-R22-003 | Renovação e retorno inteligente Nutri | Fluxo de renovação de plano, retorno recomendado, pacotes de acompanhamento e mensagens assistidas. | CONCLUIDA |
| TASK-R22-004 | Biblioteca profissional Nutri exportável | Materiais, receitas e orientações com vínculo ao plano, carimbo profissional e exportação segura. | CONCLUIDA |

## R23 — Mobile real paciente/profissional

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-R23-001 | Resolver login e shell mobile real | Conectar autenticação, sessão, tenant e shell Expo ao backend real, fechando a dívida da R14 mobile. | CONCLUIDA |
| TASK-R23-002 | App paciente real Nutri/Beauty | Agenda, plano/rotina, pós-venda, mensagens e documentos consumindo APIs reais. | CONCLUIDA |
| TASK-R23-003 | App profissional real | Agenda do dia, clientes prioritários, tarefas, checklists e ações rápidas para Nutri/Beauty. | CONCLUIDA |
| TASK-R23-004 | Notificações e resiliência mobile | Preparar push/local notifications, estados offline básicos, loading, erro e retry. | CONCLUIDA |

## R24 — Comercialização SaaS, onboarding e métricas admin

| Task | Nome | Descrição | Status |
|---|---|---|---|
| TASK-R24-001 | Checkout e assinatura self-service | Preparar fluxo de escolha de plano, trial, upgrade/downgrade e integração futura com gateway real. | CONCLUIDA |
| TASK-R24-002 | Onboarding guiado de empresa | Wizard de configuração inicial por vertical, usuários, serviços, agenda e dados demo opcionais. | CONCLUIDA |
| TASK-R24-003 | Métricas SaaS no Admin | MRR, churn, trials, conversão, planos ativos, vertical de maior tração e alertas operacionais. | CONCLUIDA |
| TASK-R24-004 | Ambiente demo/reset por perfil | Gerar e resetar dados demo seguros para Nutri, Beauty, gestor, investidor e suporte. | CONCLUIDA |
## R25 — Mobile seguro por usuario autenticado

| Task | Nome | Descricao | Status |
| --- | --- | --- | --- |
| TASK-R25-001 | Contrato backend mobile/me | Endpoint dedicado para perfil mobile autenticado, empresa ativa e vinculos de cliente/paciente por tenant. | CONCLUIDA |
| TASK-R25-002 | Mobile consumir perfil seguro | App Expo usa `/api/mobile/me` e evita fallback para primeiro paciente quando usuario exige vinculo de cliente. | CONCLUIDA |
| TASK-R25-003 | Formalizar backlog e status R25 | Registrar R25 em tasks, roadmap, release status e session state. | CONCLUIDA |
| TASK-R25-004 | Validacao, commit e merge R25 | Validar backend/mobile, smoke test, commit, push e merge para develop. | CONCLUIDA |

## R26 — Reset demo backend controlado por perfil

| Task | Nome | Descricao | Status |
| --- | --- | --- | --- |
| TASK-R26-001 | Endpoint local de reset demo controlado | Criar contrato backend local para reset demo por perfil, idempotente e sem deletes destrutivos. | CONCLUIDA |
| TASK-R26-002 | Cockpit Admin SaaS executar reset demo | Conectar Admin SaaS ao reset backend e mostrar status, etapas, ambiente e credenciais. | CONCLUIDA |
| TASK-R26-003 | Testes e validacao R26 | Validar backend/web e smoke test autenticado do endpoint local. | CONCLUIDA |
| TASK-R26-004 | Sincronizacao GitHub e merge R26 | Criar PR, mergear em develop e sincronizar issues/milestone R26. | CONCLUIDA |

## R27 — Observability e sincronizacao GitHub automatica

| Task | Nome | Descricao | Status |
| --- | --- | --- | --- |
| TASK-R27-001 | Finalizador GitHub de release | Criar script seguro para fechar issues/milestone de release concluida a partir do estado local. | CONCLUIDA |
| TASK-R27-002 | Atualizar sync de GitHub Projects | Ampliar script existente para releases recentes e labels dinamicas por release. | CONCLUIDA |
| TASK-R27-003 | Documentar rotina anti-divergencia | Documentar uso do finalizador em GitHub Projects e Observability. | CONCLUIDA |
| TASK-R27-004 | Validar e aplicar R27 | Validar dry-run, mergear e usar o proprio finalizador para fechar R27. | CONCLUIDA |
## R28 — Auditoria operacional Admin SaaS

| Task | Nome | Descricao | Status |
| --- | --- | --- | --- |
| TASK-R28-001 | Trilha persistente de auditoria admin | Criar eventos persistidos para acoes administrativas sensiveis no Admin SaaS. | CONCLUIDA |
| TASK-R28-002 | Endpoint de auditoria operacional | Expor resumo, checklist e eventos recentes em `/api/admin-saas/auditoria/operacional`. | CONCLUIDA |
| TASK-R28-003 | Painel web Auditoria R28 | Adicionar aba Admin SaaS com indicadores, checklist e trilha de eventos. | CONCLUIDA |
| TASK-R28-004 | Documentacao, validacao e sincronizacao R28 | Atualizar docs, validar auditoria documental e preparar sync GitHub. | CONCLUIDA |

## R29 — Gateway real de assinaturas e pagamentos

| Task | Nome | Descricao | Status |
| --- | --- | --- | --- |
| TASK-R29-001 | Formalizar governanca R29 e politica de push manual | Cadastrar R29, corrigir auditoria anti-divergencia e reconciliar push manual nos documentos centrais. | CONCLUIDA |
| TASK-R29-002 | Definir provedor e contrato tecnico do gateway | Escolher provedor, desenhar contrato backend/webhooks, variaveis de ambiente, modo sandbox e criterios de aceite antes de implementar cobranca real. | CONCLUIDA |

## R30 — Pagamentos sandbox com arquitetura hexagonal

| Task | Nome | Descricao | Status |
| --- | --- | --- | --- |
| TASK-R30-001 | Criar modulo pagamento sandbox | Implementar base hexagonal de pagamentos em sandbox usando contrato R29, sem cobranca real. | CONCLUIDA |

## R31 — Admin SaaS Web com pagamentos sandbox

| Task | Nome | Descricao | Status |
| --- | --- | --- | --- |
| TASK-R31-001 | Integrar cockpit Admin SaaS ao pagamento sandbox | Expor consulta de pagamentos sandbox no backend, conectar API client web e permitir checkout/webhook sandbox no cockpit Admin SaaS. | CONCLUIDA |

## R32 — Observabilidade e reconciliação de pagamentos sandbox

| Task | Nome | Descricao | Status |
| --- | --- | --- | --- |
| TASK-R32-001 | Implementar observabilidade e reconciliação sandbox | Criar painéis de indicadores, listagem de divergências, reconhecimento seguro e contrato de consulta para reconciliação de pagamentos sandbox no Admin SaaS. | CONCLUIDA |

## R33 — Reconciliação em lote da observabilidade de pagamentos sandbox

| Task | Nome | Descrição | Status |
| --- | --- | --- | --- |
| TASK-R33-001 | Implementar reconciliação em lote de pagamentos sandbox | Implementar endpoint e operação em lote para reconciliação automática de divergências com filtros e resumo operacional no Admin SaaS (sem impacto financeiro real). | CONCLUIDA |

## R34 — Exportação da observabilidade de pagamentos sandbox

| Task | Nome | Descrição | Status |
| --- | --- | --- | --- |
| TASK-R34-001 | Exportar observabilidade de pagamentos sandbox em CSV | Implementar exportação de observabilidade em CSV com filtros e integração no painel de pagamentos do Admin SaaS. | CONCLUIDA |

## R35 — Consulta temporal da observabilidade de pagamentos sandbox

| Task | Nome | Descrição | Status |
| --- | --- | --- | --- |
| TASK-R35-001 | Filtrar observabilidade de pagamentos sandbox por período | Adicionar filtros de data início/data fim na consulta e exportação da observabilidade, refletidos no frontend e validados no backend. | CONCLUIDA |

## R36 — Saúde operacional da observabilidade de pagamentos sandbox

| Task | Nome | Descrição | Status |
| --- | --- | --- | --- |
| TASK-R36-001 | Exibir saúde operacional da observabilidade sandbox | Definir indicador de saúde (`SAUDAVEL`, `ATENCAO`, `CRITICO`) com thresholds, resumo e integração no painel do Admin SaaS. | CONCLUIDA |

## R37 — Beauty IA rumo a produto vendavel

| Task | Nome | Descricao | Status |
| --- | --- | --- | --- |
| TASK-R37-001 | Reposicionar Beauty IA como produto vendavel | Formalizar foco comercial Beauty IA, matriz funcional vendavel, copiloto financeiro seguro, roteiro demo e primeira experiencia web orientada a lucro real por procedimento. | CONCLUIDA |

## R38 — Onboarding e ativacao Beauty IA

| Task | Nome | Descricao | Status |
| --- | --- | --- | --- |
| TASK-R38-001 | Formalizar R38 e backlog oficial | Registrar release, roadmap, tasks e estado operacional para onboarding Beauty IA sem implementar UI ainda. | CONCLUIDA |
| TASK-R38-002 | Criar Wizard Beauty IA | Implementar fluxo guiado com etapas de negocio, procedimento, produto/custo, kit e resultado para levar ao primeiro calculo util. | CONCLUIDA |
| TASK-R38-003 | Cadastro rapido de procedimento | Criar entrada focada em nome, categoria, duracao, preco atual e margem alvo padrao. | CONCLUIDA |
| TASK-R38-004 | Cadastro rapido de produto e custo | Criar entrada simplificada para produto, unidade, custo, quantidade, estoque minimo e validade opcional. | CONCLUIDA |
| TASK-R38-005 | Kit simplificado por procedimento | Permitir vincular produtos/descartaveis ao procedimento e calcular custo real por sessao. | CONCLUIDA |
| TASK-R38-006 | Resultado de lucro real e relatorio | Exibir custo real, lucro, margem, preco minimo, preco recomendado e CTA para relatorio/PDF. | CONCLUIDA |
| TASK-R38-007 | Empty states acionaveis do Lucro Real | Melhorar estados vazios com CTA `Calcular meu primeiro procedimento` e caminho para o wizard. | CONCLUIDA |
| TASK-R38-008 | Avaliar importacao CSV simples | Definir viabilidade e, se couber no escopo, preparar importacao leve de procedimentos/produtos para acelerar onboarding. | CONCLUIDA |

## R39 — Homologacao Comercial Beauty IA

| Task | Nome | Descricao | Status |
| --- | --- | --- | --- |
| TASK-R39-001 | Formalizar R39 e dividir backlog pos-R38 | Transformar o anexo pos-R38 em release oficial, backlog R39 e roadmap candidato pos-R39. | CONCLUIDA |
| TASK-R39-002 | Auditar jornada principal Beauty IA | Validar login, workspace, CTA, wizard, resultado, relatorio e proxima acao em fluxo completavel em ate 10 minutos. | CONCLUIDA |
| TASK-R39-003 | Reforcar resultado de lucro real como momento de valor | Melhorar diagnostico financeiro com preco atual, custo real, lucro, margem, preco minimo, recomendado, diferenca e status acionavel. | CONCLUIDA |
| TASK-R39-004 | Transformar relatorio em material vendavel | Evoluir relatorio/PDF para decisao profissional com resumo executivo, detalhamento de custos, recomendacao e identidade Beauty IA. | CONCLUIDA |
| TASK-R39-005 | Ajustar Painel de Lucro Real pos-onboarding | Criar cards acionaveis para margem, prejuizo, estoque/validade, pacotes, retorno e oportunidades de reajuste. | CONCLUIDA |
| TASK-R39-006 | Formalizar Copiloto de Lucro seguro | Definir UX, contratos e guardrails para IA financeira/operacional que explica dados calculados sem recomendacao clinica. | CONCLUIDA |
| TASK-R39-007 | Blindar demo comercial Beauty IA | Revisar historia demo, dados, reset, procedimentos, produtos, pacotes e alertas para apresentacao comercial em 10 minutos. | CONCLUIDA |
| TASK-R39-008 | Ajustar landing e promessa comercial Beauty IA | Reposicionar landing publica para dor de lucro real, prova visual, CTA de piloto e foco Beauty sem misturar verticais. | CONCLUIDA |
| TASK-R39-009 | Definir planos comerciais Beauty | Documentar Beauty Start, Beauty Pro e Beauty Clinic como hipoteses comerciais para piloto, sem travar preco final. | CONCLUIDA |
| TASK-R39-010 | Definir analytics de ativacao e uso | Planejar eventos e metricas de ativacao, valor percebido, retencao inicial, conversao e metrica norte. | CONCLUIDA |
| TASK-R39-011 | Criar checklist de piloto pago e fechar R39 | Consolidar criterios para 3 a 5 pilotos Beauty, perguntas de validacao, riscos e fechamento documental da release. | CONCLUIDA |

## R40 — Producao Controlada, LGPD e Seguranca

| Task | Nome | Descricao | Status |
| --- | --- | --- | --- |
| TASK-R40-001 | Formalizar R40 e backlog oficial | Cadastrar a release de producao controlada, LGPD e seguranca antes de qualquer uso com dados reais. | CONCLUIDA |
| TASK-R40-002 | Checklist real de producao controlada | Criar checklist operacional para piloto com dados reais, separando criterios tecnicos, juridicos, suporte e rollback. | CONCLUIDA |
| TASK-R40-003 | Termos, politica de privacidade e consentimento | Criar documentos e telas base para termos de uso, politica de privacidade e consentimento cliente/paciente. | CONCLUIDA |
| TASK-R40-004 | Exportacao, exclusao e anonimizacao de dados | Implementar fluxo seguro para exportar, excluir ou anonimizar dados pessoais quando aplicavel. | CONCLUIDA |
| TASK-R40-005 | Auditoria de acesso a dados sensiveis | Registrar e consultar acessos administrativos ou profissionais a dados sensiveis do piloto. | CONCLUIDA |
| TASK-R40-006 | Hardening de CORS, headers, rate limit, sessao e secrets | Revisar configuracoes de seguranca para ambiente de piloto controlado com dados reais. | CONCLUIDA |
| TASK-R40-007 | Separacao rigida de dados demo e producao | Blindar ambiente demo, seeds, reset local e flags para impedir mistura com dados reais. | CONCLUIDA |
| TASK-R40-008 | Politica de IA e minimizacao de dados sensiveis | Formalizar e aplicar guardrails de IA financeira/operacional com minima exposicao de dados pessoais. | CONCLUIDA |

## R41 — Piloto Pago Beauty

| Task | Nome | Descricao | Status |
| --- | --- | --- | --- |
| TASK-R41-001 | Formalizar R41 e backlog oficial | Cadastrar a release oficial de piloto pago Beauty IA, com tasks, release doc e estado operacional alinhados. | CONCLUIDA |
| TASK-R41-002 | Definir politica operacional de piloto pago | Criar contrato de conduicao do piloto, regras de adesao, elegibilidade, SLA, risco e rollback. | CONCLUIDA |
| TASK-R41-003 | Criar checklist de pilotos reais | Definir evidencia minima, etapas obrigatorias, critérios de entrada e bloqueios para piloto real pago Beauty IA. | CONCLUIDA |
| TASK-R41-004 | Definir funil demo -> piloto -> pago | Formalizar fluxos, gatilhos de migracao e regras de segurança entre funis. | CONCLUIDA |
| TASK-R41-005 | Definir metricas de ativacao | Formalizar indicadores de funil, sucesso, ROI inicial, retencao e saude de uso por cliente. | CONCLUIDA |
| TASK-R41-006 | Definir trilha operacao e suporte | Definir governanca semanal de CS/suporte, alertas, SLA e resposta a incidentes no piloto pago. | CONCLUIDA |
| TASK-R41-007 | Definir dashboard de acompanhamento | Especificar painel executivo e operacional para acoes de onboarding, funil, metricas e riscos. | CONCLUIDA |
| TASK-R41-008 | Aprovar R41 e preparar transicao | Consolidar criterios de go/no-go e publicar o encerramento da release sem implementacao tecnica ainda. | CONCLUIDA |

## R42 — Pagamento Real e Comercializacao Self-Service

| Task | Nome | Descricao | Status |
| --- | --- | --- | --- |
| TASK-R42-001 | Formalizar R42 e backlog oficial | Cadastrar a release de pagamento real e self-service, atualizando governanca e backlog oficial com criterio anti-divergencia. | CONCLUIDA |
| TASK-R42-002 | Definir arquitetura de cobranca com flag de producao | Documentar arquitetura de upgrade do sandbox para produção controlada com feature flag e separacao de ambiente. | CONCLUIDA |
| TASK-R42-003 | Definir fluxo de checkout real e recorrencia | Definir estados de assinatura, ciclo de cobrança, tentativa de pagamento e transições de pagamento recorrente. | CONCLUIDA |
| TASK-R42-004 | Formalizar webhooks reais e idempotencia | Definir contratos de webhook reais, validacao, assinatura de evento, idempotencia e rota de fallback de reconciliação. | CONCLUIDA |
| TASK-R42-005 | Definir tratamento de inadimplencia | Definir regras de atraso, bloqueio automatico preventivo e retentativas com comunicação operacional. | CONCLUIDA |
| TASK-R42-006 | Definir bloqueio e desbloqueio por assinatura | Formalizar comando operacional de bloqueio, reversao e trilha de decisão para acesso do cliente e serviços. | CONCLUIDA |
| TASK-R42-007 | Definir extrato por empresa e reconsolidacao financeira | Documentar extrato operacional por empresa, consolidacoes esperadas e regras de visibilidade por perfil. | CONCLUIDA |
| TASK-R42-008 | Definir logs financeiros e auditoria de cobrança | Definir eventos, payloads e trilha mínima para auditoria de checkout, assinatura, webhook e status financeiros. | CONCLUIDA |
| TASK-R42-009 | Aprovar R42 e preparar transicao | Consolidar go/no-go de R42, atualizar estado operacional e preparar entrada na R43. | CONCLUIDA |

## R43 — Retencao, Comunicacao e Pos-venda Beauty

| Task | Nome | Descricao | Status |
| --- | --- | --- | --- |
| TASK-R43-001 | Formalizar R43 e backlog oficial | Cadastrar a release de retenção com objetivo de aumentar recorrência e valor percebido pós onboarding. | CONCLUIDA |
| TASK-R43-002 | Definir fluxo de retorno recomendado | Documentar regras de retorno recomendado por perfil, etapa e risco de churn. | CONCLUIDA |
| TASK-R43-003 | Definir reativacao de clientes sem procedimento recente | Definir critérios, gatilhos e jornada para recuperar clientes em risco de inatividade. | CONCLUIDA |
| TASK-R43-004 | Formalizar comunicacao WhatsApp-ready | Definir templates, timing e trilha operacional para mensagem orientada a retorno/comercial sem automação opaca. | CONCLUIDA |
| TASK-R43-005 | Formalizar renovacao de pacotes | Definir regras de renovações, lembretes, retenção e impacto em visibilidade de valor. | CONCLUIDA |
| TASK-R43-006 | Definir alertas por estoque, validade e margem | Formalizar alertas inteligentes de risco operacional e impacto financeiro por procedimento. | CONCLUIDA |
| TASK-R43-007 | Definir oportunidades comerciais por agenda, pacote e consumo | Definir sugestões comerciais e priorização com base em dados de agenda, consumo e pacote. | CONCLUIDA |
| TASK-R43-008 | Aprovar R43 e preparar transicao | Consolidar go/no-go de R43 e preparar transição para R44. | CONCLUIDA |

## R44 — Nutri como segunda vertical comercial

| Task | Nome | Descricao | Status |
| --- | --- | --- | --- |
| TASK-R44-001 | Formalizar R44 e backlog oficial | Cadastrar a release Nutri comercial como segunda vertical depois de Beauty IA, sem escopo clinico. | CONCLUIDA |
| TASK-R44-002 | Auditar base Nutri existente | Levantar capacidades Nutri ja presentes e separar o que e comercial, operacional ou clinico. | CONCLUIDA |
| TASK-R44-003 | Definir matriz funcional Nutri comercial | Criar matriz de funcionalidades orientada a recorrencia, adesao, consultorio e receita. | CONCLUIDA |
| TASK-R44-004 | Planejar precificacao de consulta e pacote | Definir modelo de preco para consulta, acompanhamento, pacote e margem administrativa. | CONCLUIDA |
| TASK-R44-005 | Definir recorrencia, adesao e retorno inteligente | Planejar sinais de adesao, retorno e continuidade sem gerar recomendacao clinica. | CONCLUIDA |
| TASK-R44-006 | Definir renovacao de planos e pacotes Nutri | Formalizar renovacao de acompanhamento e pacotes com aviso, decisao humana e historico. | CONCLUIDA |
| TASK-R44-007 | Planejar gestao do consultorio Nutri | Definir fluxo operacional de agenda, pacientes, documentos, tarefas e indicadores administrativos. | CONCLUIDA |
| TASK-R44-008 | Formalizar IA administrativa sem IA clinica | Registrar politica de IA para explicacao, organizacao e apoio administrativo, sem prescricao ou conduta. | CONCLUIDA |
| TASK-R44-009 | Aprovar R44 e preparar transicao | Consolidar go/no-go de R44 e deixar a proxima release como A_DEFINIR. | CONCLUIDA |

## R45 — Nutri Comercial MVP no Produto

| Task | Nome | Escopo | Status |
| --- | --- | --- | --- |
| TASK-R45-001 | Formalizar R45 e backlog oficial | Cadastrar a release Nutri Comercial MVP no Produto e alinhar escopo com R44. | CONCLUIDA |
| TASK-R45-002 | Auditar APIs e telas Nutri existentes | Levantar pontos de extensao em backend, web e shell para a nova visao comercial. | CONCLUIDA |
| TASK-R45-003 | Criar endpoint comercial Nutri | Expor visao administrativa com indicadores, oportunidades, precificacao, renovacoes e templates. | CONCLUIDA |
| TASK-R45-004 | Criar painel Nutri Comercial no web | Adicionar menu e tela dedicada no workspace Nutri Pro. | CONCLUIDA |
| TASK-R45-005 | Implementar calculadora administrativa de preco | Mostrar preco minimo, recomendado e margem alvo para consulta, retorno e pacotes. | CONCLUIDA |
| TASK-R45-006 | Implementar sinais de adesao e retorno | Listar oportunidades administrativas de retorno e diario pendente sem IA clinica. | CONCLUIDA |
| TASK-R45-007 | Implementar renovacao de planos e pacotes | Exibir planos ativos que pedem revisao/renovacao com decisao humana. | CONCLUIDA |
| TASK-R45-008 | Implementar templates WhatsApp-ready | Disponibilizar modelos copiaveis sem envio automatico. | CONCLUIDA |
| TASK-R45-009 | Validar e encerrar R45 | Atualizar governanca, rodar validacoes e preparar proxima etapa. | CONCLUIDA |

## R46 — Nutri Configuracao Comercial por Empresa

| Task | Nome | Escopo | Status |
| --- | --- | --- | --- |
| TASK-R46-001 | Formalizar R46 e backlog oficial | Cadastrar release para transformar precificacao Nutri e renovacao em configuracao comercial editavel por empresa. | CONCLUIDA |
| TASK-R46-002 | Criar persistencia tenant-scoped | Criar tabelas de configuracao, precificacoes e templates comerciais Nutri isoladas por `empresa_id`. | CONCLUIDA |
| TASK-R46-003 | Expor API de configuracao comercial | Criar GET/PUT de configuracao comercial Nutri no backend, com validacao e permissao existentes. | CONCLUIDA |
| TASK-R46-004 | Aplicar configuracao na visao comercial | Fazer `/api/nutri-pro/comercial` usar dias, tickets, precos e templates configurados por empresa. | CONCLUIDA |
| TASK-R46-005 | Blindar regras comerciais seguras | Validar dias, valores, margem, codigos unicos e impedir envio automatico de templates. | CONCLUIDA |
| TASK-R46-006 | Criar client web da configuracao | Adicionar tipos e chamadas API para consultar e salvar configuracao comercial Nutri. | CONCLUIDA |
| TASK-R46-007 | Criar editor web no Nutri Comercial | Permitir editar regras, tickets, precos e templates na tela Nutri Comercial, com cache atualizado. | CONCLUIDA |
| TASK-R46-008 | Documentar validacao operacional | Registrar evidencia de produto, producao e criterios de teste da R46. | CONCLUIDA |
| TASK-R46-009 | Validar e encerrar R46 | Rodar validacoes, atualizar governanca, criar commit local e deixar proxima etapa como A_DEFINIR. | CONCLUIDA |

## R47 — Dashboard Profissional Nutri Pro

| Task | Nome | Escopo | Status |
| --- | --- | --- | --- |
| TASK-R47-001 | Formalizar R47 e backlog oficial | Cadastrar release para transformar o Inicio Nutri em dashboard profissional premium. | CONCLUIDA |
| TASK-R47-002 | Auditar dados disponiveis e contrato UX | Mapear visao Nutri, agenda, pacientes e comercial Nutri para graficos e KPIs. | CONCLUIDA |
| TASK-R47-003 | Implementar dashboard profissional com graficos | Redesenhar Inicio Nutri com KPIs, graficos Recharts, acoes e lateral de decisao. | CONCLUIDA |
| TASK-R47-004 | Integrar estados, acessibilidade e responsividade | Validar estados vazios, loading, contraste, textos e layout mobile/desktop. | CONCLUIDA |
| TASK-R47-005 | Documentar validacao operacional | Registrar contrato funcional, limites nao clinicos, criterios de teste e evidencias. | CONCLUIDA |
| TASK-R47-006 | Validar e encerrar R47 | Rodar validacoes, atualizar governanca, criar commit local e deixar proxima etapa como A_DEFINIR. | CONCLUIDA |
| TASK-R47-007 | Copywriting profissional e microcopy da pagina | Reescrever textos do Inicio Nutri com clareza, apelo comercial, orientacao por tarefa e usabilidade. | CONCLUIDA |

## R48 — UX Premium e Copywriting dos Modulos Nutri

| Task | Nome | Escopo | Status |
| --- | --- | --- | --- |
| TASK-R48-001 | UX Premium e copywriting profissional nos modulos Nutri | Aplicar cabecalho premium, microcopy comercial/operacional e estados vazios acionaveis em Agenda, Pacientes, Prontuario, Plano, Avaliacoes, Documentos e Nutri Comercial. | CONCLUIDA |
| TASK-R48-002 | Sombra premium nos cards do dashboard Nutri | Reforcar profundidade visual dos cards do Inicio Nutri com sombras premium, destaque nos KPIs, paineis e atalhos, mantendo responsividade e legibilidade. | CONCLUIDA |
| TASK-R48-003 | Icones de modo claro e escuro no header | Criar seletor visual com icones de sol e lua na barra superior, persistindo a preferencia local e aplicando a classe global de tema. | CONCLUIDA |
| TASK-R48-004 | Modo escuro real para cards e superficies | Corrigir cards, paineis, badges, formularios, gradientes e graficos para fundo escuro e texto claro quando o modo noturno estiver ativo. | CONCLUIDA |
| TASK-R48-005 | Extremium visual no modo escuro | Adicionar acentos cromaticos elegantes, icones com profundidade tridimensional e hover animado premium no modo noturno. | CONCLUIDA |
| TASK-R48-006 | Extremium visual no modo claro | Adicionar acentos cromaticos elegantes, icones com profundidade tridimensional leve e hover animado premium no modo claro. | CONCLUIDA |
| TASK-R48-007 | Hover 3D premium no menu principal | Refinar os icones do menu principal desktop/mobile com tons semanticos, profundidade leve, glow controlado e hover com elevacao tridimensional. | CONCLUIDA |

## Design Pre-R40

| Task | Nome | Descricao | Status |
| --- | --- | --- | --- |
| TASK-DESIGN-001 | Direcao visual oficial AtendePro | Criar rota navegavel com tres direcoes visuais para escolher a identidade oficial antes da R40. | CONCLUIDA |
| TASK-DESIGN-002 | Menu de tema persistente | Transformar as tres direcoes em um menu de tema na rota de design e gravar a escolha no navegador. | CONCLUIDA |
