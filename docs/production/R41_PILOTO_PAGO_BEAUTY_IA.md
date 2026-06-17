# R41 - Piloto Pago Beauty IA

Data: 2026-06-16  
Release: R41  
Status: documento base de operacao

## Objetivo

Definir as regras de conducao do piloto pago Beauty IA para evitar ambiguidade entre demo, piloto operacional e venda efetiva.

## Escopo do piloto pago

- Alvo inicial: 3 a 5 clientes reais de Beauty IA com onboarding assistido.
- Modalidade inicial: piloto controlado orientado por valor financeiro percebido.
- Escopo de operação: precificacao, relatorio de lucro real, custos, margem, funil comercial e Copiloto de lucro assistido.
- Escopo de exclusao: cobrança financeira real em grande escala, IA clinica, automacoes de mensagem sem aprovacao humana.

## Regras de elegibilidade

- Perfil cliente: esteticista independente ou sala de atendimento pequena/média.
- Dor principal: margem, tempo de atendimento, validade de insumos, pacote/revisao de preco.
- Compromisso operacional: participar de onboarding assistido e revisar trilha de sucesso a cada semana.
- Conformidade: aceite de termos e consentimento conforme R40.

## Niveis do funil

- Demo:
  - uso do ambiente demo padrao do produto;
  - validação de jornada inicial e resultado de lucro.
- Piloto:
  - dados reais por empresa com controles de LGPD e seguran�a R40;
  - execução assistida com checklist de ativacao.
- Pago:
 - inicio de cobrança conforme proxima release de comercializacao real;
  - acompanhamento de ROI, uso semanal e ajuste de UX baseado em feedback.

## Condicoes de entrada

- `onboarding completo` com checklist de R41 concluido.
- `demo validada` (fluxo de calculo e relatorio executado).
- `dupla responsabilidade`: titular interno da conta e responsavel comercial definido.
- `riscos controlados`: sem bloqueios de seguranca de ambiente e sem pendencias criticas R40.

## Sla e governanca operacional

- Revisao semanal por piloto: 1x por semana.
- Prazo de resposta de incidente bloqueante: 24h.
- Reavaliação de risco: imediatamente se houver falha repetitiva ou pedido não enquadravel em LGPD.

## Criterios de rollback

- Erro repetitivo no funil de activation.
- Uso indevido de funcionalidades fora do contrato (tentativa de recomendacao clinica).
- Falha de consentimento/documentacao ou incidente de dados sensiveis.

## Entregas esperadas para considerar piloto como "ativo"

- Onboarding assistido concluido.
- Primeiro relatorio de lucro real emitido.
- Primeiro ciclo semanal de acompanhamento registrado.
- Feedback qualitativo inicial registrado com ação de melhoria.
