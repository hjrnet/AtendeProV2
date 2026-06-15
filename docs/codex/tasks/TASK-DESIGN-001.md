# TASK-DESIGN-001 - Direcao Visual Oficial AtendePro

## Status

CONCLUIDA

## Objetivo

Criar uma comparacao navegavel com tres direcoes visuais para o AtendePro antes da R40.

## Escopo

- Criar rota `/design-directions`.
- Criar tres direcoes visuais:
  - Clinico Premium.
  - Beauty IA Comercial.
  - SaaS Executivo.
- Exibir previews de landing, planos, login e app.
- Permitir alternar entre direcoes e marcar uma direcao para decisao.
- Documentar criterios de escolha.
- Nao aplicar redesign definitivo no produto.
- Nao iniciar R40 nesta task.

## Fora do escopo

- Trocar o design oficial de `/`, `/planos`, `/login` ou `/app`.
- Criar novo design system definitivo.
- Implementar pagamento real.
- Alterar backend.

## Arquivos previstos

- `web/app/design-directions/page.tsx`
- `web/features/design-directions/components/design-directions-view.tsx`
- `web/features/design-directions/data/direcoes-visuais.ts`
- `docs/design/ATENDEPRO_DIRECAO_VISUAL.md`
- `docs/codex/tasks/TASK-DESIGN-001.md`

## Validacao planejada

- `corepack pnpm typecheck`
- `corepack pnpm lint`
- `corepack pnpm build`
- Browser em `/design-directions`
- Validacao mobile e desktop sem overflow horizontal.

## Resultado

- Rota `/design-directions` criada.
- Tres direcoes visuais navegaveis criadas.
- Previews de landing, planos, login e app criados.
- Alternancia de direcao e preview validada.
- Marcacao local de direcao escolhida validada.
- Recomendacao tecnica documentada em `docs/design/ATENDEPRO_DIRECAO_VISUAL.md`.

## Validacao executada

- `corepack pnpm typecheck` - passou.
- `corepack pnpm lint` - passou.
- `corepack pnpm build` - passou.
- `scripts/release-documentation-audit.ps1 -Strict` - passou.
- Browser em `/design-directions` - passou.
- Browser mobile e desktop - passou sem overflow horizontal.

## Proxima decisao

Escolher a direcao oficial:

1. Clinico Premium.
2. Beauty IA Comercial.
3. SaaS Executivo.
4. Hibrido recomendado: Clinico Premium no app, Beauty IA Comercial no comercial e SaaS Executivo no Admin.
