# R44 - Operacao comercial Nutri

Data: 2026-06-17  
Release: R44  
Status: documento base operacional

## Objetivo

Definir como a operacao Nutri deve ser conduzida como vertical comercial e administrativa, com foco em continuidade de atendimento, recorrencia e gestao segura.

## Principios

- Operacao Nutri e administrativa/comercial nesta release.
- Toda acao sensivel exige decisao profissional humana.
- IA pode organizar informacao, mas nao decide conduta.
- Comunicacao externa precisa ser revisada antes de envio.
- Dados sensiveis devem ser minimizados em mensagens, analytics e auditoria.

## Rotina semanal

- Revisar pacientes sem retorno.
- Revisar pacotes vencendo ou sem renovacao.
- Revisar documentos pendentes.
- Revisar carteira por risco de abandono.
- Priorizar contato de continuidade.
- Registrar a decisao tomada por paciente/pacote.

## Estados operacionais

| Estado | Significado | Acao esperada |
| --- | --- | --- |
| ativo | paciente com acompanhamento e proximo passo | manter rotina |
| sem retorno | paciente sem proxima agenda | sugerir contato |
| pacote vencendo | ciclo comercial chegando ao fim | preparar renovacao |
| pendente | documento/tarefa administrativa em aberto | concluir ou remarcar |
| em risco | ausencia, baixa adesao ou cancelamento recente | revisar causa e acao |
| pausado | acompanhamento interrompido | manter historico e revisar futuro |

## Renovacao

- Gerar alerta antes do fim do pacote.
- Apresentar contexto: ultimo atendimento, status administrativo e proximo passo.
- Permitir proposta de renovacao somente com revisao humana.
- Registrar resposta do paciente/cliente.

## Comunicacao

- Mensagens devem ser curtas, profissionais e sem promessa clinica.
- Templates podem ser preparados, mas envio deve ser aprovado.
- Evitar dados sensiveis em mensagem livre.
- Registrar status: rascunho, aprovado, enviado, respondido, encerrado.

## IA administrativa

Usos permitidos:

- resumir pendencias;
- organizar prioridades da semana;
- sugerir proxima acao administrativa;
- redigir mensagem revisavel;
- explicar indicadores gerenciais.

Bloqueios:

- plano alimentar autonomo;
- diagnostico;
- prescricao;
- interpretacao de exame;
- orientacao terapeutica automatica.

## Go/no-go para implementacao futura

Pode avancar quando:

- a matriz funcional estiver aprovada;
- houver separacao explicita entre administrativo e clinico;
- os dados sensiveis tiverem minimizacao definida;
- as acoes externas exigirem aprovacao humana;
- a precificacao estiver alinhada com planos e pagamentos.

Bloquear se:

- houver tentativa de IA clinica;
- o fluxo exigir dado sensivel sem base operacional;
- renovacao ou mensagem for automatizada sem revisao;
- a proposta comercial depender de promessa clinica.
