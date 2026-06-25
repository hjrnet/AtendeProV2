"use client";

import { useEffect, useState } from "react";
import { Building2, LogOut, Moon, ShieldCheck, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { SessaoAutenticada } from "@/features/auth/lib/auth-storage";
import { CentralNotificacoesInternas } from "@/features/notificacoes/components/central-notificacoes-internas";
import type { EmpresaResumo } from "@/features/operacional/api/operacional-client";
import type { SecaoPrincipalConfig } from "@/features/shell/types";
import { cn } from "@/lib/utils";

type BarraSuperiorContextualProps = {
  sessao: SessaoAutenticada;
  secao: SecaoPrincipalConfig;
  perfilPrincipal: string;
  ehUsuarioSaas: boolean;
  empresas: EmpresaResumo[];
  empresaSelecionadaId: string;
  empresaAtualNome: string;
  onEmpresaChange: (empresaId: string) => void;
  onSair: () => void;
};

type ModoTemaAtendePro = "light" | "dark";

const CHAVE_MODO_TEMA_ATENDEPRO = "atendepro.ui.color-mode.v1";

export function BarraSuperiorContextual({
  sessao,
  secao,
  perfilPrincipal,
  ehUsuarioSaas,
  empresas,
  empresaSelecionadaId,
  empresaAtualNome,
  onEmpresaChange,
  onSair
}: BarraSuperiorContextualProps) {
  const Icon = secao.icon;
  const [modoTema, definirModoTema] = useState<ModoTemaAtendePro>("light");
  const [temaCarregado, definirTemaCarregado] = useState(false);

  useEffect(() => {
    const modoSalvo = lerModoTemaAtendePro();
    const modoInicial = modoSalvo ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

    definirModoTema(modoInicial);
    aplicarModoTemaAtendePro(modoInicial);
    definirTemaCarregado(true);
  }, []);

  useEffect(() => {
    if (!temaCarregado) {
      return;
    }

    aplicarModoTemaAtendePro(modoTema);
    persistirModoTemaAtendePro(modoTema);
  }, [modoTema, temaCarregado]);

  return (
    <header className="sticky top-0 z-20 border-b bg-background/90 px-4 py-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-muted-foreground">
            <span className="inline-flex h-9 items-center gap-2 rounded-md border bg-card px-3">
              <ShieldCheck className="h-4 w-4 text-primary" />
              {perfilPrincipal}
            </span>
            <span className="inline-flex h-9 min-w-0 items-center gap-2 rounded-md border bg-card px-3">
              <Building2 className="h-4 w-4 shrink-0 text-primary" />
              <span className="truncate">{empresaAtualNome}</span>
            </span>
          </div>

          <div className="mt-3 flex min-w-0 items-start gap-3">
            <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary sm:flex">
              <Icon className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h1 className="text-2xl font-semibold tracking-normal text-foreground sm:text-3xl">{secao.titulo}</h1>
              <p className="mt-1 max-w-3xl text-sm leading-6 text-muted-foreground">{secao.descricao}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-end xl:items-center">
          {ehUsuarioSaas ? (
            <label className="grid gap-1 text-sm font-medium text-card-foreground">
              Empresa
              <select
                value={empresaSelecionadaId}
                onChange={(event) => onEmpresaChange(event.target.value)}
                className="h-10 min-w-0 rounded-md border bg-card px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-ring sm:min-w-64"
              >
                {empresas.map((empresa) => (
                  <option key={empresa.id} value={empresa.id}>
                    {empresa.nomeFantasia}
                  </option>
                ))}
              </select>
            </label>
          ) : null}

          <div className="grid grid-cols-[1fr_auto] gap-2 sm:flex sm:items-center">
            <SeletorModoTemaAtendePro modo={modoTema} onSelecionar={definirModoTema} />
            <CentralNotificacoesInternas />
            <div className="min-w-0 rounded-md border bg-card px-3 py-2 text-sm">
              <p className="truncate font-semibold text-card-foreground">{sessao.usuario.nome}</p>
              <p className="truncate text-xs text-muted-foreground">{sessao.usuario.email}</p>
            </div>
            <Button type="button" variant="outline" onClick={onSair} aria-label="Sair">
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Sair</span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

function SeletorModoTemaAtendePro({
  modo,
  onSelecionar
}: {
  modo: ModoTemaAtendePro;
  onSelecionar: (modo: ModoTemaAtendePro) => void;
}) {
  return (
    <div className="inline-flex h-10 w-fit items-center rounded-md border bg-card p-1 shadow-sm" role="group" aria-label="Modo de visualizacao do sistema">
      <button
        type="button"
        aria-label="Modo claro"
        aria-pressed={modo === "light"}
        title="Modo claro"
        onClick={() => onSelecionar("light")}
        className={cn(
          "inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          modo === "light" ? "bg-primary text-primary-foreground shadow-sm" : "hover:bg-muted hover:text-foreground"
        )}
      >
        <Sun className="h-4 w-4" />
      </button>
      <button
        type="button"
        aria-label="Modo escuro"
        aria-pressed={modo === "dark"}
        title="Modo escuro"
        onClick={() => onSelecionar("dark")}
        className={cn(
          "inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          modo === "dark" ? "bg-primary text-primary-foreground shadow-sm" : "hover:bg-muted hover:text-foreground"
        )}
      >
        <Moon className="h-4 w-4" />
      </button>
    </div>
  );
}

function lerModoTemaAtendePro(): ModoTemaAtendePro | null {
  try {
    const valor = window.localStorage.getItem(CHAVE_MODO_TEMA_ATENDEPRO);
    return valor === "light" || valor === "dark" ? valor : null;
  } catch {
    return null;
  }
}

function persistirModoTemaAtendePro(modo: ModoTemaAtendePro) {
  try {
    window.localStorage.setItem(CHAVE_MODO_TEMA_ATENDEPRO, modo);
  } catch {
    // Preferencia visual continua funcionando na sessao atual mesmo sem storage.
  }
}

function aplicarModoTemaAtendePro(modo: ModoTemaAtendePro) {
  document.documentElement.classList.toggle("dark", modo === "dark");
  document.documentElement.dataset.atendeproColorMode = modo;
}
