import type { Metadata } from "next";
import { CalculadoraPrecoIdealPublica } from "@/features/marketing/components/calculadora-preco-ideal-publica";

export const metadata: Metadata = {
  title: "Calculadora de Lucro Real Beauty IA | AtendePro",
  description:
    "Calcule custo total, lucro estimado, margem atual e preco recomendado para procedimentos de estetica e beleza."
};

export default function CalculadoraPrecoIdealPage() {
  return <CalculadoraPrecoIdealPublica />;
}
