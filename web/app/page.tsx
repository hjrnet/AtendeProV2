import type { Metadata } from "next";
import { LandingPagePublica } from "@/features/marketing/components/landing-page-publica";

export const metadata: Metadata = {
  title: "AtendePro Beauty IA | Lucro real para estetica",
  description:
    "AtendePro Beauty IA ajuda estudios de estetica e beleza a calcular custo real, margem, preco recomendado e lucro por procedimento."
};

export default function Home() {
  return <LandingPagePublica />;
}
