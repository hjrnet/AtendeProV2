import type { Metadata } from "next";
import { PaginaDocumentoLegal } from "@/features/legal/components/pagina-documento-legal";

export const metadata: Metadata = {
  title: "Politica de IA | AtendePro",
  description: "Politica de IA e minimizacao do piloto controlado Beauty IA R40."
};

export default function PoliticaIaPage() {
  return <PaginaDocumentoLegal documento="politica-ia" />;
}
