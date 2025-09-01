"use client";

import { useAddPopup } from "@/app/store";
import { Button } from "@/components/ui/button";
import { Clock, Globe, Plus } from "lucide-react";

type View = "home" | "converter" | "settings";

interface DesktopHeaderProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export function DesktopHeader({
  currentView,
  onViewChange,
}: DesktopHeaderProps) {
  const { onAddOpenChange } = useAddPopup();

  return (
    <nav className="hidden md:block sticky top-0 z-50 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 border-b border-border">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-6">
          <h1 className="text-xl font-bold">TimeZone Manager</h1>
          <div className="flex items-center gap-2">
            <Button
              variant={currentView === "home" ? "default" : "ghost"}
              size="sm"
              onClick={() => onViewChange("home")}
              className="flex items-center gap-2"
            >
              <Globe className="h-4 w-4" />
              <span>Accueil</span>
            </Button>
            <Button
              variant={currentView === "converter" ? "default" : "ghost"}
              size="sm"
              onClick={() => onViewChange("converter")}
              className="flex items-center gap-2"
            >
              <Clock className="h-4 w-4" />
              <span>Convertisseur</span>
            </Button>
          </div>
        </div>
        {currentView === "home" && (
          <Button onClick={onAddOpenChange} size="sm">
            <Plus className="h-4 w-4 mr-2" />
            Ajouter fuseau horaire
          </Button>
        )}
      </div>
    </nav>
  );
}
