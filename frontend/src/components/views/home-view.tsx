"use client";

import { AddTimezoneDialog } from "@/components/home/add-timezone-dialog";
import { EditTimezoneDialog } from "@/components/home/edit-timezone-dialog";
import { TimezoneDetailDialog } from "@/components/home/timezone-detail-dialog";
import { TimezoneList } from "@/components/home/timezone-list";
import { PageHeader } from "@/components/ui/page-header";

export function HomeView() {
  return (
    <div className="space-y-6 min-h-screen">
      <PageHeader
        title="Mes Fuseaux Horaires"
        description="Gérez vos horaires mondiaux en un coup d'œil"
        mobileTitle="Mes Fuseaux Horaires"
        mobileDescription="Gérez vos horaires mondiaux"
        showAddButton={true}
      />

      <TimezoneList />
      <EditTimezoneDialog />
      <TimezoneDetailDialog />
      <AddTimezoneDialog />
    </div>
  );
}
