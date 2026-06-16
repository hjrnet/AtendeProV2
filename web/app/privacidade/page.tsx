import type { Metadata } from "next";
import { PaginaDocumentoLegal } from "@/features/legal/components/pagina-documento-legal";

export const metadata: Metadata = {
  title: "Politica de privacidade | AtendePro",
  description: "Politica de privacidade do piloto controlado Beauty IA R40."
};

export default function PrivacidadePage() {
  return <PaginaDocumentoLegal documento="privacidade" />;
}
