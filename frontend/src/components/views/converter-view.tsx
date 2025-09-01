"use client";

import { TimeConverter } from "@/components/converter/time-converter";
import { PageHeader } from "@/components/ui/page-header";

export function ConverterView() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Convertisseur de Fuseaux Horaires"
        description="Convertissez instantanément les heures entre différents fuseaux"
        mobileTitle="Convertisseur"
        mobileDescription="Convertissez les heures entre fuseaux"
      />

      <TimeConverter />
    </div>
  );
}
