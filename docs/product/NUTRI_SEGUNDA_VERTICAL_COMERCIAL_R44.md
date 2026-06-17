# Nutri - Segunda vertical comercial (R44)

Data: 2026-06-17  
Release: R44  
Status: documento base de produto

## Objetivo

Reposicionar Nutri Pro como segunda vertical comercial do AtendePro, usando a base operacional ja existente para vender continuidade, recorrencia e gestao de consultorio, sem entrar em IA clinica.

## Base existente aproveitada

- Modulo backend `br.com.atendepro.modules.nutri`.
- Tela web `web/features/nutri-pro`.
- Fluxos historicos de prontuario, pacientes, plano alimentar, avaliacao antropometrica, documentos, exames e relatorios.
- Entregas de relacionamento e pos-venda que ja cobrem retorno recomendado, tarefas e carteira de clientes/pacientes.
- Entregas de R22 para adesao, evolucao e retencao Nutri.

## Matriz funcional comercial

| Eixo | Valor de negocio | Entrega esperada |
| --- | --- | --- |
| Agenda e carteira | reduzir ausencia e ociosidade | lista priorizada de pacientes sem retorno |
| Precificacao | melhorar previsibilidade de receita | preco de consulta, pacote e acompanhamento |
| Acompanhamento | aumentar recorrencia | plano/pacote com proximo retorno visivel |
| Adesao administrativa | detectar risco de abandono | sinais de uso, retorno, diario e documentos pendentes |
| Renovacao | manter continuidade comercial | alertas de renovacao e historico de proposta |
| Relatorio gerencial | apoiar decisao do profissional | painel de carteira, retornos, planos e receita prevista |
| IA administrativa | acelerar organizacao | resumo, priorizacao e rascunho de mensagem com aprovacao humana |

## Precificacao Nutri

Tipos comerciais iniciais:

- consulta inicial;
- consulta de retorno;
- acompanhamento mensal;
- pacote de acompanhamento;
- manutencao/recorrencia.

Variaveis de calculo:

- tempo profissional;
- custo administrativo;
- frequencia de atendimento;
- margem alvo;
- taxa operacional quando houver pagamento integrado.

Resultado esperado:

- preco minimo;
- preco recomendado;
- comparativo entre avulso e pacote;
- impacto de desconto;
- alerta quando a margem ficar abaixo da meta.

## Recorrencia e adesao

Sinais administrativos:

- paciente sem retorno agendado;
- pacote chegando ao fim;
- plano/diario sem revisao recente;
- documentos pendentes;
- ausencia ou cancelamento recente;
- acompanhamento sem proximo passo.

Retorno inteligente significa sugerir uma acao operacional, nao definir conduta clinica.

## IA administrativa

Permitido:

- resumir carteira;
- priorizar retornos;
- explicar indicadores de receita e adesao;
- preparar rascunho de mensagem para revisao;
- apontar pendencias administrativas.

Nao permitido:

- diagnosticar;
- prescrever;
- interpretar exame;
- montar plano alimentar autonomamente;
- recomendar conduta nutricional;
- substituir decisao profissional.

## Indicadores de sucesso

- taxa de pacientes com retorno agendado;
- pacientes sem proximo passo;
- pacotes renovados;
- receita recorrente prevista;
- margem media por pacote;
- tempo ate primeira proposta de acompanhamento;
- uso de rascunhos aprovados manualmente.
