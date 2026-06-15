import type { Metadata } from "next";

import { DesignDirectionsView } from "@/features/design-directions/components/design-directions-view";

export const metadata: Metadata = {
  title: "Direcoes Visuais AtendePro",
  description: "Comparacao navegavel de direcoes visuais para o AtendePro antes da R40."
};

export default function DesignDirectionsPage() {
  return <DesignDirectionsView />;
}
