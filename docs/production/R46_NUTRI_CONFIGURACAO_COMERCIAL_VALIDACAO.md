# R46 - Validacao Operacional Nutri Configuracao Comercial

## Checklist

- Migration tenant-scoped por `empresa_id` para configuracao comercial Nutri.
- Unicidade por empresa para configuracao e por empresa/codigo para precos e templates.
- API protegida pelo mesmo fluxo de permissao e tenant da vertical Nutri.
- DTOs proprios na API, sem expor entidade JPA.
- Valores monetarios usando `BigDecimal` no backend.
- Margem comercial validada como percentual positivo menor que 100.
- Templates persistidos com aprovacao humana e envio automatico bloqueado.
- Web invalida cache da configuracao e da visao comercial apos salvar.

## Riscos conhecidos

- A tela ainda nao possui fluxo de adicionar/remover ofertas; a R46 edita as configuracoes existentes retornadas pelo backend.
- A receita prevista segue estimativa comercial simples, nao extrato financeiro.
- A qualidade dos sinais depende dos dados registrados em agenda, planos e diario alimentar.

## Go/no-go

GO para homologacao local da configuracao comercial Nutri por empresa.
