# Beauty IA - Analytics de ativacao e uso R39

Status: documento complementar R39
Task relacionada: TASK-R39-010
Produto: AtendePro Beauty IA

## Objetivo

Definir metricas e eventos de ativacao para medir se o profissional chega ao valor principal do Beauty IA: entender lucro real por procedimento e identificar uma acao financeira segura.

Este documento define a taxonomia de produto. Ele nao exige implementacao tecnica imediata.

## Pergunta principal

O usuario conseguiu, em ate 10 minutos, cadastrar ou revisar um procedimento e enxergar custo real, lucro, margem, preco minimo, preco recomendado e uma proxima acao?

## Limites obrigatorios

- Sem IA clinica.
- Sem diagnostico ou prescricao como evento de sucesso.
- Sem medir ou incentivar decisao clinica automatica.
- Sem acao automatica sem aprovacao humana.
- Dados sensiveis minimizados na coleta de analytics.
- Eventos devem priorizar metadados operacionais e evitar nomes de clientes, telefone, email, foto, anamnese ou historico clinico.

## Funil de ativacao

| Etapa | Evento chave | Objetivo |
| --- | --- | --- |
| Entrada | `beauty_workspace_acessado` | Usuario chegou ao workspace Beauty. |
| Onboarding | `beauty_onboarding_iniciado` | Usuario iniciou configuracao comercial. |
| Procedimento | `procedimento_precificacao_iniciado` | Usuario comecou calculo de lucro. |
| Dados minimos | `procedimento_dados_minimos_preenchidos` | Usuario informou preco, tempo, custo ou insumos minimos. |
| Resultado | `lucro_real_resultado_visualizado` | Usuario viu custo real, margem e precos calculados. |
| Valor | `preco_recomendado_visualizado` | Usuario viu preco recomendado calculado. |
| Decisao | `acao_lucro_preparada` | Usuario preparou ou registrou uma acao. |
| Aprovacao | `acao_lucro_aprovada_humano` | Usuario confirmou uma acao manualmente. |

## Evento de ativacao primaria

Usuario ativado na R39 quando ocorrerem todos os sinais:

- acessou workspace Beauty;
- visualizou resultado de lucro real;
- visualizou preco recomendado;
- viu pelo menos uma explicacao ou insight financeiro;
- preparou ou registrou uma acao que exige decisao humana.

Evento sugerido:

`beauty_ativacao_lucro_real_concluida`

Propriedades permitidas:

- `tenant_id`;
- `user_id`;
- `procedimento_id`;
- `tipo_procedimento`;
- `margem_status`;
- `tem_preco_recomendado`;
- `tem_custo_real`;
- `tem_insumo`;
- `tem_pacote`;
- `tem_estoque`;
- `tempo_ate_valor_segundos`;
- `origem`.

Evitar nomes de clientes, dados de saude, descricao livre sensivel, foto, anamnese, telefone e email.

## Metricas norteadoras

| Metrica | Definicao | Uso |
| --- | --- | --- |
| Tempo ate valor | Tempo entre primeiro acesso Beauty e resultado de lucro real. | Avaliar clareza da jornada. |
| Taxa de resultado visualizado | Usuarios que viram resultado dividido por usuarios que iniciaram precificacao. | Medir friccao de cadastro. |
| Taxa de preco recomendado visto | Usuarios que viram preco recomendado dividido por resultados visualizados. | Medir entrega da promessa. |
| Taxa de acao preparada | Usuarios que prepararam acao divididos por resultados visualizados. | Medir valor acionavel. |
| Taxa de aprovacao humana | Acoes aprovadas dividido por acoes preparadas. | Medir confianca sem automacao autonoma. |
| Procedimentos por usuario ativo | Quantidade de procedimentos com resultado de lucro real por usuario. | Medir profundidade de uso. |
| Uso do Copiloto | Insights visualizados, aceitos, rejeitados ou marcados como uteis. | Medir utilidade da IA operacional. |

## Eventos do Copiloto de Lucro

| Evento | Quando registrar | Observacao |
| --- | --- | --- |
| `copiloto_lucro_aberto` | Usuario abre o painel ou bloco do Copiloto. | Sem dados clinicos. |
| `copiloto_lucro_insight_visualizado` | Insight financeiro aparece na tela. | Registrar tipo e risco, nao texto sensivel. |
| `copiloto_lucro_acao_preparada` | Sistema prepara rascunho de tarefa ou mensagem. | Deve exigir aprovacao humana. |
| `copiloto_lucro_acao_aprovada` | Usuario aprova manualmente. | Nao implica envio automatico externo. |
| `copiloto_lucro_feedback_enviado` | Usuario marca util ou nao util. | Guardar feedback simples. |
| `copiloto_lucro_bloqueio_seguranca` | Resposta clinica ou sensivel e bloqueada. | Usar para auditoria de seguranca. |

## Eventos de retencao operacional

- `estoque_validade_alerta_visualizado`;
- `pacote_margem_alerta_visualizado`;
- `relatorio_lucro_exportado`;
- `painel_lucro_real_acessado`;
- `procedimento_recalculado`;
- `kit_procedimento_atualizado`;
- `feedback_piloto_registrado`.

## Propriedades proibidas

Nao enviar para analytics:

- nome completo de cliente;
- CPF, RG, documento, endereco ou telefone;
- email pessoal;
- foto antes/depois;
- anamnese;
- queixa, sintoma ou condicao de saude;
- observacao clinica;
- prescricao;
- texto livre de mensagem para cliente quando contiver dado sensivel.

## Dashboards recomendados para R39

Dashboard de ativacao:

- usuarios que acessaram Beauty;
- usuarios que iniciaram precificacao;
- usuarios que viram lucro real;
- usuarios ativados;
- tempo mediano ate valor;
- principais pontos de abandono.

Dashboard de uso comercial:

- procedimentos calculados;
- relatorios exportados;
- acoes preparadas;
- acoes aprovadas;
- feedback util do Copiloto;
- alertas de margem, pacote e estoque visualizados.

Dashboard de seguranca:

- tentativas de uso clinico bloqueadas;
- respostas com baixa confianca;
- acoes que exigiram aprovacao humana;
- eventos com dados ausentes;
- feedback negativo do Copiloto.

## Criterios de aceite da R39

- Ativacao esta definida por valor financeiro, nao por volume vazio de cliques.
- Eventos evitam dados sensiveis.
- Copiloto e medido como assistente operacional seguro.
- Aprovacao humana e parte explicita do funil.
- Eventos clinicos nao sao tratados como sucesso.
- Documento permite validar piloto pago sem depender de automacao autonoma.
