import type { SecaoPrincipal } from "@/features/shell/types";

export type TomMenuPrincipal = "clinical" | "operational" | "warning" | "executive";

export function resolverTomMenuPrincipal(secaoId: SecaoPrincipal): TomMenuPrincipal {
  if (secaoId.includes("agenda") || secaoId.includes("documentos") || secaoId === "busca") {
    return "operational";
  }

  if (secaoId.includes("precificacao") || secaoId.includes("comercial") || secaoId === "growth") {
    return "warning";
  }

  if (secaoId.includes("admin") || secaoId.includes("portal") || secaoId.includes("termos")) {
    return "executive";
  }

  return "clinical";
}
