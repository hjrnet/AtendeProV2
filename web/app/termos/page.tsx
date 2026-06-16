import type { Metadata } from "next";
import { PaginaDocumentoLegal } from "@/features/legal/components/pagina-documento-legal";

export const metadata: Metadata = {
  title: "Termos de uso | AtendePro",
  description: "Termos de uso do piloto controlado Beauty IA R40."
};

export default function TermosPage() {
  return <PaginaDocumentoLegal documento="termos" />;
}
