# R42 - Pagamento Real e Comercializacao Self-Service

Data: 2026-06-16  
Release: R42  
Status: Documento base de produto

## Objetivo

Preparar a evolução comercial de Beauty IA para fluxo de receita recorrente com operação controlada e regras de risco antes de implementar cobrança em escala.

## Princípios de produto

- A transição de receita deve ser explícita e rastreável por empresa.
- Pagamentos recorrentes suportam continuidade do acesso.
- A experiência comercial é orientada para self-service com trilhas de segurança e bloqueio.
- Recuperação de inadimplência deve ser previsível para evitar surpresa operacional.

## Entregas funcionais esperadas

- Feature flag de ambiente para produção (desativada por padrão).
- Checkout real com retorno de status de assinatura (preparado, aguardando pagamento, ativo, bloqueado, cancelado, falhou).
- Fluxo de recorrência com status visível por assinatura e por empresa.
- Recebimento e reconciliação de eventos externos (webhooks) com mecanismo de idempotência.
- Regra de inadimplência com consequências claras e janela de reação operacional.
- Bloqueio e desbloqueio de acesso por assinatura.
- Extrato por empresa com visão de assinatura, cobranças, inadimplência e histórico operacional.
- Logs financeiros e trilha de auditoria sem exposição de segredo.

## Regras de negócio prioritárias em R42

- O acesso a funcionalidades pagas depende de assinatura ativa.
- Eventos externos (webhook) não devem ser fonte única de verdade sem persistência interna e validação.
- Em situação de falha recorrente de pagamento, empresa entra em estado de bloqueio controlado com trilha de comunicação.
- A alteração de estado de assinatura deve ser registrada com motivo e identidade.
- O cliente do Self-Service deve conseguir identificar:
  - status de assinatura;
  - último pagamento;
  - data de vencimento;
  - pendências de pagamento;
  - histórico de bloqueios e desbloqueios.

## Riscos conhecidos

- Sem implementação de compensação, divergência temporária entre estado interno e confirmado por gateway.
- Dependência de latência e fidelidade dos webhooks para estados de pagamento.
- Risco operacional de retenção de usuários sem comunicação em inadimplência.

## Fora de escopo

- Estratégia de precificação final.
- Cobrança por múltiplos gateways no curto prazo.
- Cobrança cross-vertical em fase inicial.
