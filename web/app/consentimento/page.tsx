import type { Metadata } from "next";
import { PaginaDocumentoLegal } from "@/features/legal/components/pagina-documento-legal";

export const metadata: Metadata = {
  title: "Consentimento Beauty IA | AtendePro",
  description: "Consentimento para dados sensiveis no piloto controlado Beauty IA R40."
};

export default function ConsentimentoPage() {
  return <PaginaDocumentoLegal documento="consentimento" />;
}
