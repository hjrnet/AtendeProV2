# TASK-DESIGN-002 - Menu De Tema Persistente

## Status

CONCLUIDA

## Objetivo

Transformar as tres direcoes visuais da TASK-DESIGN-001 em um menu de tema persistente na rota `/design-directions`.

## Escopo

- Adicionar menu de tema com as opcoes:
  - Clinico Premium.
  - Beauty IA Comercial.
  - SaaS Executivo.
- Salvar a escolha no navegador via `localStorage`.
- Salvar a escolha na URL com `?tema=...` para reload/bookmark/compartilhamento.
- Carregar automaticamente o tema salvo ao voltar para `/design-directions`.
- Permitir selecionar tema tanto pelo menu quanto pelos cards.
- Exibir o tema atualmente gravado.
- Manter a persistencia limitada a esta rota de decisao visual.

## Fora do escopo

- Aplicar tema global em `/`, `/planos`, `/login` e `/app`.
- Persistir tema no backend.
- Criar tabela ou endpoint de preferencia.
- Iniciar R40.

## Implementacao

- Chave local: `atendepro.design.theme.v1`.
- Cookie de apoio: `atendepro_design_theme`.
- Parametro de URL: `tema`.
- Tema padrao: `Beauty IA Comercial`.
- Persistencia: URL como fonte mais visivel, `window.localStorage` e cookie como apoio em navegadores que permitirem.

## Arquivos alterados

- `web/features/design-directions/components/design-directions-view.tsx`
- `docs/design/ATENDEPRO_DIRECAO_VISUAL.md`
- `docs/TASKS.md`
- `docs/codex/SESSION_STATE.md`

## Validacao planejada

- `corepack pnpm typecheck`
- `corepack pnpm lint`
- `corepack pnpm build`
- Browser: selecionar tema, recarregar pagina e confirmar persistencia.
- Browser mobile/desktop sem overflow horizontal.

## Validacao executada

- `corepack pnpm typecheck` - passou.
- `corepack pnpm lint` - passou.
- `corepack pnpm build` - passou.
- `scripts/release-documentation-audit.ps1 -Strict` - passou.
- Selecionar `SaaS Executivo` pelo menu atualiza a URL para `?tema=saas-executivo`.
- Recarregar a pagina mantem `SaaS Executivo` selecionado.
- Selecionar `Clinico Premium` pelo card atualiza a URL para `?tema=clinico-premium`.
- Recarregar a pagina mantem `Clinico Premium` selecionado.
- Browser mobile e desktop com `?tema=saas-executivo` sem overflow horizontal.
- Browser sem erros de console nos fluxos testados.

## Proxima decisao

Decidir se a persistencia de tema deve continuar apenas como ferramenta de escolha visual ou virar preferencia global do usuario na aplicacao.
