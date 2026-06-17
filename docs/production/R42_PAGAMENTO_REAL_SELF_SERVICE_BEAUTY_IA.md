# R42 - Pagamento Real e Comercialização Self-Service

Data: 2026-06-16  
Release: R42  
Status: Documento base operacional

## Objetivo

Definir, em termos operacionais e de risco, como a cobrança real e recorrente entrará no Beauty IA sem comprometer LGPD, integridade e segurança.

## Escopo de operação

- Ambiente em modo "produção controlada" com feature flag de ativação.
- Fluxos de checkout e assinatura com estados explícitos.
- Regras de sucesso e falha de pagamento recorrente.
- Ciclo de reconciliação de eventos financeiros e contingência.
- Bloqueio automático por inadimplência e desbloqueio por regularização.
- Extrato por empresa com histórico financeiro operacional.
- Log/telemetria mínima para auditoria e tomada de decisão.

## Roteiro de decisão para entrada em produção de cobrança

1. Documentação de R42 aprovada (arquitetura, fluxo, estados, riscos).
2. Feature flag validada em ambiente de teste.
3. Checklist de segurança de credenciais e webhooks assinado pela engenharia.
4. Simulação manual de:
   - assinatura ativa;
   - pagamento atrasado;
   - bloqueio;
   - desbloqueio após regularização;
   - consulta de extrato.
5. Definição de dono operacional para bloqueios recorrentes.

## Eventos e estados a observar na operação

### Assinatura

- PREPARADA
- AGUARDANDO_PAGAMENTO
- ATIVA
- BLOQUEADA
- CANCELADA
- FALHA

### Pagamento

- PENDENTE
- RECEBIDO
- ATRASADO
- ESTORNADO
- CANCELADO
- FALHOU

### Ações automáticas e manuais

- Auto-bloqueio inicial por atraso confirmado.
- Retry operacional e validação antes de ação comercial (sem punição automática agressiva no curto prazo).
- Reativação após confirmação de regularização.
- Registro de todas as transições com identificadores de evento e trace.

## Critérios de aprovação para avançar para implementação

- Ambientes separados e flags versionadas.
- Logs com retenção mínima para trilha de auditoria operacional.
- Política de comunicação de inadimplência documentada.
- Responsável por trilha de incidentes e revisão semanal.
