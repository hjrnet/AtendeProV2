# Relatorio funcional e de negocio do AtendePro

Data-base: 2026-06-14  
Release atual: R36 concluida  
Ultima task registrada: TASK-R36-001 - Saude operacional da observabilidade de pagamentos sandbox  
Fonte principal: governanca em `docs/RELEASE_STATUS.yaml`, `docs/TASKS.md`, `docs/ROADMAP_RELEASES.md`, `docs/codex/SESSION_STATE.md`, documentos de produto e estrutura real de backend/web/mobile.

## 1. Leitura executiva

O AtendePro esta caminhando para um SaaS profissional completo, multiempresa e modular por vertical profissional. A direcao atual do produto nao e apenas "agenda e cadastro"; o sistema ja combina operacao diaria, precificacao, documentos, CRM/pos-venda, verticais profissionais, mobile, Admin SaaS, Growth e pagamentos em sandbox.

Hoje o produto esta em uma fase de "plataforma demonstravel e operacional em ambiente controlado". Para venda real ampla, o principal caminho restante e transformar as partes preparadas/sandbox em operacao de producao: pagamento real, onboarding self-service, comunicacao externa real, mobile com publicacao/notifications reais, politicas LGPD mais completas e fechamento das verticais futuras.

Resumo da maturidade:

| Area | Maturidade de negocio | Leitura |
| --- | --- | --- |
| Base SaaS, auth, tenant, planos, assinaturas | Operacional real | Base multiempresa funcional para ambiente local/demo e evolucao SaaS. |
| Nucleo operacional comum | Operacional real | Clientes, agenda, servicos, custos, estoque base, equipamentos, dashboards e busca. |
| Precificacao | Operacional real | Um dos diferenciais mais fortes: custo real, preco minimo, recomendado, margem, PDF e dashboard. |
| Nutri Pro | Operacional real avancado | Vertical mais completa junto com Beauty; cobre jornada profissional e paciente. |
| Beauty Pro | Operacional real avancado | Forte em ficha, protocolos, sessoes, estoque, validade, compras e margem real. |
| Spaces | Operacional real | Sublocacao, recursos, pacotes, disponibilidade, simulacao e relatorio. |
| Portal web e mobile | Operacional / preparado tecnicamente | Mobile ja consome APIs reais em partes importantes, mas ainda precisa hardening para loja/producao. |
| Admin SaaS | Operacional real com sandbox comercial | Empresas, planos, metricas, auditoria, reset demo e pagamentos sandbox. |
| Pagamentos | Sandbox avancado | Arquitetura, checkout, webhook, observabilidade, reconciliacao, CSV e saude; falta producao real. |
| Growth/CRM/pos-venda | Operacional real | Funil, indicadores, pos-venda, NPS, tarefas, templates e sugestoes assistidas. |
| Integracoes externas | Preparado/futuro | WhatsApp, assinatura digital e gateway real ainda precisam credenciais, homologacao e operacao real. |
| Biomed/Fisio e demais verticais futuras | Catalogo/demo ou especificacao | Existem paginas, seed e catalogo; nao possuem profundidade equivalente a Nutri/Beauty. |

## 2. Estados usados no relatorio

Para evitar confusao entre "ja existe" e "esta planejado", usei os estados de governanca do projeto:

| Estado | Significado |
| --- | --- |
| Operacional real | Fluxo com tela ou endpoint real, persistencia, tenant e validacao basica. |
| Preparado tecnicamente | Base existe, mas depende de integracao real, UX final ou validacao operacional. |
| Sandbox | Funciona em ambiente de teste/controlado, sem efeito financeiro externo real. |
| Catalogo/demo | Serve para demonstracao, seed, venda ou navegacao, mas nao e operacao completa. |
| Especificacao/futuro | Documentado ou reconhecido, ainda nao implementado como fluxo completo. |

## 3. O que o produto promete ao mercado

Promessa central:

> Atender melhor, acompanhar clientes/pacientes e entender se cada servico realmente da lucro.

Publicos-alvo documentados:

- Nutricionistas.
- Profissionais de estetica e bem-estar.
- Biomedicos estetas.
- Fisioterapeutas.
- Saloes e barbearias.
- Consultorios e terapias.
- Profissionais em domicilio.
- Espacos compartilhados.
- Estudantes.

Diferenciais ja perseguidos no produto:

- Atendimento e gestao operacional no mesmo sistema.
- Precificacao por custo real, margem e lucro.
- Documentos profissionais com carimbo.
- App/portal do cliente e app do profissional.
- Admin SaaS proprio para operar a plataforma.
- Sublocacao e Spaces.
- Modularidade por profissao/vertical.

## 4. Funcionalidades por dominio

### 4.1 Fundacao tecnica e governanca

Status: Operacional real para desenvolvimento e evolucao.

Funcionalidades existentes:

- Backend Spring Boot com Java 21.
- Frontend Next.js com TypeScript, Tailwind e arquitetura por features.
- Mobile Expo estruturado.
- Docker Compose local com PostgreSQL e Mailpit.
- Liquibase para migrations.
- OpenAPI/Swagger.
- Padrao global de erros.
- Shared kernel com objetos como dinheiro, percentual, periodo, paginacao e IDs.
- Testes backend com JUnit/Mockito/Testcontainers definidos no padrao do projeto.
- CI/CD GitHub Actions documentado para backend e frontend.
- Governanca por releases, tasks, session state e auditoria documental.
- Scripts de observabilidade de execucao Codex.
- Scripts para sincronizacao/finalizacao GitHub de releases.

Valor de negocio:

- Permite evoluir o produto em releases sem perder rastreabilidade.
- Reduz risco de divergencia entre "o que achamos que esta pronto" e "o que esta documentado".
- Ajuda a transformar desenvolvimento assistido por IA em processo repetivel.

Lacunas:

- A governanca ainda precisa ser usada para definir a proxima release oficial apos R36.
- O ambiente local atual nesta maquina nao tem `mvn`/`mvnw` disponivel, o que reduz validacao backend local sem instalar Maven.

### 4.2 Autenticacao, usuarios, permissoes e tenant

Status: Operacional real.

Funcionalidades existentes:

- Login com JWT.
- Refresh token.
- Recuperacao/redefinicao de senha.
- Usuario bootstrap.
- Cadastro de administrador de empresa.
- Contexto de tenant por usuario.
- Isolamento por empresa/tenant nos endpoints principais.
- Perfis de acesso e validacao de permissao.
- Tela de login web.
- Protecao de rotas web.
- Endpoint `/api/auth/me`.
- Endpoint mobile dedicado `/api/mobile/me` para usuario autenticado, empresa ativa, papel principal e vinculos de cliente/paciente.

Valor de negocio:

- Base para SaaS multiempresa.
- Permite demonstrar perfis diferentes: Super Admin, Nutri, Beauty, Biomed, Fisio, Spaces, Estudante.
- Reduz risco de um usuario mobile herdar dados de outro cliente.

Lacunas:

- Matriz fina de permissoes por modulo/acao ainda pode ser aprofundada.
- Falta fluxo comercial completo de convite/ativacao de usuarios por empresa.
- Falta gestao visual completa de equipe e papeis no produto, alem da base tecnica.

### 4.3 Empresas, planos, trials e assinaturas

Status: Operacional real para administracao SaaS; monetizacao real ainda depende de pagamentos em producao.

Funcionalidades existentes:

- Cadastro/listagem/detalhe de empresas.
- Observacao operacional de empresa.
- Bloqueio/desbloqueio de empresa.
- Catalogo de planos.
- CRUD/listagem de planos no Admin SaaS.
- Planos padrao: Estudante, Start, Care, Nutri Pro, Beauty Pro, Biomed Pro, Fisio Pro, Business, Spaces, Premium.
- Trial de 30 dias.
- Conversao de trial.
- Criacao/listagem/detalhe de assinaturas.
- Upgrade/downgrade de plano.
- Cancelamento de assinatura.
- Bloqueio/desbloqueio de assinatura.
- Dashboard Admin SaaS.
- Dashboard de vendas com MRR, conversao, churn, assinaturas e planos vendidos.

Valor de negocio:

- Ja existe uma "casca de SaaS" real: planos, assinaturas, trials e metricas.
- Permite conduzir demo como plataforma comercial, nao apenas ferramenta interna.

Lacunas:

- Falta checkout real de producao.
- Falta cobranca recorrente real com provedor.
- Falta dunning/cobranca de inadimplencia real.
- Falta nota fiscal/recibo fiscal, se for requisito de operacao.
- Falta portal self-service completo para cliente contratar sem intervencao manual.

### 4.4 Admin SaaS

Status: Operacional real, com pagamentos em sandbox.

Funcionalidades existentes:

- Status geral do Admin SaaS.
- Dashboard executivo da plataforma.
- Dashboard de vendas.
- Gestao de empresas.
- Bloqueio/desbloqueio.
- Auditoria operacional.
- Checklist operacional.
- Eventos sensiveis recentes.
- Trials expirando.
- Chamados criticos.
- Empresas bloqueadas.
- Reset demo por perfil: Nutri, Beauty, Gestor, Investidor e Suporte.
- Cockpit Admin SaaS com areas de planos, auditoria, reset demo e pagamentos sandbox.

Valor de negocio:

- O produto ja tem "backoffice da propria empresa SaaS".
- Ajuda demonstracao para investidor/gestor.
- Ajuda suporte, operacao e demos repetiveis.

Lacunas:

- Ainda falta consolidar uma visao de operacao comercial real: contratos, invoices, inadimplencia, reembolso, cancelamento financeiro, extrato por empresa.
- Auditoria e permissao podem crescer para trilha completa de todos os eventos criticos.

### 4.5 Pagamentos e gateway

Status: Sandbox avancado; nao tratar como cobranca real ainda.

Funcionalidades existentes:

- Provedor definido: Asaas.
- Contrato tecnico de gateway documentado.
- Modulo backend `pagamento` em arquitetura hexagonal.
- Checkout sandbox.
- Persistencia de assinatura/pagamento/eventos externos.
- Webhook Asaas sandbox.
- Bloqueio explicito de producao na release atual.
- Consulta de pagamentos sandbox no Admin SaaS.
- Painel web de pagamentos no cockpit.
- Observabilidade de pagamentos sandbox.
- Indicadores de checkouts, cobrancas e webhooks.
- Divergencias por severidade/tipo.
- Reconciliacao assistida de divergencia.
- Reconciliacao em lote.
- Exportacao CSV da observabilidade.
- Filtros por status, evento, tipo, severidade e periodo.
- Saude operacional da observabilidade: `SAUDAVEL`, `ATENCAO`, `CRITICO`.

Valor de negocio:

- A base de billing esta bem encaminhada e ja tem governanca operacional acima do minimo.
- O produto esta se preparando para vender e controlar cobrancas com rastreabilidade.

Lacunas:

- Homologacao real no Asaas.
- Mudanca segura do modo sandbox para producao com feature flag/ambiente.
- Validacao de webhook real, assinatura de payload e idempotencia em cenario externo real.
- Pagamento real de trial/conversao/upgrade/downgrade/cancelamento.
- Conciliacao financeira real.
- Politicas de reembolso, atraso e bloqueio automatico.
- UX de checkout self-service completa para o cliente final.

### 4.6 Nucleo operacional comum

Status: Operacional real.

Funcionalidades existentes:

- Clientes/pacientes:
  - Cadastro.
  - Listagem.
  - Detalhe.
  - Segmentacao por area/vertical.
- Agenda:
  - Criacao de compromisso.
  - Listagem.
  - Busca/detalhe.
  - Validacao de conflito.
  - Tipos como atendimento, retorno, avaliacao, bloqueio e outros.
- Servicos/procedimentos:
  - Cadastro.
  - Listagem.
  - Detalhe.
  - Base generica multi-area.
- Custos:
  - Custos gerais.
  - Alimentacao e transporte.
  - Listagem e cadastro.
- Estoque base:
  - Produtos.
  - Lotes.
  - Validade.
  - Quantidade.
  - Custo.
- Equipamentos:
  - Cadastro.
  - Listagem.
  - Valor/vida util/manutencao como base.
- Dashboard da empresa.
- Busca global.
- UX web operacional.

Valor de negocio:

- Este e o nucleo que permite vender para mais de uma vertical.
- Sustenta precificacao, agenda, pos-venda, documentos e relatorios.

Lacunas:

- Falta uma camada financeira completa de contas a receber/pagar, caixa e conciliacao bancaria.
- Agenda ainda pode evoluir para disponibilidade profissional, reagendamento completo, recorrencia, confirmacao automatica e integracoes externas.
- Estoque comum pode ganhar compras, fornecedores e movimentacoes avancadas para todas as verticais, nao apenas Beauty.

### 4.7 Precificacao e inteligencia financeira por servico

Status: Operacional real e diferencial competitivo forte.

Funcionalidades existentes:

- Calculo base.
- Custo real por procedimento/servico.
- Preco minimo para nao operar em prejuizo.
- Preco recomendado por margem.
- Margem e lucro.
- Alertas de margem baixa/prejuizo.
- Simulador web.
- Historico de simulacoes.
- Edicao de simulacao.
- Dashboard de precificacao.
- Relatorio PDF da simulacao.
- Sugestao assistida de precificacao.
- Calculadora publica gratuita de preco ideal.
- Dados demo com simulacoes saudaveis, margem baixa e prejuizo.

Valor de negocio:

- Este e um dos posicionamentos mais fortes do AtendePro: mostrar lucro real por atendimento.
- Serve como porta de entrada comercial via calculadora publica.
- Ajuda profissionais que cobram sem conhecer custo real.

Lacunas:

- Falta conectar precificacao automaticamente com faturamento/cobranca real.
- Falta benchmark por vertical/mercado, se for desejado.
- Falta simulacao por pacote/recorrencia mais profunda em algumas verticais.

### 4.8 Documentos profissionais e carimbo

Status: Operacional real, com assinatura digital avancada ainda futura.

Funcionalidades existentes:

- Base de documentos profissionais.
- Modelos de documentos.
- Geracao de documento a partir de modelo.
- Carimbo profissional.
- Conselho/UF/numero.
- Documento com historico.
- Substituicao de documento.
- Cancelamento de documento.
- Historico/versionamento.
- PDF.
- QR Code/codigo de validacao publica.
- Marca d'agua Plano Estudante.
- Modelos gerais: declaracao, relatorio, termo, orientacao, recibo.
- Status futuro de assinatura digital.

Valor de negocio:

- Aumenta profissionalismo e valor percebido.
- Atende necessidade forte de saude/estetica: documentos, termos, prescricoes e registros.

Lacunas:

- Assinatura digital real ainda nao integrada.
- Templates precisam ser aprofundados por conselho/vertical.
- Falta armazenamento/anexos robusto para evidencias reais, especialmente fotos e documentos sensiveis.
- Falta politica LGPD completa para retencao, consentimento e anonimizacao.

### 4.9 Spaces e sublocacao

Status: Operacional real.

Funcionalidades existentes:

- Modulo Spaces.
- Cadastro de recursos:
  - salas;
  - cadeiras;
  - cabines;
  - equipamentos.
- Calculo de custo por hora.
- Pacotes de sublocacao:
  - hora;
  - turno;
  - diaria;
  - mensal;
  - fixo + percentual.
- Simulacao do parceiro.
- Agenda/ocupacao de recursos.
- Verificacao de disponibilidade.
- Indicadores de sublocacao.
- Relatorio PDF de sublocacao.
- Dados demo de espaco compartilhado.

Valor de negocio:

- Diferencial para clinicas, estudios e espacos compartilhados.
- Abre linha de receita alem do profissional individual.

Lacunas:

- Falta billing real para parceiros/sublocatarios.
- Falta contrato/termos por ocupacao.
- Falta mapa visual de ocupacao mais completo.
- Falta gestao de repasse financeiro real.

### 4.10 Nutri Pro

Status: Operacional real avancado.

Funcionalidades existentes:

- Workspace Nutri por perfil.
- Navegacao dedicada:
  - Inicio;
  - Agenda;
  - Pacientes;
  - Prontuario;
  - Plano alimentar;
  - Avaliacoes;
  - Exames/documentos;
  - Precificacao;
  - Busca global.
- Cadastro de paciente Nutri usando nucleo comum.
- Agenda Nutri usando agenda comum.
- Prontuario nutricional.
- Perfil nutricional.
- Avaliacao antropometrica.
- Gasto energetico.
- Plano alimentar.
- Refeicoes.
- Alimentos.
- Suplementos.
- Publicacao de plano para paciente.
- Lista de compras.
- Diario alimentar.
- Revisao do diario pelo profissional.
- Metas.
- Lembretes.
- Mensagens/recados.
- Linha do tempo/evolucao.
- Banco de alimentos e suplementos.
- Alimentos padrao e personalizados.
- Composicao nutricional e fonte dos dados.
- Editor avancado de plano alimentar:
  - duplicar;
  - versionar;
  - arquivar;
  - substituir;
  - reorganizar refeicoes;
  - salvar modelos.
- Substituicoes e equivalencias alimentares.
- Receitas e materiais educativos.
- Exames avancados.
- Medidas avancadas.
- Relatorio gerencial Nutri.
- Painel de adesao do paciente.
- Evolucao clinica visual.
- Renovacao/retorno inteligente.
- Biblioteca profissional exportavel vinculada ao plano.
- Documentos com CRN/carimbo.
- App/portal do paciente com acompanhamento.

Valor de negocio:

- E uma das verticais mais vendaveis hoje.
- Ja cobre o ciclo profissional-paciente: planejamento, acompanhamento, adesao, evolucao, retorno e materiais.

Lacunas:

- Validar UX final com nutricionistas reais.
- Fortalecer exportacoes e PDFs especificos do plano alimentar.
- Evoluir protocolos de privacidade e consentimento para dados sensiveis.
- Integrar notificacoes/push reais para lembretes e adesao.
- Integrar comunicacao externa real, como WhatsApp oficial.

### 4.11 Beauty Pro

Status: Operacional real avancado.

Funcionalidades existentes:

- Workspace Beauty por perfil.
- Telas dedicadas:
  - Inicio Beauty;
  - Agenda e precos;
  - Clientes;
  - Ficha estetica;
  - Protocolos e sessoes;
  - Termos e produtos;
  - Precificacao;
  - Busca global.
- Cliente Beauty.
- Ficha estetica.
- Anamnese.
- Objetivos.
- Contraindicacoes.
- Protocolos faciais/corporais.
- Pacotes de sessoes.
- Execucao/evolucao por sessao.
- Termos.
- Evidencias seguras sem fotos reais de pessoa.
- Produtos/lotes.
- Dashboard Beauty.
- Integracao com agenda, servicos e precificacao.
- Consulta operacional integrada com agenda dos proximos dias, servicos e simulacoes.
- Estoque Beauty completo:
  - cadastro;
  - lotes;
  - validade;
  - quantidade;
  - custo unitario;
  - estoque minimo;
  - filtros por vencimento/ruptura.
- Movimentacoes e baixa de produtos.
- Baixa por sessao/protocolo.
- Historico por produto, cliente, profissional e atendimento.
- Alertas de vencimento, vencidos, estoque baixo e consumo.
- Kits de insumos por procedimento.
- Sugestao de baixa.
- Demo Beauty com estoque realista.
- Reposicao e pedidos de compra.
- Fornecedores e custo por lote.
- Rotina operacional de validade.
- Descarte/bloqueio/checklist semanal.
- Margem real por procedimento cruzando kit, baixa de produtos, preco, custo e lucro.

Valor de negocio:

- Vertical com forte apelo comercial para estetica, studios e saloes.
- Diferencial claro: margem real considerando consumo e estoque.

Lacunas:

- Fotos reais antes/depois precisam estrategia segura de upload, consentimento e privacidade.
- Termos digitais e assinatura ainda precisam integracao real.
- Comissoes de equipe/salao podem ser aprofundadas.
- Falta integracao com pagamento real para pacotes/sessoes.

### 4.12 Biomed Pro, Fisio Pro e demais verticais

Status: Catalogo/demo ou especificacao, com parte de dados demonstrativos.

Funcionalidades existentes:

- Catalogo de verticais profissionais.
- Paginas publicas para Nutri, Beauty, Biomed, Fisio e Spaces.
- Dados demo para Biomed e Fisio:
  - empresas;
  - usuarios;
  - pacientes/clientes;
  - agenda;
  - servicos/procedimentos;
  - custos;
  - equipamentos;
  - simulacoes.
- Documentacao de requisitos futuros para verticais adicionais.
- Biomed Pro previsto para CRBM, habilitacoes, rastreabilidade, intercorrencias e documentos.
- Fisio Pro previsto para avaliacao, plano terapeutico, evolucao por sessao, pacotes e CREFITO.
- Psico, Fono, Farmacia Clinica, Odonto e terapias integrativas reconhecidas como futuras.

Valor de negocio:

- Ajuda posicionamento como plataforma multi-area.
- Ajuda marketing e demo de visao.

Lacunas:

- Biomed e Fisio ainda nao tem profundidade operacional equivalente a Nutri/Beauty.
- Psico/Fono/Farmacia/Odonto sao futuras; nao vender como operacional completo.
- Cada vertical futura precisa release propria com entidades, telas, regras, documentos, dados demo e fluxo de atendimento real.

### 4.13 Portal do cliente web

Status: Operacional real inicial.

Funcionalidades existentes:

- Portal cliente web integrado ao shell.
- Busca/selecao de cliente.
- Agenda do cliente.
- Documentos do cliente.
- Evolucao/acompanhamento.

Valor de negocio:

- Suporta promessa de acompanhamento do paciente/cliente.
- Ponte entre profissional e cliente sem depender apenas do app mobile.

Lacunas:

- Portal pode evoluir para login proprio do cliente, consentimentos, uploads, pagamentos e comunicacao.
- Precisa fechar privacidade por cliente real em producao.

### 4.14 Mobile Expo

Status: Operacional/preparado tecnicamente; precisa hardening para publicacao.

Funcionalidades existentes:

- App Expo estruturado.
- Login/autenticacao.
- Sessao persistida.
- Endpoint `/api/mobile/me`.
- Area do cliente/paciente:
  - inicio;
  - agenda;
  - documentos;
  - diario;
  - mensagens;
  - notificacoes.
- Area do profissional:
  - agenda;
  - evolucao;
  - mensagens;
  - carteira/clientes prioritarios em releases recentes.
- Consumo de APIs reais para auth, agenda, documentos, Nutri, Beauty, pos-venda, Growth e notificacoes agregadas.
- Timeout e retry simples para GET.
- Estados de erro/loading.
- Notificacoes locais/preparadas.

Valor de negocio:

- Mobile e essencial para retencao, acompanhamento e percepcao de valor do Care/Nutri/Beauty.

Lacunas:

- Push real ainda precisa configuracao.
- Publicacao em lojas ainda nao esta tratada.
- Offline-first ainda e basico.
- QA mobile por dispositivos reais precisa ciclo proprio.
- UX paciente/profissional deve ser validada com usuarios reais.

### 4.15 Relacionamento, pos-venda e CRM

Status: Operacional real.

Funcionalidades existentes:

- Painel de pos-venda.
- Carteira de clientes/pacientes.
- Status de acompanhamento.
- Retorno recomendado.
- Aniversarios.
- Faltas.
- Clientes inativos.
- Tarefas e lembretes pos-atendimento.
- Tarefas por evento de agenda, sessao, plano alimentar, protocolo, retorno e ausencia.
- Templates de mensagem WhatsApp-ready.
- Link direto de WhatsApp manual.
- Historico de contato.
- Pesquisa NPS.
- Registro de nota e comentario.
- Alertas de insatisfacao.
- Segmentacao por area, servico, pacote, risco, produto usado, plano ativo e ultima consulta.
- Dashboard de pos-venda.

Valor de negocio:

- Ajuda reter clientes e aumentar recorrencia.
- Transforma o sistema de "registro" em ferramenta de receita.

Lacunas:

- WhatsApp oficial ainda nao integrado.
- Automacoes ainda parecem assistidas/manuais, nao fluxo omnichannel completo.
- Falta cadencia automatica configuravel por empresa/vertical.

### 4.16 Growth, comercial e inteligencia de receita

Status: Operacional real.

Funcionalidades existentes:

- Funil de leads por vertical.
- Cadastro rapido de leads.
- Etapas do funil.
- Vinculo com cliente/agenda.
- Dashboard executivo Nutri/Beauty.
- Indicadores:
  - faturamento previsto;
  - ocupacao;
  - recorrencia;
  - margem;
  - recompra;
  - ticket medio.
- Central de pos-venda assistida.
- Clientes em risco.
- Mensagem sugerida.
- Oportunidade de pacote.
- Acao recomendada.
- Modo apresentacao/demo navegavel.
- Roteiros para Nutri, Beauty, gestor e investidor.

Valor de negocio:

- Ajuda demonstrar ROI para o cliente.
- Ajuda posicionar AtendePro como ferramenta de crescimento, nao apenas agenda.

Lacunas:

- Faturamento previsto ainda tem simplificacoes quando agenda nao esta vinculada diretamente ao servico/procedimento.
- Falta integracao com pagamento real para fechar funil ate receita efetiva.
- Falta CRM comercial completo para venda do proprio SaaS, se desejado.

### 4.17 Marketing publico e captacao

Status: Operacional real para presenca publica e lead inicial.

Funcionalidades existentes:

- Landing page publica.
- Paginas por vertical:
  - Nutri Pro;
  - Beauty Pro;
  - Biomed Pro;
  - Fisio Pro;
  - Spaces.
- Pagina publica de planos.
- Calculadora gratuita de preco ideal.
- Formulario publico de lead/interesse.
- Backend `marketing` para lead publico.
- Validacao de formulario.
- CTA para demonstracao/login.

Valor de negocio:

- Base para aquisicao.
- Calculadora e uma boa entrada para gerar valor antes da venda.

Lacunas:

- Falta funil publico completo: captura -> nutricao de lead -> agendamento demo -> checkout.
- Falta SEO/conteudo/analytics se a estrategia for aquisicao organica.
- Falta integracao com e-mail/CRM externo.

### 4.18 Suporte, ajuda e feedback

Status: Operacional real.

Funcionalidades existentes:

- Modulo de chamados.
- Abertura de chamado.
- Listagem.
- Detalhe.
- Mensagens no chamado.
- Triagem/atualizacao.
- Resposta assistida.
- Painel Admin de suporte.
- Central de ajuda.
- Feedback e roadmap.
- Notificacoes internas.

Valor de negocio:

- Ajuda operar SaaS com suporte.
- Gera canal de melhoria do produto.

Lacunas:

- Base de conhecimento ainda pode ser alimentada com artigos reais.
- Falta SLA formal, filas, responsaveis, macros e integracao externa.

### 4.19 Observabilidade, seguranca, backup e producao

Status: Base operacional/preparada.

Funcionalidades existentes:

- Logs estruturados por request.
- Correlation ID.
- Metricas com Micrometer/Prometheus.
- Actuator metrics e prometheus.
- Tracing com Brave.
- Headers de seguranca.
- Rate limit.
- Auditoria estruturada.
- Backup/restore documentado.
- Deploy producao documentado com Docker Compose prod, Nginx e script.
- Runbook local.
- Documentacao de ambiente.

Valor de negocio:

- Base para operacao profissional.
- Ajuda reduzir risco ao sair de demo para piloto.

Lacunas:

- Precisa homologar ambiente real de producao.
- Precisa testar restore em rotina periodica.
- Precisa observabilidade real em infraestrutura final.
- Precisa monitoramento/alertas reais e incident response.

### 4.20 Dados demo e demonstracao

Status: Operacional para demo local.

Funcionalidades existentes:

- Seed local idempotente.
- Empresas demo por vertical.
- Usuarios demo por perfil.
- Planos comerciais com valores.
- Clientes/pacientes.
- Agenda.
- Servicos/procedimentos.
- Custos.
- Estoque.
- Equipamentos.
- Spaces.
- Simulacoes de precificacao saudaveis, margem baixa e prejuizo.
- Reset demo por perfil via Admin SaaS.

Valor de negocio:

- Facilita apresentacao para cliente/investidor.
- Evita depender de dados reais.
- Ajuda teste visual e validacao manual.

Lacunas:

- Dados demo precisam acompanhar todas as novas features.
- Reset demo ainda e local/controlado; producao exige estrategia diferente.

## 5. Planos comerciais e aderencia funcional

| Plano | Aderencia atual | Comentario de negocio |
| --- | --- | --- |
| Estudante | Boa base | Existe limite, marca d'agua e uso academico; precisa validar documentos por conselho. |
| Start | Boa base | Clientes, agenda, servicos, custos e precificacao sustentam o plano. |
| Care | Parcial/boa | App, portal, mensagens e acompanhamento existem; push e comunicacao real ainda faltam. |
| Nutri Pro | Forte | Vertical com ciclo completo e maior maturidade. |
| Beauty Pro | Forte | Muito forte em operacao, estoque, validade e margem. |
| Biomed Pro | Demonstravel, nao completo | Tem catalogo/demo, mas falta profundidade operacional propria. |
| Fisio Pro | Demonstravel, nao completo | Tem catalogo/demo, mas falta avaliacao/evolucao profunda. |
| Business | Base boa | Admin, equipe, planos, dashboard e operacao existem; falta financeiro/permissions mais profundos. |
| Spaces | Forte | Modulo proprio operacional com relatorio e indicadores. |
| Premium | Parcial | IA assistida e integracoes planejadas; WhatsApp, assinatura digital e APIs externas ainda precisam maturar. |

## 6. O que esta mais pronto para vender/demonstrar

Mais pronto para demonstracao comercial:

- Nutri Pro.
- Beauty Pro.
- Precificacao/custo real.
- Spaces.
- Admin SaaS como visao de plataforma.
- Growth/pos-venda.
- Portal/app como experiencia de acompanhamento.
- Calculadora publica e paginas comerciais.

Mais pronto para piloto controlado:

- Profissional Nutri.
- Profissional Beauty/estetica.
- Espaco compartilhado/Spaces.
- Clinica pequena que aceite operacao sem pagamento automatico real inicialmente.

Nao vender como completo ainda:

- Gateway de pagamento em producao.
- WhatsApp oficial automatizado.
- Assinatura digital real.
- Biomed/Fisio com profundidade equivalente a Nutri/Beauty.
- Mobile publicado em loja com push real.
- Financeiro completo com contas, caixa, repasses, nota fiscal e conciliacao bancaria.

## 7. Principais lacunas para virar SaaS comercial forte

### 7.1 Receita e pagamento real

Prioridade alta.

Falta:

- Checkout real Asaas homologado.
- Assinatura recorrente real.
- Webhooks reais validados em producao.
- Politica de inadimplencia.
- Bloqueio automatico por atraso.
- Reembolso/cancelamento financeiro.
- Extrato de cobrancas por empresa.
- Conciliacao financeira real.

### 7.2 Onboarding self-service

Prioridade alta.

Falta:

- Criacao de conta/empresa pelo proprio usuario.
- Escolha de plano publica conectada ao checkout.
- Wizard inicial por vertical em producao.
- Convite de equipe.
- Importacao inicial de clientes/servicos.
- Ativacao guiada com checklist real.

### 7.3 Comunicacao externa real

Prioridade alta para retencao.

Falta:

- WhatsApp oficial.
- E-mails transacionais reais.
- Push notifications reais.
- Templates configuraveis por empresa.
- Historico omnichannel.

### 7.4 Mobile de producao

Prioridade media/alta.

Falta:

- Publicacao em lojas.
- Push real.
- Teste em dispositivos reais.
- Offline mais robusto.
- Politicas de sessao/seguranca mobile.

### 7.5 LGPD, consentimentos e dados sensiveis

Prioridade alta antes de clientes reais.

Falta:

- Consentimentos formais por paciente/cliente.
- Politica de retencao e exclusao.
- Anonimizacao/exportacao de dados.
- Upload seguro de fotos/documentos.
- Controle de acesso por prontuario/documento.
- Termos de uso e privacidade operacionais.

### 7.6 Verticalizacao alem de Nutri/Beauty

Prioridade depende da estrategia comercial.

Falta:

- Biomed Pro operacional profundo.
- Fisio Pro operacional profundo.
- Psico/Fono/Farmacia/Odonto se entrarem no go-to-market.
- Documentos e regras por conselho.
- Workflows especificos por vertical.

### 7.7 Financeiro operacional do cliente

Prioridade media/alta.

Falta:

- Contas a receber.
- Contas a pagar.
- Caixa.
- Recebimentos por atendimento/pacote.
- Comissoes.
- Repasse para profissionais/parceiros.
- Relatorio gerencial financeiro.

## 8. Caminho em que o projeto esta andando

A direcao atual e clara: o AtendePro esta saindo da fase de "construir funcionalidades internas" e entrando na fase de "preparar comercializacao SaaS com operacao real".

As ultimas releases mostram esse movimento:

- R24: comercializacao SaaS, onboarding e metricas admin.
- R25: seguranca mobile por usuario autenticado.
- R26: reset demo controlado.
- R27: sincronizacao/governanca GitHub.
- R28: auditoria operacional Admin SaaS.
- R29: decisao de provedor de pagamento.
- R30 a R36: pagamento sandbox, cockpit Admin, observabilidade, reconciliacao, exportacao, filtros temporais e saude operacional.

Isso indica que o caminho nao e "criar mais telas sem fim"; o projeto esta amadurecendo a camada de operacao SaaS. A proxima decisao importante e escolher entre:

1. Caminho de comercializacao: fechar pagamento real, onboarding self-service, comunicacao real, LGPD e piloto pago.
2. Caminho de expansao funcional: aprofundar Biomed/Fisio/novas verticais antes de vender.
3. Caminho de acabamento e homologacao: revisar UX, QA, mobile e demo para apresentar/vender com menos risco.

Minha leitura de produto: o melhor caminho agora e comercializacao controlada, nao expansao de novas verticais. Nutri Pro, Beauty Pro e Spaces ja dao material suficiente para piloto; o gargalo maior esta em pagamento real, onboarding, comunicacao e seguranca operacional.

## 9. Recomendacao de proximas releases

### R37 sugerida - Matriz de prontidao comercial e gaps por plano

Objetivo:

- Transformar este relatorio em backlog acionavel por plano/vertical.
- Classificar cada item como: vender agora, vender como beta, demo apenas, futuro.
- Definir o primeiro ICP comercial: Nutri, Beauty ou Spaces.

Entregas sugeridas:

- Matriz plano x funcionalidade.
- Matriz vertical x maturidade.
- Checklist de piloto pago.
- Backlog priorizado R38-R42.

### R38 sugerida - Pagamentos reais homologados com Asaas

Objetivo:

- Sair do sandbox para producao controlada com feature flag.

Entregas sugeridas:

- Checkout real.
- Assinatura recorrente.
- Webhook real.
- Inadimplencia.
- Extrato de cobrancas.
- Auditoria financeira.

### R39 sugerida - Onboarding self-service e ativacao

Objetivo:

- Permitir que uma empresa entre, escolha plano, configure vertical e comece a usar.

Entregas sugeridas:

- Cadastro publico de empresa.
- Escolha de plano.
- Wizard inicial.
- Convite de equipe.
- Seed opcional/dados de exemplo.

### R40 sugerida - Comunicacao real e retencao

Objetivo:

- Transformar pos-venda em rotina automatizada.

Entregas sugeridas:

- WhatsApp oficial ou provedor aprovado.
- E-mails transacionais.
- Push mobile.
- Templates por evento.
- Historico de comunicacao.

### R41 sugerida - Mobile beta de producao

Objetivo:

- Preparar app para uso real por paciente/profissional.

Entregas sugeridas:

- Push real.
- QA em dispositivos.
- Politicas de sessao.
- Melhorias offline.
- Checklist de publicacao.

### R42 sugerida - Compliance, LGPD e consentimentos

Objetivo:

- Reduzir risco para uso real em saude/estetica.

Entregas sugeridas:

- Termos e consentimentos.
- Exportacao/exclusao/anonimizacao de dados.
- Permissoes por prontuario/documento.
- Upload seguro de evidencias.
- Politica de retencao.

## 10. Perguntas de negocio para decidir o proximo passo

1. Qual vertical sera vendida primeiro: Nutri Pro, Beauty Pro ou Spaces?
2. Vamos buscar piloto pago controlado antes de finalizar todas as verticais?
3. Pagamento real e obrigatorio antes do primeiro piloto ou podemos faturar manualmente no inicio?
4. Mobile precisa estar em loja no primeiro piloto ou basta web/portal?
5. WhatsApp oficial e criterio de compra para o cliente-alvo inicial?
6. O produto sera vendido para autonomos primeiro ou clinicas/equipes?
7. O foco comercial inicial e reduzir custo/precificar melhor, aumentar retencao ou organizar agenda/atendimento?

## 11. Conclusao

O AtendePro ja tem uma base funcional ampla e coerente. O maior valor atual esta em tres frentes:

- operacao profissional completa para Nutri e Beauty;
- precificacao por custo real e margem;
- estrutura SaaS com Admin, planos, assinaturas, Growth, pos-venda e pagamentos sandbox.

O que falta nao e "comecar o produto"; o produto ja tem corpo. O que falta e escolher a estrategia de entrada no mercado e endurecer as camadas que transformam demo em venda real: pagamento em producao, onboarding self-service, comunicacao externa, mobile de producao, compliance e foco comercial por vertical.

Recomendacao final: usar R37 para decidir e formalizar a prontidao comercial por plano/vertical, e depois atacar pagamentos reais/onboarding antes de abrir novas verticais profundas.
