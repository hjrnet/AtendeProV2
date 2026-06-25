"use client";

import { cn } from "@/lib/utils";
import { resolverTomMenuPrincipal } from "@/features/shell/lib/resolver-tom-menu-principal";
import type { SecaoPrincipal, SecaoPrincipalConfig } from "@/features/shell/types";

type MenuPrincipalProps = {
  secoes: SecaoPrincipalConfig[];
  secaoAtiva: SecaoPrincipal;
  definirSecaoAtiva: (secao: SecaoPrincipal) => void;
};

export function MenuPrincipal({ secoes, secaoAtiva, definirSecaoAtiva }: MenuPrincipalProps) {
  return (
    <nav className="grid gap-2" aria-label="Menu principal">
      {secoes.map((secao) => {
        const ativo = secao.id === secaoAtiva;
        const Icon = secao.icon;
        const tom = resolverTomMenuPrincipal(secao.id);

        return (
          <button
            key={secao.id}
            type="button"
            data-atp-menu-item="principal"
            data-atp-menu-tone={tom}
            aria-label={secao.label}
            aria-current={ativo ? "page" : undefined}
            title={secao.label}
            onClick={() => definirSecaoAtiva(secao.id)}
            className={cn(
              "group relative flex h-12 items-center justify-center gap-3 overflow-hidden rounded-md border px-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:justify-start xl:px-3",
              ativo
                ? "border-primary/25 bg-primary text-primary-foreground shadow-[0_12px_28px_rgba(15,118,110,0.18)]"
                : "border-transparent text-muted-foreground hover:border-border hover:bg-card/95 hover:text-foreground hover:shadow-[0_12px_28px_rgba(15,23,42,0.10)]"
            )}
          >
            <span
              data-atp-menu-icon="principal"
              className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-md"
              aria-hidden="true"
            >
              <Icon className="h-5 w-5" />
            </span>
            <span data-atp-menu-label="principal" className="relative z-10 hidden xl:inline">
              {secao.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
