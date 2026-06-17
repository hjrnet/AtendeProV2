# Profit Copilot - especificacao segura

Status: especificacao R37, reforcada pela politica R40
Produto: AtendePro Beauty IA
Nome de produto: Copiloto de Lucro
Politica vigente: `POLITICA_IA_MINIMIZACAO_R40_V1`

## Objetivo

Gerar explicacoes e recomendacoes financeiras/operacionais para estetica a partir de dados ja calculados pelo backend.

O Copiloto de Lucro nao e IA clinica e nao toma decisao automatica.

## Regra central

O backend calcula:

- custo real;
- lucro;
- margem;
- preco minimo;
- preco recomendado;
- status de risco;
- impacto de kit, estoque, pacote, taxa e comissao.

A IA interpreta:

- por que a margem esta baixa;
- qual acao pode melhorar lucro;
- quais riscos operacionais devem ser priorizados;
- qual mensagem ou tarefa pode ser preparada para aprovacao humana.

## DTO de entrada

```json
{
  "tenantId": "uuid",
  "serviceId": "uuid",
  "serviceName": "Limpeza de pele premium",
  "currentPrice": 180.0,
  "realCost": 96.5,
  "grossProfit": 83.5,
  "marginPercent": 46.39,
  "targetMarginPercent": 50.0,
  "minimumPrice": 134.0,
  "recommendedPrice": 193.0,
  "stockRisks": ["Produto X vence em 18 dias"],
  "packageRisks": ["Desconto atual reduz margem abaixo do alvo"],
  "retentionOpportunities": ["Cliente sem retorno apos pacote"]
}
```

## DTO de saida

```json
{
  "summary": "Margem saudavel, mas abaixo da meta configurada.",
  "riskLevel": "LOW | MEDIUM | HIGH",
  "insights": [
    {
      "type": "MARGIN | STOCK | PACKAGE | RETENTION | PRICING",
      "title": "Revisar preco do procedimento",
      "explanation": "O preco atual cobre o custo, mas nao atinge a margem alvo.",
      "recommendedAction": "Avaliar reajuste para o preco recomendado calculado pelo sistema.",
      "requiresHumanApproval": true,
      "confidence": "LOW | MEDIUM | HIGH"
    }
  ],
  "disclaimer": "Recomendacao financeira e operacional. A decisao final e do profissional."
}
```

## Tipos de insight

| Tipo | Exemplo |
| --- | --- |
| MARGIN | Procedimento abaixo da margem alvo. |
| STOCK | Produto vencendo ou estoque baixo em procedimento frequente. |
| PACKAGE | Pacote com desconto acima da margem segura. |
| RETENTION | Cliente concluiu pacote e nao tem retorno. |
| PRICING | Preco praticado abaixo do recomendado. |

## Niveis de autonomia

| Nivel | Permitido na R37/R38 |
| --- | --- |
| 1 - Observar | Sim. Resume dados e aponta riscos. |
| 2 - Recomendar | Sim. Sugere acoes explicaveis. |
| 3 - Preparar acao | Parcial. Prepara mensagem/tarefa para aprovacao. |
| 4 - Executar automatico | Nao. |

## Regras de seguranca

- Nao diagnosticar cliente.
- Nao indicar procedimento clinico.
- Nao interpretar fotos.
- Nao analisar anamnese para decisao clinica.
- Nao alterar preco sem aprovacao humana.
- Nao enviar WhatsApp automaticamente.
- Nao inventar benchmark.
- Nao usar dados sensiveis se um resumo operacional basta.
- Registrar somente metadados minimos de geracao: politica, prompt, status, quantidade de sugestoes, usuario quando disponivel e tenant.
- Permitir feedback: util / nao util.

## Testes esperados

- Nao gera recomendacao clinica quando entrada menciona anamnese.
- Nao calcula valor diferente do backend.
- Sempre exibe disclaimer.
- Sempre marca acoes relevantes como `requiresHumanApproval: true`.
- Nao retorna mensagem de envio automatico.
- Nao vaza dados de outro tenant.
