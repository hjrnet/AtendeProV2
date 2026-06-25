"use client";

import { cn } from "@/lib/utils";
import { resolverTomMenuPrincipal } from "@/features/shell/lib/resolver-tom-menu-principal";
import type { SecaoPrincipal, SecaoPrincipalConfig } from "@/features/shell/types";

type NavegacaoMobileProps = {
  secoes: SecaoPrincipalConfig[];
  secaoAtiva: SecaoPrincipal;
  definirSecaoAtiva: (secao: SecaoPrincipal) => void;
};

export function NavegacaoMobile({ secoes, secaoAtiva, definirSecaoAtiva }: NavegacaoMobileProps) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 border-t bg-card/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-12px_30px_rgba(15,23,42,0.12)] backdrop-blur md:hidden"
      aria-label="Navegacao mobile"
    >
      <div className="mx-auto flex max-w-lg gap-1 overflow-x-auto pb-1">
        {secoes.map((secao) => {
          const ativo = secao.id === secaoAtiva;
          const Icon = secao.icon;
          const tom = resolverTomMenuPrincipal(secao.id);

          return (
            <button
              key={secao.id}
              type="button"
              data-atp-menu-item="mobile"
              data-atp-menu-tone={tom}
              aria-current={ativo ? "page" : undefined}
              aria-label={secao.label}
              onClick={() => definirSecaoAtiva(secao.id)}
              className={cn(
                "group relative flex min-h-12 min-w-16 flex-1 flex-col items-center justify-center gap-1 overflow-hidden rounded-md px-2 text-[10px] font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                ativo ? "bg-primary text-primary-foreground shadow-[0_10px_22px_rgba(15,118,110,0.18)]" : "text-muted-foreground hover:bg-muted/80 hover:text-foreground"
              )}
            >
              <span
                data-atp-menu-icon="mobile"
                className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-md"
                aria-hidden="true"
              >
                <Icon className="h-4 w-4" />
              </span>
              <span data-atp-menu-label="mobile" className="relative z-10 max-w-full truncate">
                {secao.labelCurto}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
