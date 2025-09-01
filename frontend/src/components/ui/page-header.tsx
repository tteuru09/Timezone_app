"use client";

import { useAddPopup } from "@/app/store";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

interface PageHeaderProps {
  title: string;
  description: string;
  showAddButton?: boolean;
  mobileTitle?: string;
  mobileDescription?: string;
}

export function PageHeader({
  title,
  description,
  showAddButton = false,
  mobileTitle,
  mobileDescription,
}: PageHeaderProps) {
  const { onAddOpenChange } = useAddPopup();

  return (
    <>
      {/* Mobile Header */}
      <div className="md:hidden">
        <div className="flex items-start justify-between flex-col gap-2">
          <div className="flex items-center flex-col w-full">
            <h1 className="text-2xl font-bold text-foreground">
              {mobileTitle || title}
            </h1>
            <p className="text-muted-foreground">
              {mobileDescription || description}
            </p>
          </div>
          {showAddButton && (
            <Button onClick={onAddOpenChange} size="sm">
              <Plus className="h-4 w-4" />
              Ajouter
            </Button>
          )}
        </div>
      </div>

      {/* Desktop Header */}
      <div className="hidden md:block">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">{title}</h1>
          <p className="text-muted-foreground text-lg">{description}</p>
        </div>
      </div>
    </>
  );
}
