# Arquitetura de Pagamento Real e Comercialização Self-Service (R42)

## Contexto

A R42 formaliza a saída do modelo exclusivamente sandbox para uma operação comercial real de assinaturas recorrentes para Beauty IA, com controle técnico e operacional.

## Princípios arquiteturais

- Conservar a arquitetura hexagonal do módulo de pagamento.
- Manter adapter externo isolado por contrato.
- Não misturar dados de ambiente de teste e produção em consultas operacionais sem evidência explícita.
- Toda transação financeira deve ter trilha persistida.
- Eventos de gateway são entradas de confirmação, não fonte única de autoridade.

## Camada de modo

- `PAGAMENTOS_AMBIENTE` define `sandbox` ou `producao`.
- `PAGAMENTOS_PROVEDOR` define o provedor ativo (`asaas`).
- Feature flag `PAGAMENTOS_PRODUCAO_HABILITADA` governa exposição de ação de checkout real.
- Em produção real, apenas operações com flag explícita e configuração completa são habilitadas.

## Fluxo lógico para checkout recorrente

1. UI/serviço solicita criação de assinatura.
2. Backend cria intenção de assinatura e retorna status inicial (`PREPARADA`).
3. Checkout real gera pedido/cobrança com identificador externo.
4. Pagamento confirmado por webhook real atualiza estado para `ATIVA`.
5. Assinaturas em atraso entram em `BLOQUEADA` conforme política.

## Webhooks e idempotência

- Webhook autenticado com token e verificação.
- Idempotência por combinação (provedor + evento id + tipo).
- Persistência de payload minimamente sanitizado para auditoria.
- Estado só atualizado após validação de integridade e verificação de assinatura.

## Regras de risco e bloqueio

- Inadimplência pode acionar `BLOQUEADA` após política definida (dias de atraso + tentativas).
- Bloqueio reversível por fluxo manual operacional ou confirmação de pagamento.
- Desbloqueio exige evento válido de regularização e registro de motivo.
- Eventos de bloqueio/desbloqueio entram na trilha financeira e de auditoria.

## Observabilidade financeira

- Eventos mínimos: checkout preparado, assinatura criada, pagamento recebido, atraso, cancelamento, webhook rejeitado, reconciliação.
- Logs com trace id, empresa, assinatura interna, evento de gateway e estado antes/depois.
- Extrato empresarial deriva de dados persistidos internamente e não depende de consulta apenas em tempo real de gateway.
